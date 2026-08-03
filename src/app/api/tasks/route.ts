import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verifyToken } from "@/lib/jwt";


// GET TASKS

export async function GET(request: NextRequest) {
  try {

    const token = request.cookies.get("token")?.value;


    if (!token) {

      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized",
        },
        {
          status: 401,
        }
      );

    }


    const decoded = verifyToken(token);


    const tasks = await prisma.task.findMany({

      where: {
        userId: decoded.userId,
      },

      orderBy: {
        createdAt: "desc",
      },

    });



    return NextResponse.json({

      success: true,
      tasks,

    });



  } catch (error) {

    console.log("GET TASK ERROR:", error);


    return NextResponse.json(
      {
        success:false,
        message:"Failed to fetch tasks",
      },
      {
        status:500,
      }
    );

  }
}






// CREATE TASK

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



    if (!decoded.userId) {

      return NextResponse.json(
        {
          success:false,
          message:"Invalid user token",
        },
        {
          status:401,
        }
      );

    }





    const body = await request.json();



    const {
      title,
      description,
      priority,
      status,
      dueDate,
    } = body;





    if (!title || title.trim() === "") {


      return NextResponse.json(
        {
          success:false,
          message:"Title is required",
        },
        {
          status:400,
        }
      );


    }





    const task = await prisma.task.create({

      data:{


        title: title.trim(),


        priority: priority || "MEDIUM",


        status: status || "PLANNING",


        dueDate: dueDate
          ? new Date(dueDate)
          : null,


        userId: decoded.userId,



      },


    });





    return NextResponse.json({

      success:true,

      task,

    });





  } catch(error){


    console.log("CREATE TASK ERROR:",error);



    return NextResponse.json(

      {
        success:false,
        message:"Task creation failed",
        error:String(error),
      },

      {
        status:500,
      }

    );


  }

}