"use client";

import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";
import Link from "next/link";


type User = {
  name: string;
};



export default function Hero() {

  const [user, setUser] = useState<User | null>(null);


  useEffect(() => {

    const getUser = async () => {

      try {

        const res = await fetch("/api/auth/me", {
          credentials: "include",
        });

        const data = await res.json();

        if (data.success) {
          setUser(data.user);
        }

      } catch (error) {
        console.log(error);
      }

    };


    getUser();

  }, []);



  return (
    <section className="py-4">


      {/* Date */}

      <p className="text-xs font-semibold tracking-wide text-slate-500">
        Mon, July 7
      </p>



      <div className="mt-2 flex items-end justify-between">



        {/* Left */}

        <div>


          <h1
            className="
            text-[28px]
            font-extrabold
            leading-[1.2]
            tracking-[-0.02em]
            text-slate-900
            "
          >
            Hello, {user?.name || "User"}
          </h1>



          <h2
            className="
            mt-1
            bg-gradient-to-r
            from-emerald-500
            via-cyan-500
            to-sky-500
            bg-clip-text
            text-[28px]
            font-bold
            leading-tight
            tracking-[-0.02em]
            text-transparent
            "
          >
            How can I help you today?
          </h2>


        </div>





        {/* Right Buttons */}


        <div className="flex items-center gap-3">



          {/* Ask AI */}


          <Link
            href="/dashboard/chat"
            className="
            group
            flex
            items-center
            gap-3
            rounded-full
            bg-gradient-to-r
            from-violet-600
            via-purple-600
            to-fuchsia-600
            px-6
            py-3
            text-sm
            font-semibold
            text-white
            shadow-md
            transition-all
            duration-300
            hover:scale-105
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
              bg-white/20
              "
            >

              <Sparkles
                size={16}
                className="transition duration-300 group-hover:rotate-12"
              />

            </div>


            Ask AI


          </Link>






          {/* Buttons */}


          {[
            "Get task updates",
            "Create workspace",
            "Connect apps",
          ].map((item) => (

            <div
              key={item}
              className="
              rounded-full
              bg-gradient-to-r
              from-emerald-400
              via-cyan-400
              to-sky-400
              p-[1.5px]
              "
            >

              <button
                className="
                rounded-full
                bg-white
                px-5
                py-3
                text-sm
                font-semibold
                text-slate-800
                "
              >

                {item}

              </button>

            </div>

          ))}


        </div>


      </div>


    </section>
  );
}