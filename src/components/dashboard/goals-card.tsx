"use client";

import { Target } from "lucide-react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";


interface Task {
  id: string;
  title: string;
  description?: string;
  priority: string;
  status: string;
  dueDate?: string;
}



export default function GoalsCard() {


  const router = useRouter();


  const [tasks, setTasks] = useState<Task[]>([]);

  const [loading, setLoading] = useState(true);




  useEffect(()=>{


    const getTasks = async()=>{


      try{


        const res = await fetch("/api/tasks");


        const data = await res.json();



        if(data.success){

          setTasks(data.tasks || []);

        }



      }catch(error){

        console.log(error);

      }
      finally{

        setLoading(false);

      }


    };



    getTasks();



  },[]);






  const getPercentage = (status:string)=>{


    if(status === "COMPLETE"){

      return 100;

    }


    if(status === "PROGRESS"){

      return 60;

    }


    return 20;


  };







  return (

    <div
      className="
      rounded-3xl
      border
      border-slate-200
      bg-white
      p-6
      shadow-sm
      "
    >



      {/* Header */}


      <div className="flex items-center gap-3">


        <Target
          size={22}
          className="text-violet-600"
        />


        <h2
          className="
          text-xl
          font-bold
          text-black
          "
        >

          My Goals

        </h2>


      </div>






      {/* Goals */}


      <div className="mt-5 flex flex-col gap-4">



        {
          loading ? (

            <p className="text-sm text-slate-400">
              Loading goals...
            </p>


          ) : tasks.length === 0 ? (


            <p className="text-sm text-slate-400">
              No goals available
            </p>


          ) : (


            tasks.slice(0,3).map((task)=>(


              <button

                key={task.id}

                onClick={()=>
                  router.push("/dashboard/goals")
                }

                className="
                flex
                items-center
                justify-between
                rounded-xl
                p-2
                text-left
                transition
                hover:bg-slate-50
                "

              >




                {/* Left */}


                <div className="flex-1">


                  <h3
                    className="
                    text-sm
                    font-semibold
                    text-slate-800
                    "
                  >

                    {task.title}

                  </h3>



                  <p
                    className="
                    mt-1
                    text-xs
                    font-medium
                    text-slate-400
                    "
                  >

                    {task.priority} • My Tasks

                  </p>


                </div>






                {/* Progress */}


                <div
                  className="
                  flex
                  items-center
                  gap-2
                  "
                >



                  <div
                    className="
                    h-1.5
                    w-16
                    overflow-hidden
                    rounded-full
                    bg-slate-100
                    "
                  >


                    <div

                      className="
                      h-full
                      rounded-full
                      bg-violet-600
                      "

                      style={{
                        width:`${getPercentage(task.status)}%`
                      }}

                    />


                  </div>





                  <span
                    className="
                    w-8
                    text-right
                    text-xs
                    font-bold
                    text-slate-700
                    "
                  >

                    {getPercentage(task.status)}%

                  </span>



                </div>




              </button>



            ))

          )
        }





      </div>




    </div>

  );


}