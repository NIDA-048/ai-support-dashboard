import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verifyToken } from "@/lib/jwt";

// GET EVENTS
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

    const events = await prisma.event.findMany({
      where: {
        userId: decoded.userId,
      },
      orderBy: {
        date: "asc",
      },
    });

    return NextResponse.json({
      success: true,
      events,
    });
  } catch (error) {
    console.log(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch events",
      },
      {
        status: 500,
      }
    );
  }
}


// CREATE EVENT
export async function POST(request: NextRequest) {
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

    const body = await request.json();

    const {
      title,
      date,
      time,
      description,
    } = body;


    if (!title || !date) {
      return NextResponse.json(
        {
          success: false,
          message: "Title and Date are required",
        },
        {
          status: 400,
        }
      );
    }



    // CREATE EVENT

    const event = await prisma.event.create({
      data: {
        title,
        date: new Date(date),
        time,
        description,
        userId: decoded.userId,
      },
    });



    // CREATE NOTIFICATION

    await prisma.notification.create({
      data: {
        title: "New Event Created",
        message: `${title} has been added to your calendar`,
        userId: decoded.userId,
      },
    });



    return NextResponse.json({
      success: true,
      event,
    });


  } catch (error) {

    console.log(error);

    return NextResponse.json(
      {
        success: false,
        message: "Event creation failed",
      },
      {
        status: 500,
      }
    );

  }
}