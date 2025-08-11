// import { useState } from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import Sidebar from './components/Sidebar';
// import Header from './components/Header';

// // Import your pages
// import Dashboard from './pages/Dashboard';
// import Classes from './pages/Classes';
// import Students from './pages/Students';
// import Attendance from './pages/Attendance';
// import ExamsList from './pages/exams/ExamsList';
// import MarksEntry from './pages/exams/MarksEntry';
// import Marksheets from './pages/exams/Marksheets';
// import Certificates from './pages/exams/Certificates';
// import FeeStructures from './pages/fees/FeeStructures';
// import PaymentStatus from './pages/fees/PaymentStatus';
// import Ledgers from './pages/fees/Ledgers';
// import StaffList from './pages/staff/StaffList';
// import AssignClasses from './pages/staff/AssignClasses';
// import SchoolInfo from './pages/settings/SchoolInfo';
// import Grading from './pages/settings/Grading';
// import Templates from './pages/settings/Templates';
// import SettingsAttendance from './pages/settings/Attendance';
// import Notifications from './pages/settings/Notifications';
// import Backup from './pages/settings/Backup';
// import UserManagement from './pages/settings/UserManagement';
// import RolesPermissions from './pages/RolesPermissions';
// import Profile from './pages/Profile';
// import Login from './pages/Login';
// import Help from './pages/Help';
// import ErrorPage from './pages/ErrorPage';

// function App() {
//   const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
//   const toggleSidebar = () => setSidebarCollapsed(!sidebarCollapsed);

//   return (
//     <Router>
//       <div className="flex flex-col h-screen">
//         <Header toggleSidebar={toggleSidebar} />
//         <div className="flex flex-1 overflow-hidden">
//           <Sidebar collapsed={sidebarCollapsed} toggleCollapse={toggleSidebar} />
//           <main className={`flex-1 overflow-auto transition-all duration-300 ${
//             sidebarCollapsed ? 'ml-20' : 'ml-64'
//           }`}>
//             <div className="p-6">
//               <Routes>
//                 <Route path="/" element={<Dashboard />} />
//                 <Route path="/dashboard" element={<Dashboard />} />
//                 <Route path="/classes" element={<Classes />} />
//                 <Route path="/students" element={<Students />} />
//                 <Route path="/attendance" element={<Attendance />} />
//                 <Route path="/exams/exams-list" element={<ExamsList />} />
//                 <Route path="/exams/marks-entry" element={<MarksEntry />} />
//                 <Route path="/exams/marksheets" element={<Marksheets />} />
//                 <Route path="/exams/certificates" element={<Certificates />} />
//                 <Route path="/fees/fee-structures" element={<FeeStructures />} />
//                 <Route path="/fees/payment-status" element={<PaymentStatus />} />
//                 <Route path="/fees/ledgers" element={<Ledgers />} />
//                 <Route path="/staff/staff-list" element={<StaffList />} />
//                 <Route path="/staff/assign-classes" element={<AssignClasses />} />
//                 <Route path="/settings/school-info" element={<SchoolInfo />} />
//                 <Route path="/settings/grading" element={<Grading />} />
//                 <Route path="/settings/templates" element={<Templates />} />
//                 <Route path="/settings/attendance" element={<SettingsAttendance />} />
//                 <Route path="/settings/notifications" element={<Notifications />} />
//                 <Route path="/settings/backup" element={<Backup />} />
//                 <Route path="/settings/user-management" element={<UserManagement />} />
//                 <Route path="/roles-permissions" element={<RolesPermissions />} />
//                 <Route path="/profile" element={<Profile />} />
//                 <Route path="/login" element={<Login />} />
//                 <Route path="/help" element={<Help />} />
//                 <Route path="*" element={<ErrorPage />} />
//               </Routes>
//             </div>
//           </main>
//         </div>
//       </div>
//     </Router>
//   );
// }

// export default App;


// src/App.jsx
import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Login from './pages/Login';
import { useAuth } from './context/AuthContext';

// Main Pages
import Dashboard from './pages/Dashboard';
import ErrorPage from './pages/Error';
import HelpCenter from './pages/Help';

// Classes & Students
import ClassList from './pages/Classes';
import StudentDirectory from './pages/Students';
import Attendance from './pages/Attendance';

// Exams & Marks
import ExamTerms from './pages/exams/ExamTerms';
import ExamSchedule from './pages/exams/ExamSchedule';
import MarksEntry from './pages/exams/Marksentry';
import Marksheets from './pages/exams/Marksheets';
import Gradebooks from './pages/exams/Gradebooks';
import Certificates from './pages/exams/Certificates';
import ResultAnalysis from './pages/exams/ResultAnalysis';

// Fees & Finance
import FeeStructures from './pages/fees/Feestructures';
import FeeCategories from './pages/fees/FeeCategories';
import Invoices from './pages/fees/Invoices';
// import PaymentStatus from './pages/fees/PaymentStatus';
import Ledgers from './pages/fees/Ledgers';
import FinancialReports from './pages/fees/FinancialReports';

