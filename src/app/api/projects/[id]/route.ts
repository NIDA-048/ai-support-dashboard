import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";


export async function GET(
  request: NextRequest,
  context: {
    params: Promise<{ id: string }>
  }
) {


  try {


    const { id } = await context.params;



    const project = await prisma.project.findUnique({

      where: {
        id,
      },

    });



    if(!project){

      return NextResponse.json(
        {
          success:false,
          message:"Project not found"
        },
        {
          status:404
        }
      );

    }



    return NextResponse.json({

      success:true,

      project

    });



  } catch(error){


    console.log(error);


    return NextResponse.json(
      {
        success:false,
        message:"Failed to fetch project"
      },
      {
        status:500
      }
    );


  }


}