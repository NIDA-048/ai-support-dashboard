"use client";

import {
  CalendarDays,
  Plus,
  ChevronLeft,
  ChevronRight,
  Trash2,
  Clock,
} from "lucide-react";

import { useEffect, useState } from "react";


type Event = {
  id: string;
  title: string;
  date: string;
  time?: string;
  description?: string;
};



export default function CalendarPage() {


  const [events, setEvents] = useState<Event[]>([]);

  const [showForm, setShowForm] = useState(false);


  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [description, setDescription] = useState("");



  // GET EVENTS

  const fetchEvents = async () => {

    try {

      const res = await fetch("/api/events");

      const data = await res.json();


      if(res.ok){

        setEvents(data.events || []);

      }


    } catch(error){

      console.log(error);

    }

  };



  useEffect(()=>{

    fetchEvents();

  },[]);





  // CREATE EVENT

  const addEvent = async()=>{


    if(!title || !date){
      return;
    }



    try{


      const res = await fetch("/api/events",{

        method:"POST",

        headers:{
          "Content-Type":"application/json",
        },


        body:JSON.stringify({

          title,

          date,

          time,

          description,

        }),


      });



      const data = await res.json();



      if(res.ok){


        setEvents((prev)=>[
          ...prev,
          data.event
        ]);



        setTitle("");

        setDate("");

        setTime("");

        setDescription("");

        setShowForm(false);


      }



    }catch(error){

      console.log(error);

    }


  };

  // DELETE EVENT

  const deleteEvent = async (id:string)=>{


    try{


      const res = await fetch(`/api/events/${id}`,{

        method:"DELETE",

      });



      if(res.ok){


        setEvents((prev)=>
          prev.filter(
            (event)=>event.id !== id
          )
        );


      }



    }catch(error){

      console.log(error);

    }


  };





  // CHECK EVENT DATE

  const hasEvent = (day:number)=>{


    return events.some((event)=>{


      const eventDate = new Date(event.date);


      return eventDate.getDate() === day;


    });


  };





  return (

    <div
      className="
      min-h-screen
      bg-slate-50
      p-8
      "
    >


      {/* HEADER */}


      <div
        className="
        flex
        items-center
        justify-between
        "
      >


        <div
          className="
          flex
          items-center
          gap-3
          "
        >


          <CalendarDays
            size={30}
            className="text-violet-600"
          />


          <div>


            <h1
              className="
              text-3xl
              font-bold
              text-black
              "
            >
              Calendar
            </h1>



            <p
              className="
              text-sm
              text-slate-500
              "
            >
              Manage your meetings and events
            </p>


          </div>


        </div>





        <button
          onClick={()=>setShowForm(true)}
          className="
          flex
          items-center
          gap-2
          rounded-xl
          bg-violet-600
          px-5
          py-3
          text-sm
          font-semibold
          text-white
          "
        >

          <Plus size={18}/>

          Add Event


        </button>



      </div>





      {/* CALENDAR BOX */}



      <div
        className="
        mt-8
        rounded-3xl
        border
        bg-white
        p-6
        shadow-sm
        "
      >



        <div
          className="
          flex
          items-center
          justify-between
          "
        >


          <button
            className="
            rounded-full
            p-2
            hover:bg-slate-100
            "
          >

            <ChevronLeft/>

          </button>





          <h2
            className="
            text-xl
            font-bold
            text-black
            "
          >

            August 2026

          </h2>




          <button
            className="
            rounded-full
            p-2
            hover:bg-slate-100
            "
          >

            <ChevronRight/>

          </button>



        </div>





        <div
          className="
          mt-6
          grid
          grid-cols-7
          gap-4
          "
        >


          {
            Array.from({length:35}).map((_,i)=>{


              const day = i + 1;


              const eventDay = hasEvent(day);



              return (


                <div
                  key={i}
                  className={`
                  h-24
                  rounded-xl
                  border
                  p-3
                  text-sm
                  transition

                  ${
                    eventDay

                    ?

                    "bg-violet-600 text-white border-violet-600"

                    :

                    "border-slate-200 text-slate-500"
                  }

                  `}
                >


                  <div
                    className="
                    font-semibold
                    "
                  >

                    {day}

                  </div>



                  {
                    eventDay && (

                      <div
                        className="
                        mt-2
                        rounded-md
                        bg-white/20
                        px-2
                        py-1
                        text-xs
                        "
                      >

                        Event

                      </div>

                    )
                  }



                </div>


              );


            })
          }



        </div>


      </div>

      {/* EVENTS LIST */}


      <div
        className="
        mt-8
        "
      >


        <h2
          className="
          text-xl
          font-bold
          text-black
          "
        >

          Events

        </h2>




        <div
          className="
          mt-4
          space-y-3
          "
        >



          {
            events.length === 0 && (

              <div
                className="
                rounded-xl
                border
                bg-white
                p-4
                text-slate-500
                "
              >

                No events yet.

              </div>

            )
          }






          {
            events.map((event)=>(


              <div
                key={event.id}
                className="
                flex
                items-center
                justify-between
                rounded-xl
                border
                bg-white
                p-4
                "
              >



                <div>


                  <h3
                    className="
                    font-semibold
                    text-black
                    "
                  >

                    {event.title}

                  </h3>




                  <p
                    className="
                    mt-1
                    flex
                    items-center
                    gap-2
                    text-sm
                    text-slate-500
                    "
                  >

                    <Clock size={14}/>

                    {event.date}

                    {
                      event.time &&
                      ` • ${event.time}`
                    }

                  </p>




                  {
                    event.description && (

                      <p
                        className="
                        mt-2
                        text-sm
                        text-slate-500
                        "
                      >

                        {event.description}

                      </p>

                    )
                  }



                </div>





                <button
                  onClick={()=>deleteEvent(event.id)}
                  className="
                  rounded-lg
                  p-2
                  text-red-500
                  hover:bg-red-50
                  "
                >

                  <Trash2 size={18}/>


                </button>



              </div>


            ))
          }




        </div>



      </div>









      {/* ADD EVENT MODAL */}

      {/* ADD EVENT MODAL */}

      {
        showForm && (

          <div
            className="
            fixed
            inset-0
            flex
            items-center
            justify-center
            bg-black/30
            "
          >

            <div
              className="
              w-[400px]
              rounded-2xl
              bg-white
              p-6
              "
            >

              <h2
                className="
                text-xl
                font-bold
                text-black
                "
              >
                Add Event
              </h2>


              <input
                placeholder="Event title"
                value={title}
                onChange={(e)=>setTitle(e.target.value)}
                className="
                mt-4
                w-full
                rounded-lg
                border
                p-3
                "
              />


              <input
                type="date"
                value={date}
                onChange={(e)=>setDate(e.target.value)}
                className="
                mt-3
                w-full
                rounded-lg
                border
                p-3
                "
              />


              <input
                type="time"
                value={time}
                onChange={(e)=>setTime(e.target.value)}
                className="
                mt-3
                w-full
                rounded-lg
                border
                p-3
                "
              />


              <textarea
                placeholder="Description"
                value={description}
                onChange={(e)=>setDescription(e.target.value)}
                className="
                mt-3
                w-full
                rounded-lg
                border
                p-3
                "
              />


              <div className="mt-5 flex gap-3">


                <button
                  onClick={()=>setShowForm(false)}
                  className="
                  flex-1
                  rounded-lg
                  bg-slate-200
                  py-2
                  "
                >
                  Cancel
                </button>



                <button
                  onClick={addEvent}
                  className="
                  flex-1
                  rounded-lg
                  bg-violet-600
                  py-2
                  text-white
                  "
                >
                  Save
                </button>


              </div>


            </div>

          </div>

        )
      }


    </div>
  );
}