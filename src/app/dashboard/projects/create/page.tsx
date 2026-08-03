"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Sparkles } from "lucide-react";



export default function CreateProjectPage(){


const router = useRouter();


const [title,setTitle] = useState("");

const [tasks,setTasks] = useState("");

const [teammates,setTeammates] = useState("");

const [color,setColor] = useState(
"bg-purple-500"
);






const createProject = async()=>{


if(!title){

alert("Project name required");

return;

}




const res = await fetch("/api/projects",{

method:"POST",

headers:{

"Content-Type":"application/json"

},


body:JSON.stringify({

title,

tasks:Number(tasks),

teammates:Number(teammates),

color

})


});



const data = await res.json();




if(data.success){

router.push("/dashboard");

router.refresh();

}



};








return (

<div className="p-8">


<button

onClick={()=>router.back()}

className="
mb-6
flex
items-center
gap-2
text-sm
text-slate-500
"

>

<ArrowLeft size={16}/>

Back

</button>





<div className="
max-w-xl
rounded-3xl
border
border-slate-200
bg-white
p-6
shadow-sm
">


<div className="flex items-center gap-3">


<div className="
flex
h-10
w-10
items-center
justify-center
rounded-xl
bg-purple-100
text-purple-600
">

<Sparkles size={20}/>

</div>



<h1 className="text-2xl font-bold text-black">

Create Project

</h1>


</div>








<input

value={title}

onChange={(e)=>setTitle(e.target.value)}

placeholder="Project name"

className="
mt-6
w-full
rounded-xl
border
px-4
py-3
text-sm
"

/>








<input

type="number"

value={tasks}

onChange={(e)=>setTasks(e.target.value)}

placeholder="Number of tasks"

className="
mt-3
w-full
rounded-xl
border
px-4
py-3
text-sm
"

/>








<input

type="number"

value={teammates}

onChange={(e)=>setTeammates(e.target.value)}

placeholder="Number of teammates"

className="
mt-3
w-full
rounded-xl
border
px-4
py-3
text-sm
"

/>








<div className="mt-5">


<p className="mb-3 text-sm font-semibold text-black">

Select color

</p>



<div className="flex gap-3">


<button

type="button"

onClick={()=>setColor("bg-purple-500")}

className="
h-8
w-8
rounded-full
bg-purple-500
"

/>



<button

type="button"

onClick={()=>setColor("bg-blue-500")}

className="
h-8
w-8
rounded-full
bg-blue-500
"

/>



<button

type="button"

onClick={()=>setColor("bg-sky-400")}

className="
h-8
w-8
rounded-full
bg-sky-400
"

/>


</div>


</div>









<button

onClick={createProject}

className="
mt-6
w-full
rounded-xl
bg-violet-600
py-3
text-sm
font-semibold
text-white
hover:bg-violet-700
"

>

Create Project

</button>






</div>



</div>

);


}