// Staff Management
import StaffDirectory from './pages/staff/Stafflist';
import AssignClasses from './pages/staff/Assignclasses';
import StaffAttendance from './pages/staff/Attendance';

// Settings
import SchoolInfo from './pages/settings/Schoolinfo';
import AcademicCalendar from './pages/settings/AcademicCalendar';
import GradingSystems from './pages/settings/Grading';
import Templates from './pages/settings/Templates';
import AttendanceRules from './pages/settings/AttendanceRules';
import NotificationCenter from './pages/settings/Notifications';
import UserManagement from './pages/settings/Usermanagement';
import RolesPermissions from './pages/settings/RolesPermissions';
import DataBackup from './pages/settings/Backup';

function App() {
  const { currentUser } = useAuth();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(
    localStorage.getItem('sidebarCollapsed') === 'true'
  );

  const toggleSidebar = () => {
    const newState = !sidebarCollapsed;
    setSidebarCollapsed(newState);
    localStorage.setItem('sidebarCollapsed', newState.toString());
  };

  if (!currentUser) {
    return <Login />;
  }

  return (
    <Router>
      <div className="flex flex-col h-screen">
        <Header toggleSidebar={toggleSidebar} />
        <div className="flex flex-1 overflow-hidden">
          <Sidebar collapsed={sidebarCollapsed} toggleCollapse={toggleSidebar} />
          <main className={`flex-1 overflow-auto transition-all duration-300 ${
            sidebarCollapsed ? 'ml-20' : 'ml-64'
          }`}>
            <div className="p-6 min-h-[calc(100vh-64px)] pb-20">
              <Routes>
                <Route path="/login" element={<Navigate to="/dashboard" />} />
                <Route path="/" element={<Dashboard />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/help" element={<HelpCenter />} />
                
                {/* Classes & Students */}
                <Route path="/classes" element={<ClassList />} />
                <Route path="/students" element={<StudentDirectory />} />
                <Route path="/attendance" element={<Attendance />} />
                
                {/* Exams & Marks */}
                <Route path="/exams/terms" element={<ExamTerms />} />
                <Route path="/exams/schedule" element={<ExamSchedule />} />
                <Route path="/exams/marks-entry" element={<MarksEntry />} />
                <Route path="/exams/marksheets" element={<Marksheets />} />
                <Route path="/exams/gradebooks" element={<Gradebooks />} />
                <Route path="/exams/certificates" element={<Certificates />} />
                <Route path="/exams/analysis" element={<ResultAnalysis />} />
                
                {/* Fees & Finance */}
                <Route path="/fees/structures" element={<FeeStructures />} />
                <Route path="/fees/categories" element={<FeeCategories />} />
                <Route path="/fees/invoices" element={<Invoices />} />
                {/* <Route path="/fees/payments" element={<PaymentStatus />} /> */}
                <Route path="/fees/ledgers" element={<Ledgers />} />
                <Route path="/fees/reports" element={<FinancialReports />} />
                
                {/* Staff Management */}
                <Route path="/staff" element={<StaffDirectory />} />
                <Route path="/staff/assign" element={<AssignClasses />} />
                <Route path="/staff/attendance" element={<StaffAttendance />} />
                
                {/* Settings */}
                <Route path="/settings/school" element={<SchoolInfo />} />
                <Route path="/settings/calendar" element={<AcademicCalendar />} />
                <Route path="/settings/grading" element={<GradingSystems />} />
                <Route path="/settings/templates" element={<Templates />} />
                <Route path="/settings/attendance" element={<AttendanceRules />} />
                <Route path="/settings/notifications" element={<NotificationCenter />} />
                <Route path="/settings/users" element={<UserManagement />} />
                <Route path="/settings/roles" element={<RolesPermissions />} />
                <Route path="/settings/backup" element={<DataBackup />} />
                
                <Route path="*" element={<ErrorPage />} />
              </Routes>
            </div>
            
            <footer className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 py-2 text-center text-sm text-gray-500 z-10">
              <div className={`transition-all duration-300 ${sidebarCollapsed ? 'ml-20' : 'ml-64'}`}>
                © {new Date().getFullYear()} WakeUpIT. All rights reserved.
              </div>
            </footer>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;



// import { useState } from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import Sidebar from './components/Sidebar';
// import Header from './components/Header';

// // Main Pages
// import Dashboard from './pages/Dashboard';
// import ErrorPage from './pages/Error';
// import HelpCenter from './pages/Help';

// // Classes & Students
// import ClassList from './pages/Classes';
// import StudentDirectory from './pages/Students';
// import Attendance from './pages/Attendance';

// // Exams & Marks
// import ExamTerms from './pages/exams/ExamTerms';
// import ExamSchedule from './pages/exams/ExamSchedule';
// import MarksEntry from './pages/exams/Marksentry';
// import Marksheets from './pages/exams/Marksheets';
// import Gradebooks from './pages/exams/Gradebooks';
// import Certificates from './pages/exams/Certificates';
// import ResultAnalysis from './pages/exams/ResultAnalysis';

// // Fees & Finance
// import FeeStructures from './pages/fees/Feestructures';
// import FeeCategories from './pages/fees/FeeCategories';
// import Invoices from './pages/fees/Invoices';
// // import PaymentStatus from './pages/fees/PaymentStatus';
// // import PaymentRecords from './pages/fees/PaymentRecords';
// import Ledgers from './pages/fees/Ledgers';
// import FinancialReports from './pages/fees/FinancialReports';

// // Staff Management
// import StaffDirectory from './pages/staff/Stafflist';
// import AssignClasses from './pages/staff/Assignclasses';
// import StaffAttendance from './pages/staff/Attendance';

// // Settings
// import SchoolInfo from './pages/settings/Schoolinfo';
// import AcademicCalendar from './pages/settings/AcademicCalendar';
// import GradingSystems from './pages/settings/Grading';
// import Templates from './pages/settings/Templates';
// import AttendanceRules from './pages/settings/AttendanceRules';
// import NotificationCenter from './pages/settings/Notifications';
// import UserManagement from './pages/settings/Usermanagement';
// import RolesPermissions from './pages/settings/RolesPermissions';
// import DataBackup from './pages/settings/Backup';

// function App() {
//   const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
//   const toggleSidebar = () => setSidebarCollapsed(!sidebarCollapsed);

//   return (
//     <Router>
//       <div className="flex flex-col h-screen">
//         <Header toggleSidebar={toggleSidebar} />
//         <div className="flex flex-1 overflow-hidden">
//           <Sidebar collapsed={sidebarCollapsed} toggleCollapse={toggleSidebar} />
//           <main className={`flex-1 overflow-auto transition-all duration-300 ${
//             sidebarCollapsed ? 'ml-20' : 'ml-64'
//           }`}>
//             <div className="p-6">
//               <Routes>
//                 {/* Main Routes */}
//                 <Route path="/" element={<Dashboard />} />
//                 <Route path="/dashboard" element={<Dashboard />} />
//                 <Route path="/help" element={<HelpCenter />} />
                
//                 {/* Classes & Students */}
//                 <Route path="/classes" element={<ClassList />} />
//                 <Route path="/students" element={<StudentDirectory />} />
//                 <Route path="/attendance" element={<Attendance />} />
                
//                 {/* Exams & Marks */}
//                 <Route path="/exams/terms" element={<ExamTerms />} />
//                 <Route path="/exams/schedule" element={<ExamSchedule />} />
//                 <Route path="/exams/marks-entry" element={<MarksEntry />} />
//                 <Route path="/exams/marksheets" element={<Marksheets />} />
//                 <Route path="/exams/gradebooks" element={<Gradebooks />} />
//                 <Route path="/exams/certificates" element={<Certificates />} />
//                 <Route path="/exams/analysis" element={<ResultAnalysis />} />
                
//                 {/* Fees & Finance */}
//                 <Route path="/fees/structures" element={<FeeStructures />} />
//                 <Route path="/fees/categories" element={<FeeCategories />} />
//                 <Route path="/fees/invoices" element={<Invoices />} />
//                 {/* <Route path="/fees/payments" element={<PaymentStatus />} /> */}
//                 {/* <Route path="/fees/records" element={<PaymentRecords />} /> */}
//                 <Route path="/fees/ledgers" element={<Ledgers />} />
//                 <Route path="/fees/reports" element={<FinancialReports />} />
                
//                 {/* Staff Management */}
//                 <Route path="/staff" element={<StaffDirectory />} />
//                 <Route path="/staff/assign" element={<AssignClasses />} />
//                 <Route path="/staff/attendance" element={<StaffAttendance />} />
                
//                 {/* Settings */}
//                 <Route path="/settings/school" element={<SchoolInfo />} />
//                 <Route path="/settings/calendar" element={<AcademicCalendar />} />
//                 <Route path="/settings/grading" element={<GradingSystems />} />
//                 <Route path="/settings/templates" element={<Templates />} />
//                 <Route path="/settings/attendance" element={<AttendanceRules />} />
//                 <Route path="/settings/notifications" element={<NotificationCenter />} />
//                 <Route path="/settings/users" element={<UserManagement />} />
//                 <Route path="/settings/roles" element={<RolesPermissions />} />
//                 <Route path="/settings/backup" element={<DataBackup />} />
                
//                 {/* Error Handling */}
//                 <Route path="/pages/error" element={<ErrorPage />} />
//               </Routes>
//             </div>
//              {/* Copyright Footer */}
//             <footer className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 py-2 text-center text-sm text-gray-500 z-10">
//               <div className={`transition-all duration-300 ${sidebarCollapsed ? 'ml-20' : 'ml-64'}`}>
//                 © {new Date().getFullYear()} WakeUpIT. All rights reserved.
//               </div>
//             </footer>
//           </main>
//         </div>
//       </div>
//     </Router>
//   );
// }

// export default App;