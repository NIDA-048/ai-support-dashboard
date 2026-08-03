import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json();

    if (!message) {
      return NextResponse.json(
        {
          success: false,
          message: "Message required",
        },
        {
          status: 400,
        }
      );
    }


    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        },

        body: JSON.stringify({
          model: "llama-3.1-8b-instant",

          messages: [
            {
              role: "user",
              content: message,
            },
          ],
        }),
      }
    );


    const data = await response.json();


    if (!response.ok) {
      console.log("GROQ ERROR:", data);

      return NextResponse.json(
        {
          success: false,
          message: "AI response failed",
        },
        {
          status: 500,
        }
      );
    }


    return NextResponse.json({
      success: true,
      reply: data.choices[0].message.content,
    });


  } catch (error) {

    console.log("AI ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "AI response failed",
      },
      {
        status:500,
      }
    );

  }
}