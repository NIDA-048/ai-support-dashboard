import DashboardLayout from "@/components/layout/dashboard-layout";

import TopNavbar from "@/components/dashboard/TopNavbar";
import Hero from "@/components/dashboard/Hero";

import TasksCard from "@/components/dashboard/tasks-card";
import ProjectsCard from "@/components/dashboard/projects-card";
import GoalsCard from "@/components/dashboard/goals-card";
import CalenderCard from "@/components/dashboard/calender-card";
import RemindersCard from "@/components/dashboard/reminders-card";


export default function DashboardPage() {

  return (

    <DashboardLayout>

      <div className="flex flex-col">


        <TopNavbar />


        <main
          className="
          px-6
          py-5
          "
        >


          <Hero />



          <div
            className="
            mt-6
            grid
            grid-cols-12
            gap-5
            items-start
            "
          >



            {/* Left Column */}

            <div
              className="
              col-span-7
              space-y-5
              "
            >

              <TasksCard />


              <GoalsCard />


            </div>





            {/* Right Column */}

            <div
              className="
              col-span-5
              space-y-5
              "
            >


              <ProjectsCard />


              <CalenderCard />


              <RemindersCard />


            </div>


          </div>


        </main>


      </div>


    </DashboardLayout>

  );
}