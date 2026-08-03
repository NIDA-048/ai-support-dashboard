import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verifyToken } from "@/lib/jwt";


// MARK NOTIFICATION AS READ

export async function PUT(
  request: NextRequest,
  {
    params,
  }: {
    params: Promise<{ id: string }>;
  }
) {

  try {

    const token = request.cookies.get("token")?.value;


    if (!token) {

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



    const notification = await prisma.notification.findFirst({

      where:{
        id,
        userId:decoded.userId,
      },

    });



    if(!notification){

      return NextResponse.json(
        {
          success:false,
          message:"Notification not found",
        },
        {
          status:404,
        }
      );

    }




    const updatedNotification = await prisma.notification.update({

      where:{
        id,
      },


      data:{
        read:true,
      },


    });



    return NextResponse.json({

      success:true,

      notification:updatedNotification,

    });



  } catch(error){

    console.log(error);


    return NextResponse.json(
      {
        success:false,
        message:"Failed to mark notification as read",
      },
      {
        status:500,
      }
    );

  }

}







// DELETE NOTIFICATION

export async function DELETE(
  request:NextRequest,
  {
    params,
  }:{
    params:Promise<{id:string}>
  }
){


  try{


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



    const {id} = await params;




    const notification = await prisma.notification.findFirst({

      where:{
        id,
        userId:decoded.userId,
      },


    });





    if(!notification){


      return NextResponse.json(
        {
          success:false,
          message:"Notification not found",
        },
        {
          status:404,
        }
      );


    }







    await prisma.notification.delete({

      where:{
        id,
      },

    });






    return NextResponse.json({

      success:true,

      message:"Notification deleted",

    });





  }catch(error){


    console.log(error);



    return NextResponse.json(
      {
        success:false,
        message:"Failed to delete notification",
      },
      {
        status:500,
      }
    );


  }


}