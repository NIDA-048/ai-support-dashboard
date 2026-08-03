"use client";

import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  MoreHorizontal,
  Video,
} from "lucide-react";

import { useRouter } from "next/navigation";


const dates = [
  { day: "Fri", date: "04" },
  { day: "Sat", date: "05" },
  { day: "Sun", date: "06" },
  { day: "Mon", date: "07", active: true },
  { day: "Tue", date: "08" },
  { day: "Wed", date: "09" },
  { day: "Thu", date: "10" },
];


const avatars = [
  "N",
  "A",
  "S",
  "M",
];


export default function CalenderCard() {


  const router = useRouter();



  return (

    <div
      onClick={() => router.push("/dashboard/calendar")}
      className="
      cursor-pointer
      rounded-3xl
      border
      border-slate-200
      bg-white
      p-6
      shadow-sm
      transition
      hover:shadow-md
      "
    >


      {/* Header */}

      <div className="flex items-center gap-2">


        <Calendar
          size={22}
          className="text-violet-600"
        />


        <h2 className="text-xl font-bold text-black">
          Calendar
        </h2>


        <button
          onClick={(e)=>e.stopPropagation()}
          className="
          flex
          items-center
          gap-1
          text-sm
          font-medium
          text-slate-500
          "
        >
          July
          <ChevronDown size={15}/>
        </button>


      </div>





      {/* Date Strip */}

      <div
        className="
        mt-5
        flex
        items-center
        justify-between
        "
      >


        <button
          onClick={(e)=>e.stopPropagation()}
          className="rounded-full p-1 hover:bg-slate-100"
        >
          <ChevronLeft size={18}/>
        </button>



        <div className="flex gap-2">


          {dates.map((item)=>(

            <div
              key={item.date}
              className={`
              flex
              w-10
              flex-col
              items-center
              rounded-2xl
              py-2

              ${
                item.active
                ?
                "bg-blue-600 text-white"
                :
                "text-slate-500"
              }
              `}
            >


              <span className="text-[11px] font-medium">
                {item.day}
              </span>


              <span
                className={`
                text-sm
                font-bold

                ${
                  item.active
                  ?
                  "text-white"
                  :
                  "text-black"
                }
                `}
              >
                {item.date}
              </span>


            </div>

          ))}


        </div>




        <button
          onClick={(e)=>e.stopPropagation()}
          className="rounded-full p-1 hover:bg-slate-100"
        >
          <ChevronRight size={18}/>
        </button>


      </div>





      {/* Meeting Card */}

      <div
        className="
        mt-5
        rounded-2xl
        border
        border-slate-200
        bg-slate-100
        p-4
        "
      >


        <div className="flex items-start justify-between">


          <div>

            <h3 className="text-sm font-semibold text-black">
              Meeting with VP
            </h3>


            <p className="mt-1 text-xs font-medium text-black">
              Today • 10:00 - 11:00 am
            </p>


          </div>



          <MoreHorizontal
            size={18}
            className="text-black"
          />


        </div>





        <div
          className="
          mt-4
          flex
          items-center
          justify-between
          "
        >



          <div
            className="
            flex
            items-center
            gap-2
            rounded-full
            bg-white
            px-3
            py-1.5
            text-xs
            font-semibold
            text-black
            "
          >

            <Video
              size={14}
              className="text-green-600"
            />

            Google Meet


          </div>





          <div className="flex">


            {avatars.map((avatar,index)=>(

              <div
                key={index}
                className="
                -ml-2
                flex
                h-7
                w-7
                items-center
                justify-center
                rounded-full
                border-2
                border-white
                bg-slate-300
                text-xs
                font-bold
                text-black
                first:ml-0
                "
              >

                {avatar}

              </div>


            ))}



            <div
              className="
              -ml-2
              flex
              h-7
              w-7
              items-center
              justify-center
              rounded-full
              border-2
              border-white
              bg-blue-600
              text-xs
              font-bold
              text-white
              "
            >
              +2
            </div>


          </div>


        </div>


      </div>


    </div>

  );
}