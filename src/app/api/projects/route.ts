import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verifyToken } from "@/lib/jwt";


// GET PROJECTS

export async function GET(request: NextRequest) {

  try {


    const token = request.cookies.get("token")?.value;


    if(!token){

      return NextResponse.json({
        success:false,
        message:"Unauthorized"
      },{
        status:401
      });

    }



    const decoded = verifyToken(token);



    const projects = await prisma.project.findMany({

      where:{
        userId: decoded.userId
      },

      orderBy:{
        createdAt:"desc"
      }

    });



    return NextResponse.json({

      success:true,
      projects

    });



  } catch(error){

    console.log(error);


    return NextResponse.json({

      success:false,
      message:"Projects fetch failed"

    },{
      status:500
    });


  }

}







// CREATE PROJECT

export async function POST(
  request:NextRequest
){


  try{


    const token = request.cookies.get("token")?.value;



    if(!token){

      return NextResponse.json({

        success:false,
        message:"Unauthorized"

      },{
        status:401
      });

    }



    const decoded = verifyToken(token);



    const body = await request.json();



    const project = await prisma.project.create({

      data:{


        title: body.title,


        description: body.description || null,


        tasks: Number(body.tasks) || 0,


        teammates: Number(body.teammates) || 0,


        color: body.color || "bg-purple-100 text-purple-600",



        userId: decoded.userId


      }

    });



    return NextResponse.json({

      success:true,

      project

    });



  }catch(error){


    console.log(error);



    return NextResponse.json({

      success:false,

      message:"Project create failed"

    },{
      status:500
    });


  }


}