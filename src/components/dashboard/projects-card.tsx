"use client";

import {
  Briefcase,
  ChevronDown,
  Plus,
  Sparkles,
} from "lucide-react";

import { useEffect, useState } from "react";


interface Project {

  id:string;
  title:string;
  tasks:number;
  teammates:number;
  color:string;

}



export default function ProjectsCard(){


const [projects,setProjects] = useState<Project[]>([]);


const [open,setOpen] = useState(false);



const [title,setTitle] = useState("");

const [tasks,setTasks] = useState("");

const [teammates,setTeammates] = useState("");

const [color,setColor] = useState(
"bg-purple-100 text-purple-600"
);






const fetchProjects = async()=>{


try{


const res = await fetch("/api/projects");


const data = await res.json();



if(data.success){

setProjects(data.projects);

}



}catch(error){

console.log(error);

}


};





useEffect(()=>{

fetchProjects();

},[]);








const createProject = async()=>{


console.log("button clicked");



if(!title){

alert("Project name required");

return;

}





try{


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


console.log(data);





if(data.success){


setProjects((prev)=>[

...prev,

data.project

]);



setTitle("");

setTasks("");

setTeammates("");

setOpen(false);


}




}catch(error){


console.log(error);


}


};







return (

<div
className="
w-full
overflow-hidden
rounded-3xl
border
border-slate-200
bg-white
p-4
shadow-sm
"
>



{/* Header */}


<div className="flex items-center justify-between">


<div className="flex items-center gap-3">


<Briefcase
size={22}
className="text-violet-600"
/>


<h2 className="text-xl font-bold text-black">

Projects

</h2>


</div>





<button className="flex items-center gap-1 text-sm font-medium text-slate-400">

Recents

<ChevronDown size={15}/>

</button>


</div>









{/* Form */}


{

open && (


<div className="mt-4 rounded-xl border border-slate-200 p-3">


<input

value={title}

onChange={(e)=>setTitle(e.target.value)}

placeholder="Project name"

className="
w-full
rounded-lg
border
px-3
py-2
text-sm
"

/>





<input

type="number"

value={tasks}

onChange={(e)=>setTasks(e.target.value)}

placeholder="Tasks"

className="
mt-2
w-full
rounded-lg
border
px-3
py-2
text-sm
"

/>





<input

type="number"

value={teammates}

onChange={(e)=>setTeammates(e.target.value)}

placeholder="Teammates"

className="
mt-2
w-full
rounded-lg
border
px-3
py-2
text-sm
"

/>







<div className="mt-3 flex gap-2">


<button

type="button"

onClick={()=>setColor(
"bg-purple-100 text-purple-600"
)}

className="
h-6
w-6
rounded-full
bg-purple-500
"

/>





<button

type="button"

onClick={()=>setColor(
"bg-blue-100 text-blue-600"
)}

className="
h-6
w-6
rounded-full
bg-blue-500
"

/>





<button

type="button"

onClick={()=>setColor(
"bg-cyan-100 text-cyan-600"
)}

className="
h-6
w-6
rounded-full
bg-cyan-400
"

/>



</div>







<button

type="button"

onClick={createProject}

className="
mt-3
rounded-lg
bg-violet-600
px-4
py-2
text-sm
font-semibold
text-white
"

>

Create

</button>



</div>


)

}








{/* Projects Grid */}



<div className="mt-4 grid grid-cols-2 gap-3">






<button

type="button"

onClick={()=>setOpen(true)}

className="
h-16
flex
items-center
gap-3
rounded-xl
border
border-slate-200
px-3
"

>


<span

className="
flex
h-9
w-9
items-center
justify-center
rounded-lg
border-2
border-dashed
border-slate-300
"

>

<Plus size={17}/>

</span>



<span className="text-sm font-semibold text-black">

Create new project

</span>



</button>








{
projects.map((project)=>(


<div

key={project.id}

className="
flex
h-16
items-center
gap-3
rounded-xl
border
border-slate-200
px-3
"

>



<div

className={`
flex
h-9
w-9
items-center
justify-center
rounded-lg
${project.color}
`}

>


<Sparkles size={16}/>


</div>





<div>


<h3 className="text-sm font-semibold text-black">

{project.title}

</h3>




<p className="text-xs text-slate-400">

{project.tasks} tasks • {project.teammates} teammates

</p>


</div>




</div>


))

}



</div>



</div>

);


}