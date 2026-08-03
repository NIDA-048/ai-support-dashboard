"use client";

import { Bell, CircleHelp, Search } from "lucide-react";
import { useEffect, useState } from "react";


type User = {
  name: string;
  email: string;
};



export default function TopNavbar() {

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
    <header
      className="
      sticky
      top-0
      z-20
      flex
      h-16
      items-center
      justify-between
      border-b
      border-slate-200
      bg-white
      px-8
      "
    >


      {/* Search */}


      <div
        className="
        flex
        h-10
        w-[320px]
        items-center
        rounded-full
        border
        border-slate-200
        bg-slate-50
        px-4
        "
      >

        <Search
          size={17}
          className="text-slate-400"
        />


        <input
          type="text"
          placeholder="Search anything..."
          className="
          ml-3
          w-full
          bg-transparent
          text-sm
          font-medium
          text-slate-800
          outline-none
          placeholder:text-slate-400
          "
        />


      </div>





      {/* Right */}


      <div
        className="
        flex
        items-center
        gap-5
        "
      >


        <Bell
          size={20}
          className="
          cursor-pointer
          text-slate-500
          transition
          hover:text-violet-600
          "
        />



        <CircleHelp
          size={20}
          className="
          cursor-pointer
          text-slate-500
          transition
          hover:text-violet-600
          "
        />





        <div className="h-8 w-px bg-slate-300" />





        {/* Profile */}


        <div className="flex items-center gap-3">


          <div
            className="
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-full
            bg-violet-600
            text-sm
            font-bold
            text-white
            "
          >
            {user?.name?.charAt(0) || "U"}

          </div>



          <div>


            <h3
              className="
              text-sm
              font-bold
              text-slate-900
              "
            >
              {user?.name || "User"}
            </h3>



            <p
              className="
              text-xs
              font-medium
              text-slate-400
              "
            >
              Personal Workspace
            </p>



          </div>


        </div>


      </div>


    </header>
  );
}