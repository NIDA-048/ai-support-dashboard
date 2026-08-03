"use client";

import {
  ChevronUp,
  ChevronDown,
  ClipboardList,
  Expand,
  MoreHorizontal,
  Plus,
} from "lucide-react";

import { useEffect, useState } from "react";
import Link from "next/link";


type Task = {
  id: string;
  title: string;
  priority: string;
  status: string;
  dueDate: string | null;
};



export default function TasksCard() {


  const [tasks,setTasks] = useState<Task[]>([]);



  const fetchTasks = async()=>{

    try{

      const res = await fetch("/api/tasks",{
        credentials:"include",
      });


      const data = await res.json();


      if(data.success){

        setTasks(data.tasks);

      }


    }catch(error){

      console.log(error);

    }

  };




  useEffect(()=>{

    fetchTasks();

  },[]);






  const updateStatus = async(
    id:string,
    status:string
  )=>{


    try{


      await fetch(`/api/tasks/${id}`,{

        method:"PATCH",

        headers:{
          "Content-Type":"application/json"
        },


        body:JSON.stringify({
          status
        })

      });



      fetchTasks();


    }catch(error){

      console.log(error);

    }


  };







  const progressTasks = tasks.filter(
    task=>task.status==="PROGRESS"
  );


  const todoTasks = tasks.filter(
    task=>task.status==="PLANNING"
  );


  const completedTasks = tasks.filter(
    task=>task.status==="COMPLETE"
  );






return (

<div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">



{/* Header */}


<div className="flex items-center justify-between">


<div className="flex items-center gap-3">


<ClipboardList
size={22}
className="text-violet-600"
/>



<Link href="/dashboard/tasks">

<h2 className="cursor-pointer text-xl font-bold text-black">
My Tasks
</h2>

</Link>


</div>





<div className="flex items-center gap-2">


<Link href="/dashboard/tasks">

<button className="rounded-lg p-2 hover:bg-slate-100">

<Plus size={18}/>

</button>

</Link>




<button className="rounded-lg p-2 hover:bg-slate-100">

<Expand size={18}/>

</button>




<button className="rounded-lg p-2 hover:bg-slate-100">

<MoreHorizontal size={18}/>

</button>



</div>


</div>





{/* IN PROGRESS */}


<TaskSection
title="IN PROGRESS"
count={progressTasks.length}
color="bg-cyan-100"
/>



<TaskHeader />



{
progressTasks.map(task=>(

<TaskRow
key={task.id}
task={task}
updateStatus={updateStatus}
/>

))
}







{/* TO DO */}


<TaskSection
title="TO DO"
count={todoTasks.length}
color="bg-slate-100"
/>



<TaskHeader />



{
todoTasks.map(task=>(

<TaskRow
key={task.id}
task={task}
updateStatus={updateStatus}
/>

))
}







{/* COMPLETED */}


<TaskSection
title="COMPLETED"
count={completedTasks.length}
color="bg-green-100"
/>



{
completedTasks.map(task=>(

<TaskRow
key={task.id}
task={task}
updateStatus={updateStatus}
/>

))
}



<Link href="/dashboard/tasks">

<button className="mt-5 text-sm font-semibold text-black hover:text-violet-600">

+ Add Task

</button>

</Link>


</div>

);


}
function TaskSection({
  title,
  count,
  color
}:{
  title:string;
  count:number;
  color:string;
}){


return (

<div className="mt-8 flex items-center gap-3">


<ChevronDown size={16}/>


<span className={`rounded-md ${color} px-3 py-2 text-xs font-semibold uppercase text-black`}>

{title}

</span>



<span className="text-sm font-medium text-black">

{count} Tasks

</span>


</div>

);


}







function TaskHeader(){


return (

<div className="mt-4 grid grid-cols-12 border-b border-slate-200 pb-3 text-sm font-medium text-slate-500">


<div className="col-span-7">
Name
</div>


<div className="col-span-2 text-center">
Priority
</div>


<div className="col-span-3 text-right">
Due Date
</div>


</div>

);


}










function TaskRow({
 task,
 updateStatus
}:{
 task:Task;
 updateStatus:(id:string,status:string)=>void;
}){


const [open,setOpen] = useState(false);




const bulletColor =

task.status==="COMPLETE"

?

"bg-green-200 border-green-500"

:

task.status==="PLANNING"

?

"bg-slate-200 border-slate-400"

:

"bg-cyan-100 border-cyan-400";





return (

<div className="relative grid grid-cols-12 items-center border-b border-slate-200 py-4">





<div className="col-span-7 flex items-center gap-3">


<ChevronDown size={16}/>





<div className="relative">


<button

onClick={()=>setOpen(!open)}

className={`h-3 w-3 rounded-[2px] border ${bulletColor}`}

/>







{
open && (

<div className="absolute left-0 top-6 z-30 w-36 rounded-xl border border-slate-200 bg-white p-2 shadow-lg">





<button

onClick={()=>{

updateStatus(task.id,"PROGRESS");

setOpen(false);

}}

className="flex w-full items-center gap-2 rounded-md px-2 py-2 text-xs hover:bg-slate-100"

>

<span className="h-3 w-3 rounded-[2px] border border-cyan-400 bg-cyan-100"/>

Progress

</button>







<button

onClick={()=>{

updateStatus(task.id,"PLANNING");

setOpen(false);

}}

className="flex w-full items-center gap-2 rounded-md px-2 py-2 text-xs hover:bg-slate-100"

>

<span className="h-3 w-3 rounded-[2px] border border-slate-400 bg-slate-200"/>

To Do

</button>







<button

onClick={()=>{

updateStatus(task.id,"COMPLETE");

setOpen(false);

}}

className="flex w-full items-center gap-2 rounded-md px-2 py-2 text-xs hover:bg-green-100"

>

<span className="h-3 w-3 rounded-[2px] border border-green-500 bg-green-200"/>

<span className="text-green-700 font-semibold">

Complete

</span>


</button>





</div>

)

}





</div>






<p className="font-medium text-black">

{task.title}

</p>



</div>








<div className="col-span-2 flex justify-center">


<span className="rounded-md bg-red-200 px-3 py-1 text-xs font-medium text-black">

{task.priority}

</span>


</div>









<div className="col-span-3 text-right">


<span className="text-sm font-medium text-black">


{
task.dueDate

?

new Date(task.dueDate).toLocaleDateString()

:

"No date"

}


</span>


</div>





</div>

);


}