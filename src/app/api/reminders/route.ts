import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verifyToken } from "@/lib/jwt";


// GET REMINDERS

export async function GET(request: NextRequest) {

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



    const reminders = await prisma.reminder.findMany({

      where:{
        userId: decoded.userId,
      },


      orderBy:{
        createdAt:"desc",
      },


    });



    return NextResponse.json({

      success:true,

      reminders,

    });



  } catch(error) {


    console.log("GET REMINDERS ERROR:", error);



    return NextResponse.json(
      {
        success:false,
        message:"Failed to fetch reminders",
      },
      {
        status:500,
      }
    );


  }

}







// CREATE REMINDER

export async function POST(request: NextRequest) {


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



    const body = await request.json();



    const {
      title,
      message,
    } = body;



    if(!title || !message){


      return NextResponse.json(
        {
          success:false,
          message:"Title and message are required",
        },
        {
          status:400,
        }
      );


    }






    const reminder = await prisma.reminder.create({


      data:{


        title,

        message,


        userId: decoded.userId,


      },


    });






    return NextResponse.json({


      success:true,

      reminder,


    });





  } catch(error){


    console.log("CREATE REMINDER ERROR:",error);



    return NextResponse.json(

      {
        success:false,
        message:"Reminder creation failed",
      },

      {
        status:500,
      }

    );


  }


}