"use client";

import {
  Timer,
  ChevronUp,
  Bell,
  Trash2,
  Check,
  Plus,
} from "lucide-react";

import { useEffect, useState } from "react";


type Reminder = {
  id:string;
  title:string;
  message:string;
};


type Event = {
  id:string;
  title:string;
  date:string;
  time?:string;
};




export default function RemindersCard(){


const [open,setOpen] = useState(true);

const [events,setEvents] = useState<Event[]>([]);

const [reminders,setReminders] = useState<Reminder[]>([]);


const [showForm,setShowForm] = useState(false);

const [title,setTitle] = useState("");

const [message,setMessage] = useState("");







const fetchData = async()=>{


try{


const eventRes = await fetch("/api/events",{
credentials:"include"
});


const eventData = await eventRes.json();



if(eventData.success){

setEvents(eventData.events);

}





const reminderRes = await fetch("/api/reminders",{
credentials:"include"
});


const reminderData = await reminderRes.json();



if(reminderData.success){

setReminders(reminderData.reminders);

}



}catch(error){

console.log(error);

}


};





useEffect(()=>{

fetchData();

},[]);







// CREATE REMINDER


const addReminder = async()=>{


if(!title || !message){

return;

}



try{


const res = await fetch("/api/reminders",{

method:"POST",

headers:{
"Content-Type":"application/json",
},


body:JSON.stringify({

title,

message,

})

});



const data = await res.json();



if(data.success){


setReminders((prev)=>[
data.reminder,
...prev
]);


setTitle("");

setMessage("");

setShowForm(false);


}


}catch(error){

console.log(error);

}


};








// DELETE EVENT


const deleteEvent = async(id:string)=>{


try{


const res = await fetch(`/api/events/${id}`,{

method:"DELETE",

credentials:"include",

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







// DELETE REMINDER


const deleteReminder = async(id:string)=>{


try{


const res = await fetch(`/api/reminders/${id}`,{

method:"DELETE",

credentials:"include",

});



if(res.ok){


setReminders((prev)=>

prev.filter(
(item)=>item.id !== id
)

);


}



}catch(error){

console.log(error);

}


};







// SEND TO INBOX


const sendNotification = async(
title:string,
message:string
)=>{


try{


await fetch("/api/notifications/create",{

method:"POST",

headers:{
"Content-Type":"application/json",
},


body:JSON.stringify({

title,

message,

})

});


}catch(error){

console.log(error);

}


};








return (

<div
className="
rounded-3xl
border
border-slate-200
bg-white
p-5
shadow-sm
"
>




<div className="flex items-center justify-between">


<div className="flex items-center gap-3">


<Timer
size={22}
className="text-violet-600"
/>


<h2 className="text-xl font-bold text-black">
Reminders
</h2>


</div>



<button
onClick={()=>setShowForm(true)}
className="
rounded-full
bg-violet-100
p-2
text-violet-700
"
>

<Plus size={18}/>

</button>


</div>






<button
onClick={()=>setOpen(!open)}
className="
mt-5
flex
items-center
gap-3
"
>

<ChevronUp size={16}/>

<span className="text-sm font-semibold">
Today
</span>


<span className="text-sm text-slate-400">
•
{events.length + reminders.length}
</span>


</button>







{
open && (

<div className="mt-3">





{
events.map((event)=>(


<div
key={event.id}
className="
flex
items-center
justify-between
border-b
py-4
"
>


<div>


<p className="text-sm font-semibold text-black">

{event.title}

</p>


<p className="text-xs text-slate-400">

{event.date}

{event.time && ` • ${event.time}`}

</p>


</div>





<div className="flex gap-3">



<button
onClick={()=>sendNotification(
event.title,
`Event scheduled on ${event.date}`
)}
>

<Bell
size={17}
className="text-slate-500 hover:text-violet-600"
/>


</button>





<button
onClick={()=>deleteEvent(event.id)}
>

<Trash2
size={17}
className="text-red-500"
/>


</button>




<Check
size={16}
className="
rounded-full
bg-sky-400
text-white
"
/>



</div>



</div>


))

}








{
reminders.map((item)=>(


<div
key={item.id}
className="
flex
items-center
justify-between
border-b
py-4
"
>


<div>


<p className="text-sm font-semibold text-black">

{item.title}

</p>


<p className="text-xs text-slate-400">

{item.message}

</p>


</div>





<div className="flex gap-3">


<button
onClick={()=>sendNotification(
item.title,
item.message
)}
>


<Bell
size={17}
className="text-slate-500 hover:text-violet-600"
/>


</button>




<button
onClick={()=>deleteReminder(item.id)}
>


<Trash2
size={17}
className="text-red-500"
/>


</button>




<Check
size={16}
className="
rounded-full
bg-sky-400
text-white
"
/>



</div>



</div>


))

}



</div>


)

}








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
w-[350px]
rounded-2xl
bg-white
p-6
"
>


<h2 className="text-xl font-bold">
Add Reminder
</h2>



<input
placeholder="Title"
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




<textarea
placeholder="Message"
value={message}
onChange={(e)=>setMessage(e.target.value)}
className="
mt-3
w-full
rounded-lg
border
p-3
"
/>



<button
onClick={addReminder}
className="
mt-4
w-full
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


)

}



</div>

);

}