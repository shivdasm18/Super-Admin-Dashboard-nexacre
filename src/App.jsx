import { useState } from "react";
import Sidebar from "./components/layout/Sidebar";
import Topbar from "./components/layout/Topbar";

import Dashboard from "./components/sections/Dashboard";
import Patients from "./components/sections/Patients";
import Appointments from "./components/sections/Appointments";
import DoctorsStaff from "./components/sections/DoctorsStaff";
import WardsBeds from "./components/sections/WardsBeds";
import Pharmacy from "./components/sections/Pharmacy";
import LabDiagnostics from "./components/sections/LabDiagnostics";
import Billing from "./components/sections/Billing";
import Settings from "./components/sections/Settings";

const SECTION_MAP = {
  "Dashboard": Dashboard,
  "Patients": Patients,
  "Appointments": Appointments,
  "Doctors & Staff": DoctorsStaff,
  "Wards & Beds": WardsBeds,
  "Pharmacy": Pharmacy,
  "Lab & Diagnostics": LabDiagnostics,
  "Billing": Billing,
  "Settings": Settings,
};

export default function App() {
  const [activeSection, setActiveSection] = useState("Dashboard");

  const ActiveComponent =
    SECTION_MAP[activeSection] || Dashboard;

  return (
    <div className="flex h-screen bg-slate-100 font-sans overflow-hidden">

      {/* Sidebar */}
      <Sidebar
        active={activeSection}
        onNavigate={setActiveSection}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden md:ml-0 ml-20">

        {/* Topbar */}
        <Topbar activeSection={activeSection} />

        {/* Main Section */}
        <main
          key={activeSection}
          className="flex-1 overflow-y-auto p-3 sm:p-4 md:p-6"
          style={{ animation: "sectionIn 0.22s ease both" }}
        >
          <style>{`
            @keyframes sectionIn {
              from {
                opacity: 0;
                transform: translateY(10px);
              }
              to {
                opacity: 1;
                transform: translateY(0);
              }
            }
          `}</style>

          <div className="w-full max-w-[1600px] mx-auto">
            <ActiveComponent />
          </div>

        </main>
      </div>
    </div>
  );
}