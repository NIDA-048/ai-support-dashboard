"use client";

import {
  Home,
  Bot,
  CheckSquare,
  Inbox,
  CalendarDays,
  BarChart3,
  Settings,
  ChevronDown,
  LogOut,
} from "lucide-react";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";


type User = {
  id:string;
  name:string;
  email:string;
};


type Project = {
  id:string;
  title:string;
  color:string;
};





const navItems = [

{
title:"Home",
href:"/dashboard",
icon:Home,
},

{
title:"Prodify AI",
href:"/dashboard/chat",
icon:Bot,
},

{
title:"My Tasks",
href:"/dashboard/tasks",
icon:CheckSquare,
},

{
title:"Inbox",
href:"/dashboard/inbox",
icon:Inbox,
},

{
title:"Calendar",
href:"/dashboard/calendar",
icon:CalendarDays,
},


{
title:"Reports & Analytics",
href:"/dashboard/goals",
icon:BarChart3,
},

];







export default function Sidebar(){


const router = useRouter();

const pathname = usePathname();


const [user,setUser] = useState<User|null>(null);

const [loading,setLoading] = useState(true);

const [openProfile,setOpenProfile] = useState(false);


const [projects,setProjects] = useState<Project[]>([]);

const [notificationCount,setNotificationCount] = useState(0);






useEffect(()=>{


const getUser = async()=>{


try{


const res = await fetch("/api/auth/me",{

credentials:"include"

});


const data = await res.json();



if(!res.ok){

router.push("/login");

return;

}



setUser(data.user);



}catch(error){

router.push("/login");


}finally{

setLoading(false);

}



};



getUser();


},[router]);








useEffect(()=>{


const getProjects = async()=>{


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


getProjects();


},[]);


useEffect(()=>{

const getNotificationCount = async()=>{

try{

const res = await fetch("/api/notifications/count",{
credentials:"include"
});

const data = await res.json();

if(data.success){

setNotificationCount(data.count);

}

}catch(error){

console.log(error);

}

};


getNotificationCount();


},[]);







const handleLogout = async()=>{


await fetch("/api/auth/logout",{

method:"POST",

credentials:"include",

});


router.push("/login");

router.refresh();


};








return (

<aside

className="
flex
min-h-screen
w-[220px]
shrink-0
flex-col
border-r
border-[#E5E7EB]
bg-white
"

>



<div>





<div className="relative p-5">


<button

onClick={()=>setOpenProfile(!openProfile)}

className="
flex
w-full
items-center
gap-3
rounded-2xl
border
border-slate-200
p-3
shadow-sm
"

>


<div

className="
flex
h-10
w-10
items-center
justify-center
rounded-full
bg-gradient-to-r
from-cyan-400
to-blue-600
text-white
font-bold
"

>

{user?.name?.charAt(0)}

</div>




<div className="flex-1 overflow-hidden text-left">


<h2 className="truncate text-sm font-semibold text-black">

{
loading
?
"Loading..."
:
user?.name
}

</h2>



<p className="truncate text-xs text-slate-500">

{user?.email}

</p>


</div>



<ChevronDown size={18}/>


</button>






{
openProfile &&

<div className="
absolute
left-5
right-5
top-20
z-20
rounded-xl
border
bg-white
p-2
shadow-lg
">


<button

onClick={handleLogout}

className="
flex
w-full
items-center
gap-2
rounded-lg
px-3
py-2
text-sm
text-red-600
"

>

<LogOut size={16}/>

Logout

</button>


</div>

}



</div>








<nav className="space-y-3 px-4">


{
navItems.map((item)=>{


const Icon=item.icon;


const active=pathname===item.href;



return (

<button

key={item.title}

onClick={()=>router.push(item.href)}

className={`

flex
w-full
items-center
gap-3
rounded-xl
px-4
py-2.5
text-sm

${
active
?
"bg-[#F4F2FF]"
:
"text-slate-500 hover:bg-slate-100"
}

`}

>


<Icon size={18}/>

<div className="flex flex-1 items-center justify-between">

<span>
{item.title}
</span>


{
item.title === "Inbox" && notificationCount > 0 && (

<span
className="
flex
h-5
min-w-5
items-center
justify-center
rounded-full
bg-violet-600
px-1.5
text-xs
font-bold
text-white
"
>

{notificationCount}

</span>

)

}

</div>


</button>


);


})

}



</nav>







<div className="mt-6 border-t border-slate-200"/>








<div className="px-5 pt-5">



<div className="flex items-center justify-between">


<h3 className="text-xs font-semibold uppercase text-slate-500">

My Projects

</h3>




<button

onClick={()=>router.push("/dashboard/projects/create")}

className="
rounded-full
bg-violet-100
px-3
py-1
text-xs
font-semibold
text-violet-700
"

>

Add +

</button>



</div>








<div className="mt-3 space-y-3">


{

projects.map((project)=>(


<button

key={project.id}

onClick={()=>router.push(`/dashboard/projects/${project.id}`)}

className="
flex
w-full
items-center
gap-3
rounded-lg
px-2
py-2
hover:bg-slate-100
"

>


<span

className={`
h-3
w-3
rounded-[4px]
${project.color}
`}

/>



<span className="text-sm text-slate-600">

{project.title}

</span>


</button>


))

}



</div>


</div>



</div>









<div className="mt-auto px-5 pb-5">


<button

onClick={()=>router.push("/settings")}

className="
flex
w-full
items-center
gap-3
rounded-xl
px-3
py-3
text-sm
text-slate-600
"

>

<Settings size={18}/>

Settings

</button>


</div>




</aside>

);


}