import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verifyToken } from "@/lib/jwt";


// DELETE REMINDER

export async function DELETE(
  request: NextRequest,
  {
    params,
  }: {
    params: Promise<{ id: string }>;
  }
) {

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



    const { id } = await params;





    const reminder = await prisma.reminder.findFirst({

      where:{

        id,

        userId: decoded.userId,

      },


    });





    if(!reminder){


      return NextResponse.json(

        {
          success:false,
          message:"Reminder not found",
        },

        {
          status:404,
        }

      );


    }





    await prisma.reminder.delete({

      where:{
        id: reminder.id,
      },


    });






    return NextResponse.json({

      success:true,

      message:"Reminder deleted",

    });





  } catch(error){


    console.log("DELETE REMINDER ERROR:",error);



    return NextResponse.json(

      {
        success:false,
        message:"Failed to delete reminder",
      },

      {
        status:500,
      }

    );


  }


}