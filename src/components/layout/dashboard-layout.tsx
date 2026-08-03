import Sidebar from "./sidebar";


export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  return (

    <div
      className="
      flex
      min-h-screen
      items-stretch
      bg-[#F5F6FA]
      "
    >


      {/* Sidebar */}

      <Sidebar />



      {/* Main Content */}

      <main
        className="
        flex-1
        min-h-screen
        "
      >

        {children}

      </main>


    </div>

  );

}