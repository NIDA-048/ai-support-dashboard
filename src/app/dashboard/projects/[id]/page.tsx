"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import {
  Briefcase,
  Users,
  CheckSquare,
  CalendarDays,
} from "lucide-react";


type Project = {
  id: string;
  title: string;
  description: string | null;
  tasks: number;
  teammates: number;
  color: string;
  createdAt: string;
};


export default function ProjectDetailPage() {


  const params = useParams();

  const id = params.id as string;


  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);



  useEffect(() => {


    const getProject = async () => {

      try {


        const res = await fetch(`/api/projects/${id}`);


        const data = await res.json();


        if(data.success){

          setProject(data.project);

        }


      } catch(error){

        console.log(error);

      } finally {

        setLoading(false);

      }


    };


    if(id){

      getProject();

    }


  },[id]);




  if(loading){

    return (
      <div className="p-8 text-slate-500">
        Loading project...
      </div>
    );

  }



  if(!project){

    return (
      <div className="p-8 text-red-500">
        Project not found
      </div>
    );

  }




  return (

    <div className="p-8">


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


        <div className="flex items-center gap-4">


          <div
            className={`
            flex
            h-14
            w-14
            items-center
            justify-center
            rounded-2xl
            ${project.color}
            `}
          >

            <Briefcase size={26}/>

          </div>



          <div>

            <h1
              className="
              text-2xl
              font-bold
              text-black
              "
            >
              {project.title}
            </h1>


            <p className="text-sm text-slate-400">
              Project Details
            </p>


          </div>


        </div>





        <p
          className="
          mt-6
          text-slate-600
          "
        >

          {project.description || "No description added"}

        </p>






        <div
          className="
          mt-8
          grid
          grid-cols-3
          gap-4
          "
        >


          <div className="rounded-2xl bg-slate-50 p-4">


            <CheckSquare
              className="text-violet-600"
            />


            <p className="mt-3 text-sm text-slate-400">
              Tasks
            </p>


            <h2 className="text-xl font-bold">
              {project.tasks}
            </h2>


          </div>






          <div className="rounded-2xl bg-slate-50 p-4">


            <Users
              className="text-blue-600"
            />


            <p className="mt-3 text-sm text-slate-400">
              Teammates
            </p>


            <h2 className="text-xl font-bold">
              {project.teammates}
            </h2>


          </div>






          <div className="rounded-2xl bg-slate-50 p-4">


            <CalendarDays
              className="text-cyan-600"
            />


            <p className="mt-3 text-sm text-slate-400">
              Created
            </p>


            <h2 className="text-sm font-bold">
              {new Date(project.createdAt).toLocaleDateString()}
            </h2>


          </div>



        </div>



      </div>



    </div>

  );

}