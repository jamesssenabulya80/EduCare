import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";

import Dashboard from "./pages/Dashboard";
import Learners from "./pages/Learners";
import LearnerProfile from "./pages/LearnersProfile";
import Classes from "./pages/Classes";
import ClassDetails from "./pages/ClassDetails";
import Academics from "./pages/Academics";
import Attendance from "./pages/Attendance";
import Teachers from "./pages/Teachers";
import Staff from "./pages/Staff";
import Discipline from "./pages/Discipline";
import Reports from "./pages/Reports";

function AppLayout() {
  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <Topbar />

        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/learners" element={<Learners />} />
          <Route path="/learners/:id" element={<LearnerProfile />} />
          <Route path="/classes" element={<Classes />} />
          <Route path="/classes/:classId" element={<ClassDetails />} />
          <Route path="/academics" element={<Academics />} />
          <Route path="/attendance" element={<Attendance />} />
          <Route path="/teachers" element={<Teachers />} />
          <Route path="/staff" element={<Staff />} />
          <Route path="/discipline" element={<Discipline />} />
          <Route path="/reports" element={<Reports />} />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}

export default App;
