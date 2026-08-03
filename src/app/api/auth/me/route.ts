import { NextRequest, NextResponse } from "next/server";
import { verifyToken } from "@/lib/jwt";
import { prisma } from "@/lib/prisma";


export async function GET(request: NextRequest) {

  try {

    const token = request.cookies.get("token")?.value;


    if(!token){

      return NextResponse.json(
        {
          success:false,
          message:"Unauthorized"
        },
        {
          status:401
        }
      );

    }


    const decoded = verifyToken(token);



    const user = await prisma.user.findUnique({

      where:{
        id: decoded.userId,
      },

      select:{
        id:true,
        name:true,
        email:true,
      }

    });



    if(!user){

      return NextResponse.json(
        {
          success:false,
          message:"User not found"
        },
        {
          status:404
        }
      );

    }



    return NextResponse.json({

      success:true,
      user,

    });



  } catch(error){

    console.log(error);


    return NextResponse.json(
      {
        success:false,
        message:"Invalid token"
      },
      {
        status:401
      }
    );

  }

}