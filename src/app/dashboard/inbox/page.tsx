"use client";

import { useEffect, useState } from "react";
import { Inbox, Check, Trash2 } from "lucide-react";


type Notification = {
  id:string;
  title:string;
  message:string;
  read:boolean;
  createdAt:string;
};



export default function InboxPage(){


const [notifications,setNotifications] = useState<Notification[]>([]);





const fetchNotifications = async()=>{


try{


const res = await fetch("/api/notifications",{
credentials:"include"
});


const data = await res.json();



if(data.success){

setNotifications(data.notifications);

}



}catch(error){

console.log(error);

}


};






useEffect(()=>{


fetchNotifications();


},[]);









const markRead = async(id:string)=>{


try{


await fetch(`/api/notifications/${id}`,{

method:"PUT",

credentials:"include"

});




setNotifications((prev)=>

prev.map((item)=>

item.id===id

?

{
...item,
read:true
}

:

item

)

);



}catch(error){

console.log(error);

}



};









const deleteNotification = async(id:string)=>{


try{


const res = await fetch(`/api/notifications/${id}`,{

method:"DELETE",

credentials:"include",

});





const data = await res.json();




if(data.success){


setNotifications((prev)=>

prev.filter(

(item)=>item.id !== id

)

);


}



}catch(error){

console.log(error);

}


};










return (


<div className="min-h-screen bg-slate-50 p-8">





<div className="flex items-center gap-3">



<Inbox
size={30}
className="text-violet-600"
/>



<div>


<h1 className="text-3xl font-bold text-black">

Inbox

</h1>



<p className="text-sm text-slate-500">

Your notifications

</p>



</div>



</div>









<div className="mt-8 space-y-4">





{
notifications.length===0 && (


<div className="
rounded-xl
border
bg-white
p-5
text-slate-500
">

No notifications

</div>


)

}







{
notifications.map((notification)=>(


<div

key={notification.id}

className={`

rounded-2xl
border
bg-white
p-5
flex
items-start
justify-between
gap-4

${
!notification.read
?
"border-violet-500 bg-violet-50"
:
""
}

`}

>




<div className="flex-1">


<h2 className="font-semibold text-black">

{notification.title}

</h2>




<p className="mt-2 text-sm text-slate-600">

{notification.message}

</p>




<p className="mt-2 text-xs text-slate-400">

{new Date(notification.createdAt).toLocaleString()}

</p>



</div>







<div className="flex items-center gap-2">





{
!notification.read && (


<button

onClick={()=>markRead(notification.id)}

className="
flex
items-center
gap-2
rounded-lg
bg-violet-600
px-3
py-2
text-sm
text-white
"

>

<Check size={16}/>

Read

</button>


)

}






<button

onClick={()=>deleteNotification(notification.id)}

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







</div>



))

}





</div>






</div>


);


}