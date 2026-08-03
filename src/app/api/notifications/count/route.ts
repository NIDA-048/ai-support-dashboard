import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verifyToken } from "@/lib/jwt";


export async function GET(request: NextRequest) {

  try {

    const token = request.cookies.get("token")?.value;


    if(!token){

      return NextResponse.json(
        {
          success:false,
          message:"Unauthorized",
        },
        {
          status:401,
        }
      );

    }


    const decoded = verifyToken(token);



    const count = await prisma.notification.count({

      where:{
        userId: decoded.userId,
        read:false,
      },

    });



    return NextResponse.json({

      success:true,

      count: count > 0 ? 1 : 0,

    });



  } catch(error){

    console.log(error);


    return NextResponse.json(
      {
        success:false,
        message:"Failed to get notification count",
      },
      {
        status:500,
      }
    );

  }

}