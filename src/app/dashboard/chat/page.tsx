"use client";

import {
  Bot,
  Send,
  User,
  Sparkles,
} from "lucide-react";

import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";


type Message = {
  id:number;
  role:"user" | "ai";
  text:string;
};



const suggestions = [
  "How can I manage my tasks?",
  "Give me productivity tips",
  "Create a project plan for me",
  "Help me organize my day",
  "Explain my dashboard features",
];



export default function ChatPage(){


const [message,setMessage] = useState("");

const [loading,setLoading] = useState(false);


const [messages,setMessages] = useState<Message[]>([

{
id:1,
role:"ai",
text:"Hello! I am Prodify AI Assistant. How can I help you today?"
}

]);





const sendMessage = async(customMessage?:string)=>{


const userText = customMessage || message;


if(!userText.trim() || loading) return;



setMessages((prev)=>[

...prev,

{
id:Date.now(),
role:"user",
text:userText
}

]);



setMessage("");

setLoading(true);



try{


const res = await fetch("/api/chat",{


method:"POST",


headers:{

"Content-Type":"application/json"

},


body:JSON.stringify({

message:userText

})


});



const data = await res.json();



if(data.success){


setMessages((prev)=>[

...prev,

{

id:Date.now(),

role:"ai",

text:data.reply

}

]);


}else{


setMessages((prev)=>[

...prev,

{

id:Date.now(),

role:"ai",

text:"Sorry, I could not generate a response."

}

]);


}



}catch(error){


console.log(error);


setMessages((prev)=>[

...prev,

{

id:Date.now(),

role:"ai",

text:"Something went wrong."

}

]);


}finally{


setLoading(false);


}


};







return (

<div
className="
min-h-screen
bg-slate-50
p-8
"
>


<div
className="
rounded-3xl
border
bg-white
shadow-sm
overflow-hidden
"
>


{/* HEADER */}


<div
className="
flex
items-center
gap-3
border-b
p-6
"
>


<div
className="
flex
h-12
w-12
items-center
justify-center
rounded-full
bg-violet-100
"
>

<Bot
className="text-violet-600"
/>

</div>



<div>

<h1
className="
text-2xl
font-bold
text-black
"
>
Prodify AI
</h1>


<p
className="
text-sm
text-slate-500
"
>
AI Support Assistant
</p>


</div>


</div>
{/* CHAT AREA */}


<div
className="
h-[500px]
space-y-5
overflow-y-auto
p-6
"
>


{
messages.map((msg)=>(


<div

key={msg.id}

className={`

flex
items-start
gap-3

${
msg.role==="user"
?
"justify-end"
:
"justify-start"

}

`}

>



{
msg.role==="ai" && (

<div
className="
flex
h-8
w-8
items-center
justify-center
rounded-full
bg-violet-600
"
>

<Bot
size={16}
className="text-white"
/>

</div>

)

}





<div

className={`

max-w-[70%]
rounded-2xl
px-4
py-3
text-sm

${
msg.role==="user"

?

"bg-violet-600 text-white"

:

"bg-slate-100 text-black"

}

`}

>


{
msg.role === "ai" ? (

<ReactMarkdown
remarkPlugins={[remarkGfm]}

components={{

h1:({children})=>(

<h1 className="mb-2 text-lg font-bold">

{children}

</h1>

),


h2:({children})=>(

<h2 className="mb-2 text-base font-bold">

{children}

</h2>

),


ul:({children})=>(

<ul className="ml-5 list-disc space-y-1">

{children}

</ul>

),


ol:({children})=>(

<ol className="ml-5 list-decimal space-y-1">

{children}

</ol>

),


p:({children})=>(

<p className="mb-2">

{children}

</p>

),


}}

>

{msg.text}

</ReactMarkdown>


)

:

msg.text

}


</div>







{
msg.role==="user" && (

<div
className="
flex
h-8
w-8
items-center
justify-center
rounded-full
bg-slate-200
"
>

<User size={16}/>

</div>

)

}



</div>


))

}





{
loading && (

<div
className="
flex
items-center
gap-3
"
>


<div
className="
flex
h-8
w-8
items-center
justify-center
rounded-full
bg-violet-600
"
>

<Bot
size={16}
className="text-white"
/>

</div>



<div
className="
rounded-2xl
bg-slate-100
px-4
py-3
text-sm
text-slate-500
"
>

Thinking...

</div>


</div>

)

}


</div>







{/* QUICK QUESTIONS */}


<div
className="
border-t
px-6
pt-4
"
>


<div
className="
mb-3
flex
items-center
gap-2
text-sm
font-semibold
text-black
"
>

<Sparkles
size={16}
className="text-violet-600"
/>

Try asking

</div>




<div
className="
flex
flex-wrap
gap-2
pb-4
"
>


{
suggestions.map((item)=>(


<button

key={item}

onClick={()=>sendMessage(item)}

className="
rounded-full
border
border-violet-200
bg-violet-50
px-4
py-2
text-sm
text-violet-700
hover:bg-violet-100
"

>

{item}

</button>


))

}


</div>


</div>








{/* INPUT */}


<div
className="
flex
gap-3
border-t
p-5
"
>


<input

value={message}

onChange={(e)=>setMessage(e.target.value)}


onKeyDown={(e)=>{

if(e.key==="Enter"){

sendMessage();

}

}}


placeholder="Ask Prodify AI..."


className="
flex-1
rounded-xl
border
px-4
py-3
outline-none
"


/>





<button

onClick={()=>sendMessage()}

disabled={loading}

className="
flex
items-center
gap-2
rounded-xl
bg-violet-600
px-5
text-white
disabled:opacity-50
"

>

<Send size={18}/>

Send


</button>



</div>






</div>


</div>


);


}