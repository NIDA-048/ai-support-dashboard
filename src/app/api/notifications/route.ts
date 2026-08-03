import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verifyToken } from "@/lib/jwt";


// GET NOTIFICATIONS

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



    const notifications = await prisma.notification.findMany({

      where:{
        userId: decoded.userId,
      },


      orderBy:{
        createdAt:"desc",
      },


    });



    return NextResponse.json({

      success:true,

      notifications,

    });



  } catch(error){


    console.log(error);



    return NextResponse.json(

      {
        success:false,
        message:"Failed to fetch notifications"
      },

      {
        status:500
      }

    );

  }

}






// CREATE NOTIFICATION

export async function POST(request: NextRequest) {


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




    const body = await request.json();



    const {
      title,
      message,
    } = body;





    if(!title || !message){


      return NextResponse.json(

        {
          success:false,
          message:"Title and message required"
        },

        {
          status:400
        }

      );


    }






    const notification = await prisma.notification.create({


      data:{


        title,

        message,

        userId: decoded.userId,


      },


    });






    return NextResponse.json({


      success:true,

      notification,


    });





  } catch(error){


    console.log(error);



    return NextResponse.json(

      {
        success:false,
        message:"Failed to create notification"
      },

      {
        status:500
      }

    );


  }


}