"use client";

import { useEffect, useState } from "react";
import { Target, CheckCircle, Clock, AlertCircle } from "lucide-react";


interface Task {

  id:string;
  title:string;
  description?:string;
  priority:string;
  status:string;
  dueDate?:string;

}



export default function GoalsPage(){


const [tasks,setTasks] = useState<Task[]>([]);



useEffect(()=>{


const getTasks = async()=>{


try{


const res = await fetch("/api/tasks");

const data = await res.json();


if(data.success){

setTasks(data.tasks);

}



}catch(error){

console.log(error);

}


};


getTasks();


},[]);





const total = tasks.length;


const completed = tasks.filter(
(task)=>task.status==="COMPLETE"
).length;



const progress = tasks.filter(
(task)=>task.status==="PROGRESS"
).length;



const pending = total - completed - progress;



const percentage = total
?
Math.round((completed / total)*100)
:
0;




return (

<div className="
min-h-screen
bg-slate-50
p-8
">


{/* Header */}

<div>

<h1 className="
text-3xl
font-bold
text-black
">

Goals & Analytics

</h1>


<p className="
mt-1
text-sm
text-slate-500
">

Track your task progress and performance

</p>


</div>






{/* Circle */}

<div className="
mt-8
rounded-3xl
border
bg-white
p-8
shadow-sm
flex
items-center
gap-10
">


<div className="
relative
flex
h-44
w-44
items-center
justify-center
rounded-full
bg-violet-100
">


<div className="
absolute
h-32
w-32
rounded-full
bg-white
flex
items-center
justify-center
">


<div className="text-center">


<h2 className="
text-3xl
font-bold
text-black
">

{percentage}%

</h2>


<p className="
text-xs
text-slate-500
">

Completed

</p>


</div>


</div>


</div>






<div className="
space-y-4
">


<div>

<p className="text-sm text-slate-500">
Total Tasks
</p>

<h3 className="text-2xl font-bold">
{total}
</h3>

</div>



<div>

<p className="text-sm text-slate-500">
Completed
</p>

<h3 className="text-2xl font-bold text-green-600">
{completed}
</h3>

</div>




<div>

<p className="text-sm text-slate-500">
In Progress
</p>

<h3 className="text-2xl font-bold text-violet-600">
{progress}
</h3>

</div>


</div>


</div>






{/* Tasks */}


<div className="
mt-8
rounded-3xl
border
bg-white
p-6
shadow-sm
">


<h2 className="
text-xl
font-bold
text-black
">

All Goals

</h2>



<div className="
mt-5
space-y-4
">


{
tasks.map((task)=>(


<div
key={task.id}
className="
rounded-xl
border
p-4
"
>


<div className="
flex
justify-between
">


<div>

<h3 className="
font-semibold
text-black
">

{task.title}

</h3>


<p className="
text-sm
text-slate-500
mt-1
">

Priority: {task.priority}

</p>

</div>



{
task.status==="COMPLETE"
?
<CheckCircle className="text-green-500"/>
:
task.status==="PROGRESS"
?
<Clock className="text-violet-600"/>
:
<AlertCircle className="text-orange-500"/>

}



</div>


</div>


))
}



</div>


</div>



</div>

);


}