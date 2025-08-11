// import { useState } from 'react';
// import { 
//   LayoutDashboard, Users, BookOpen, CalendarDays, 
//   PencilLine, Award, FileText, IndianRupee, 
//   Receipt, Bookmark, UserCog, Settings, 
//   School, FileEdit, Gauge, CalendarCheck, 
//   Bell, Mail, Database, HelpCircle, 
//   ChevronDown, ChevronRight, Menu, X, 
//   Search, BellDot, Settings2, LogOut, User
// } from 'lucide-react';

// const Sidebar = ({ collapsed, toggleCollapse }) => {
//   const [openDropdown, setOpenDropdown] = useState(null);

//   const toggleDropdown = (name) => {
//     setOpenDropdown(openDropdown === name ? null : name);
//   };

//   const navItems = [
//     { name: 'Dashboard', icon: <LayoutDashboard size={20} /> },
//     { name: 'Classes & Students', icon: <Users size={20} /> },
//     { 
//       name: 'Exams & Marks', 
//       icon: <BookOpen size={20} />,
//       subItems: [
//         { name: 'Exams & Terms', icon: <CalendarDays size={18} /> },
//         { name: 'Marks Entry', icon: <PencilLine size={18} /> },
//         { name: 'Finalize Marksheets', icon: <Award size={18} /> },
//         { name: 'Character Certificates', icon: <FileText size={18} /> },
//       ]
//     },
//     { 
//       name: 'Fees & Finance', 
//       icon: <IndianRupee size={20} />,
//       subItems: [
//         { name: 'Fee Structures', icon: <Receipt size={18} /> },
//         { name: 'Payment Status', icon: <Bookmark size={18} /> },
//         { name: 'Ledgers & Reports', icon: <UserCog size={18} /> },
//       ]
//     },
//     { name: 'Staff Management', icon: <UserCog size={20} /> },
//     { 
//       name: 'Settings', 
//       icon: <Settings size={20} />,
//       subItems: [
//         { name: 'School Info', icon: <School size={18} /> },
//         { name: 'Templates', icon: <FileEdit size={18} /> },
//         { name: 'Grading Schemes', icon: <Gauge size={18} /> },
//         { name: 'Attendance Rules', icon: <CalendarCheck size={18} /> },
//         { name: 'Notifications', icon: <Bell size={18} /> },
//         { name: 'Backup & Import/Export', icon: <Database size={18} /> },
//       ]
//     },
//   ];

//   return (
//     <div className={`bg-white border-r border-gray-200 h-screen fixed transition-all duration-300 z-20 
//       ${collapsed ? 'w-20' : 'w-64'}`}>
      
//       <div className="p-4 flex items-center justify-between border-b border-gray-200">
//         {!collapsed && <div className="flex items-center space-x-2">
//           <School className="text-primary" size={24} />
//           <span className="font-semibold text-lg">EduCore</span>
//         </div>}
//         {collapsed && <School className="text-primary mx-auto" size={24} />}
//         <button onClick={toggleCollapse} className="text-gray-500 hover:text-gray-700">
//           {collapsed ? <Menu size={20} /> : <X size={20} />}
//         </button>
//       </div>

//       <nav className="p-2 mt-4">
//         <ul className="space-y-1">
//           {navItems.map((item) => (
//             <li key={item.name}>
//               {item.subItems ? (
//                 <div>
//                   <button
//                     onClick={() => toggleDropdown(item.name)}
//                     className={`w-full flex items-center justify-between p-3 rounded-lg hover:bg-primary-light hover:text-primary transition-colors
//                       ${openDropdown === item.name ? 'bg-primary-light text-primary' : 'text-gray-700'}`}
//                   >
//                     <div className="flex items-center space-x-3">
//                       <span className="flex-shrink-0">{item.icon}</span>
//                       {!collapsed && <span>{item.name}</span>}
//                     </div>
//                     {!collapsed && (openDropdown === item.name ? <ChevronDown size={18} /> : <ChevronRight size={18} />)}
//                   </button>
                  
//                   {!collapsed && openDropdown === item.name && (
//                     <ul className="ml-12 mt-1 space-y-1">
//                       {item.subItems.map((subItem) => (
//                         <li key={subItem.name}>
//                           <a href="#" className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-100 text-gray-600 hover:text-gray-900">
//                             <span className="flex-shrink-0">{subItem.icon}</span>
//                             <span>{subItem.name}</span>
//                           </a>
//                         </li>
//                       ))}
//                     </ul>
//                   )}
//                 </div>
//               ) : (
//                 <a
//                   href="#"
//                   className="flex items-center space-x-3 p-3 rounded-lg hover:bg-primary-light hover:text-primary text-gray-700"
//                 >
//                   <span className="flex-shrink-0">{item.icon}</span>
//                   {!collapsed && <span>{item.name}</span>}
//                 </a>
//               )}
//             </li>
//           ))}
//         </ul>
//       </nav>

//       <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200">
//         <button className="flex items-center space-x-3 text-gray-600 hover:text-primary w-full p-2 rounded-lg">
//           <HelpCircle size={20} />
//           {!collapsed && <span>Help</span>}
//         </button>
//       </div>
//     </div>
//   );
// };

// export default Sidebar;


// import { useState } from 'react';
// import { Link } from 'react-router-dom';
// import { 
//   LayoutDashboard, Users, BookOpen, CalendarDays, 
//   PencilLine, Award, FileText, IndianRupee, 
//   Receipt, Bookmark, UserCog, Settings, 
//   School, FileEdit, Gauge, CalendarCheck, 
//   Bell, Mail, Database, HelpCircle, 
//   ChevronDown, ChevronRight, Menu, X, 
//   Search, BellDot, Settings2, LogOut, User
// } from 'lucide-react';

// const Sidebar = ({ collapsed, toggleCollapse }) => {
//   const [openDropdown, setOpenDropdown] = useState(null);

//   const toggleDropdown = (name) => {
//     setOpenDropdown(openDropdown === name ? null : name);
//   };

//   const navItems = [
//     { 
//       name: 'Dashboard', 
//       icon: <LayoutDashboard size={20} />,
//       path: '/dashboard'
//     },
//     { 
//       name: 'Classes & Students', 
//       icon: <Users size={20} />,
//       path: '/classes'
//     },
//     { 
//       name: 'Exams & Marks', 
//       icon: <BookOpen size={20} />,
//       subItems: [
//         { name: 'Exams & Terms', icon: <CalendarDays size={18} />, path: '/exams/exams-list' },
//         { name: 'Marks Entry', icon: <PencilLine size={18} />, path: '/exams/marks-entry' },
//         { name: 'Finalize Marksheets', icon: <Award size={18} />, path: '/exams/marksheets' },
//         { name: 'Character Certificates', icon: <FileText size={18} />, path: '/exams/certificates' },
//       ]
//     },
//     { 
//       name: 'Fees & Finance', 
//       icon: <IndianRupee size={20} />,
//       subItems: [
//         { name: 'Fee Structures', icon: <Receipt size={18} />, path: '/fees/fee-structures' },
//         { name: 'Payment Status', icon: <Bookmark size={18} />, path: '/fees/payment-status' },
//         { name: 'Ledgers & Reports', icon: <UserCog size={18} />, path: '/fees/ledgers' },
//       ]
//     },
//     { 
//       name: 'Staff Management', 
//       icon: <UserCog size={20} />,
//       path: '/staff/staff-list'
//     },
//     { 
//       name: 'Settings', 
//       icon: <Settings size={20} />,
//       subItems: [
//         { name: 'School Info', icon: <School size={18} />, path: '/settings/school-info' },
//         { name: 'Templates', icon: <FileEdit size={18} />, path: '/settings/templates' },
//         { name: 'Grading Schemes', icon: <Gauge size={18} />, path: '/settings/grading' },
//         { name: 'Attendance Rules', icon: <CalendarCheck size={18} />, path: '/settings/attendance' },
//         { name: 'Notifications', icon: <Bell size={18} />, path: '/settings/notifications' },
//         { name: 'Backup & Import/Export', icon: <Database size={18} />, path: '/settings/backup' },
//       ]
//     },
//   ];

//   return (
//     <div className={`bg-white border-r border-gray-200 h-screen fixed transition-all duration-300 z-20 
//       ${collapsed ? 'w-20' : 'w-64'}`}>
      
//       <div className="p-4 flex items-center justify-between border-b border-gray-200">
//         {!collapsed && (
//           <Link to="/dashboard" className="flex items-center space-x-2">
//             <School className="text-primary" size={24} />
//             <span className="font-semibold text-lg">EduCore</span>
//           </Link>
//         )}
//         {collapsed && (
//           <Link to="/dashboard" className="mx-auto">
//             <School className="text-primary" size={24} />
//           </Link>
//         )}
//         <button 
//           onClick={toggleCollapse} 
//           className="text-gray-500 hover:text-gray-700"
//           aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
//         >
//           {collapsed ? <Menu size={20} /> : <X size={20} />}
//         </button>
//       </div>

//       <nav className="p-2 mt-4">
//         <ul className="space-y-1">
//           {navItems.map((item) => (
//             <li key={item.name}>
//               {item.subItems ? (
//                 <div>
//                   <button
//                     onClick={() => toggleDropdown(item.name)}
//                     className={`w-full flex items-center justify-between p-3 rounded-lg hover:bg-primary-light hover:text-primary transition-colors
//                       ${openDropdown === item.name ? 'bg-primary-light text-primary' : 'text-gray-700'}`}
//                   >
//                     <div className="flex items-center space-x-3">
//                       <span className="flex-shrink-0">{item.icon}</span>
//                       {!collapsed && <span>{item.name}</span>}
//                     </div>
//                     {!collapsed && (openDropdown === item.name ? <ChevronDown size={18} /> : <ChevronRight size={18} />)}
//                   </button>
                  
//                   {!collapsed && openDropdown === item.name && (
//                     <ul className="ml-12 mt-1 space-y-1">
//                       {item.subItems.map((subItem) => (
//                         <li key={subItem.name}>
//                           <Link 
//                             to={subItem.path}
//                             className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-100 text-gray-600 hover:text-gray-900"
//                           >
//                             <span className="flex-shrink-0">{subItem.icon}</span>
//                             <span>{subItem.name}</span>
//                           </Link>
//                         </li>
//                       ))}
//                     </ul>
//                   )}
//                 </div>
//               ) : (
//                 <Link
//                   to={item.path}
//                   className="flex items-center space-x-3 p-3 rounded-lg hover:bg-primary-light hover:text-primary text-gray-700"
//                 >
//                   <span className="flex-shrink-0">{item.icon}</span>
//                   {!collapsed && <span>{item.name}</span>}
//                 </Link>
//               )}
//             </li>
//           ))}
//         </ul>
//       </nav>

//       <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200">
//         <Link 
//           to="/help" 
//           className="flex items-center space-x-3 text-gray-600 hover:text-primary w-full p-2 rounded-lg"
//         >
//           <HelpCircle size={20} />
//           {!collapsed && <span>Help</span>}
//         </Link>
//       </div>
//     </div>
//   );
// };

// export default Sidebar;







// import { useState } from 'react';
// import { Link } from 'react-router-dom';
// import { 
//   LayoutDashboard, Users, BookOpen, CalendarDays, 
//   PencilLine, Award, FileText, IndianRupee, 
//   Receipt, Bookmark, UserCog, Settings, 
//   School, FileEdit, Gauge, CalendarCheck, 
//   Bell, Mail, Database, HelpCircle, 
//   ChevronDown, ChevronRight, Menu, X, 
//   ClipboardList, BookmarkCheck, FileSearch,
//   Clock, Shield, Key, LifeBuoy
// } from 'lucide-react';

// const Sidebar = ({ collapsed, toggleCollapse }) => {
//   const [openDropdown, setOpenDropdown] = useState({
//     exams: false,
//     fees: false,
//     settings: false
//   });

//   const toggleDropdown = (menu) => {
//     setOpenDropdown(prev => ({
//       ...prev,
//       [menu]: !prev[menu]
//     }));
//   };

//   const navItems = [
//     { 
//       name: 'Dashboard', 
//       icon: <LayoutDashboard size={20} />,
//       path: '/dashboard'
//     },
//     { 
//       name: 'Classes & Students', 
//       icon: <Users size={20} />,
//       subItems: [
//         { name: 'Class List', icon: <ClipboardList size={18} />, path: '/classes' },
//         { name: 'Student Directory', icon: <Users size={18} />, path: '/students' },
//         { name: 'Attendance', icon: <CalendarCheck size={18} />, path: '/attendance' },
//       ]
//     },
//     { 
//       name: 'Exams & Marks', 
//       icon: <BookOpen size={20} />,
//       menu: 'exams',
//       subItems: [
//         { name: 'Exam Terms', icon: <CalendarDays size={18} />, path: '/exams/terms' },
//         { name: 'Exam Schedule', icon: <Clock size={18} />, path: '/exams/schedule' },
//         { name: 'Marks Entry', icon: <PencilLine size={18} />, path: '/exams/marks-entry' },
//         { name: 'Marksheets', icon: <Award size={18} />, path: '/exams/marksheets' },
//         { name: 'Gradebooks', icon: <BookmarkCheck size={18} />, path: '/exams/gradebooks' },
//         { name: 'Certificates', icon: <FileText size={18} />, path: '/exams/certificates' },
//         { name: 'Result Analysis', icon: <FileSearch size={18} />, path: '/exams/analysis' },
//       ]
//     },
//     { 
//       name: 'Fees & Finance', 
//       icon: <IndianRupee size={20} />,
//       menu: 'fees',
//       subItems: [
//         { name: 'Fee Structures', icon: <Receipt size={18} />, path: '/fees/structures' },
//         { name: 'Fee Categories', icon: <Bookmark size={18} />, path: '/fees/categories' },
//         { name: 'Invoices', icon: <FileText size={18} />, path: '/fees/invoices' },
//         { name: 'Payment Status', icon: <BookmarkCheck size={18} />, path: '/fees/payments' },
//         { name: 'Payment Records', icon: <Database size={18} />, path: '/fees/records' },
//         { name: 'Ledgers', icon: <UserCog size={18} />, path: '/fees/ledgers' },
//         { name: 'Financial Reports', icon: <FileSearch size={18} />, path: '/fees/reports' },
//       ]
//     },
//     { 
//       name: 'Staff Management', 
//       icon: <UserCog size={20} />,
//       subItems: [
//         { name: 'Staff Directory', icon: <Users size={18} />, path: '/staff' },
//         { name: 'Assign Classes', icon: <ClipboardList size={18} />, path: '/staff/assign' },
//         { name: 'Attendance', icon: <CalendarCheck size={18} />, path: '/staff/attendance' },
//       ]
//     },
//     { 
//       name: 'Settings', 
//       icon: <Settings size={20} />,
//       menu: 'settings',
//       subItems: [
//         { name: 'School Information', icon: <School size={18} />, path: '/settings/school' },
//         { name: 'Academic Calendar', icon: <CalendarDays size={18} />, path: '/settings/calendar' },
//         { name: 'Grading Systems', icon: <Gauge size={18} />, path: '/settings/grading' },
//         { name: 'Templates', icon: <FileEdit size={18} />, path: '/settings/templates' },
//         { name: 'Attendance Rules', icon: <CalendarCheck size={18} />, path: '/settings/attendance' },
//         { name: 'Notification Center', icon: <Bell size={18} />, path: '/settings/notifications' },
//         { name: 'User Management', icon: <Shield size={18} />, path: '/settings/users' },
//         { name: 'Roles & Permissions', icon: <Key size={18} />, path: '/settings/roles' },
//         { name: 'Data Backup', icon: <Database size={18} />, path: '/settings/backup' },
//       ]
//     },
//   ];

//   return (
//     <div className={`bg-white border-r border-gray-200 h-screen fixed flex flex-col z-20 
//       ${collapsed ? 'w-20' : 'w-64'}`}>
      
//       <div className="p-4 flex items-center justify-between border-b border-gray-200 flex-shrink-0">
//         {!collapsed && (
//           <Link to="/dashboard" className="flex items-center space-x-2">
//             <School className="text-primary" size={24} />
//             <span className="font-semibold text-lg">EduCore</span>
//           </Link>
//         )}
//         {collapsed && (
//           <Link to="/dashboard" className="mx-auto">
//             <School className="text-primary" size={24} />
//           </Link>
//         )}
//         <button 
//           onClick={toggleCollapse} 
//           className="text-gray-500 hover:text-gray-700"
//           aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
//         >
//           {collapsed ? <Menu size={20} /> : <X size={20} />}
//         </button>
//       </div>

//       <nav className="flex-1 overflow-y-auto py-2">
//         <ul className="space-y-1 px-2">
//           {navItems.map((item) => (
//             <li key={item.name}>
//               {item.subItems ? (
//                 <div>
//                   <button
//                     onClick={() => toggleDropdown(item.menu)}
//                     className={`w-full flex items-center justify-between p-3 rounded-lg hover:bg-primary-light hover:text-primary transition-colors
//                       ${openDropdown[item.menu] ? 'bg-primary-light text-primary' : 'text-gray-700'}`}
//                   >
//                     <div className="flex items-center space-x-3">
//                       <span className="flex-shrink-0">{item.icon}</span>
//                       {!collapsed && <span>{item.name}</span>}
//                     </div>
//                     {!collapsed && (openDropdown[item.menu] ? <ChevronDown size={18} /> : <ChevronRight size={18} />)}
//                   </button>
                  
//                   {(!collapsed && openDropdown[item.menu]) && (
//                     <ul className="ml-10 mt-1 space-y-1 border-l-2 border-gray-100 pl-2">
//                       {item.subItems.map((subItem) => (
//                         <li key={subItem.name}>
//                           <Link 
//                             to={subItem.path}
//                             className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-100 text-gray-600 hover:text-gray-900 text-sm"
//                           >
//                             <span className="flex-shrink-0">{subItem.icon}</span>
//                             <span>{subItem.name}</span>
//                           </Link>
//                         </li>
//                       ))}
//                     </ul>
//                   )}
//                 </div>
//               ) : (
//                 <Link
//                   to={item.path}
//                   className="flex items-center space-x-3 p-3 rounded-lg hover:bg-primary-light hover:text-primary text-gray-700"
//                 >
//                   <span className="flex-shrink-0">{item.icon}</span>
//                   {!collapsed && <span>{item.name}</span>}
//                 </Link>
//               )}
//             </li>
//           ))}
//         </ul>
//       </nav>

//       <div className="border-t border-gray-200 p-4 flex-shrink-0">
//         <Link 
//           to="/help" 
//           className="flex items-center space-x-3 text-gray-600 hover:text-primary w-full p-2 rounded-lg"
//         >
//           <LifeBuoy size={20} />
//           {!collapsed && <span>Help Center</span>}
//         </Link>
//       </div>
//     </div>
//   );
// };

// export default Sidebar;

// src/components/Sidebar.jsx
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  LayoutDashboard, Users, BookOpen, CalendarDays, 
  PencilLine, Award, FileText, IndianRupee, 
  Receipt, Bookmark, UserCog, Settings, 
  School, FileEdit, Gauge, CalendarCheck, 
  Bell, Database, HelpCircle, 
  ChevronDown, ChevronRight, Menu, X, 
  ClipboardList, BookmarkCheck, FileSearch,
  Clock, Shield, Key, LifeBuoy
} from 'lucide-react';

const Sidebar = ({ collapsed, toggleCollapse }) => {
  const { currentUser } = useAuth();
  const [openDropdown, setOpenDropdown] = useState({
    exams: false,
    fees: false,
    settings: false
  });

  const toggleDropdown = (menu) => {
    setOpenDropdown(prev => ({
      ...prev,
      [menu]: !prev[menu]
    }));
  };

  // Filter menu items based on user role
  const filteredNavItems = [
    { 
      name: 'Dashboard', 
      icon: <LayoutDashboard size={20} />,
      path: '/dashboard',
      roles: ['admin', 'accountant', 'teacher']
    },
    { 
      name: 'Classes & Students', 
      icon: <Users size={20} />,
      roles: ['admin', 'teacher'],
      subItems: [
        { name: 'Class List', icon: <ClipboardList size={18} />, path: '/classes', roles: ['admin', 'teacher'] },
        { name: 'Student Directory', icon: <Users size={18} />, path: '/students', roles: ['admin', 'teacher'] },
        { name: 'Attendance', icon: <CalendarCheck size={18} />, path: '/attendance', roles: ['admin', 'teacher'] },
      ]
    },
    { 
      name: 'Exams & Marks', 
      icon: <BookOpen size={20} />,
      menu: 'exams',
      roles: ['admin', 'accountant', 'teacher'],
      subItems: [
        { name: 'Exam Terms', icon: <CalendarDays size={18} />, path: '/exams/terms', roles: ['admin'] },
        { name: 'Exam Schedule', icon: <Clock size={18} />, path: '/exams/schedule', roles: ['admin', 'teacher'] },
        { name: 'Marks Entry', icon: <PencilLine size={18} />, path: '/exams/marks-entry', roles: ['admin', 'teacher'] },
        { name: 'Marksheets', icon: <Award size={18} />, path: '/exams/marksheets', roles: ['admin', 'accountant'] },
        { name: 'Gradebooks', icon: <BookmarkCheck size={18} />, path: '/exams/gradebooks', roles: ['admin', 'accountant'] },
        { name: 'Certificates', icon: <FileText size={18} />, path: '/exams/certificates', roles: ['admin', 'accountant'] },
        { name: 'Result Analysis', icon: <FileSearch size={18} />, path: '/exams/analysis', roles: ['admin', 'accountant'] },
      ]
    },
    { 
      name: 'Fees & Finance', 
      icon: <IndianRupee size={20} />,
      menu: 'fees',
      roles: ['admin', 'accountant'],
      subItems: [
        { name: 'Fee Structures', icon: <Receipt size={18} />, path: '/fees/structures', roles: ['admin'] },
        { name: 'Fee Categories', icon: <Bookmark size={18} />, path: '/fees/categories', roles: ['admin'] },
        { name: 'Invoices', icon: <FileText size={18} />, path: '/fees/invoices', roles: ['admin', 'accountant'] },
        { name: 'Payment Status', icon: <BookmarkCheck size={18} />, path: '/fees/payments', roles: ['admin', 'accountant'] },
        { name: 'Ledgers', icon: <UserCog size={18} />, path: '/fees/ledgers', roles: ['admin', 'accountant'] },
        { name: 'Financial Reports', icon: <FileSearch size={18} />, path: '/fees/reports', roles: ['admin', 'accountant'] },
      ]
    },
    { 
      name: 'Staff Management', 
      icon: <UserCog size={20} />,
      roles: ['admin'],
      subItems: [
        { name: 'Staff Directory', icon: <Users size={18} />, path: '/staff', roles: ['admin'] },
        { name: 'Assign Classes', icon: <ClipboardList size={18} />, path: '/staff/assign', roles: ['admin'] },
        { name: 'Attendance', icon: <CalendarCheck size={18} />, path: '/staff/attendance', roles: ['admin'] },
      ]
    },
    { 
      name: 'Settings', 
      icon: <Settings size={20} />,
      menu: 'settings',
      roles: ['admin', 'accountant'],
      subItems: [
        { name: 'School Information', icon: <School size={18} />, path: '/settings/school', roles: ['admin'] },
        { name: 'Academic Calendar', icon: <CalendarDays size={18} />, path: '/settings/calendar', roles: ['admin'] },
        { name: 'Grading Systems', icon: <Gauge size={18} />, path: '/settings/grading', roles: ['admin', 'accountant'] },
        { name: 'Templates', icon: <FileEdit size={18} />, path: '/settings/templates', roles: ['admin', 'accountant'] },
        { name: 'Attendance Rules', icon: <CalendarCheck size={18} />, path: '/settings/attendance', roles: ['admin'] },
        { name: 'Notification Center', icon: <Bell size={18} />, path: '/settings/notifications', roles: ['admin', 'accountant'] },
        { name: 'User Management', icon: <Shield size={18} />, path: '/settings/users', roles: ['admin'] },
        { name: 'Roles & Permissions', icon: <Key size={18} />, path: '/settings/roles', roles: ['admin'] },
        { name: 'Data Backup', icon: <Database size={18} />, path: '/settings/backup', roles: ['admin'] },
      ]
    },
  ].filter(item => {
    if (!currentUser) return false;
    return item.roles.includes(currentUser.role);
  }).map(item => {
    if (item.subItems) {
      return {
        ...item,
        subItems: item.subItems.filter(subItem => subItem.roles.includes(currentUser?.role))
      };
    }
    return item;
  });

  return (
    <div className={`bg-white border-r border-gray-200 h-screen fixed flex flex-col z-20 
      ${collapsed ? 'w-20' : 'w-64'}`}>
      
      <div className="p-4 flex items-center justify-between border-b border-gray-200 flex-shrink-0">
        {!collapsed && (
          <Link to="/dashboard" className="flex items-center space-x-2">
            <School className="text-primary" size={24} />
            <span className="font-semibold text-lg">EduCore</span>
          </Link>
        )}
        {collapsed && (
          <Link to="/dashboard" className="mx-auto">
            <School className="text-primary" size={24} />
          </Link>
        )}
        <button 
          onClick={toggleCollapse} 
          className="text-gray-500 hover:text-gray-700"
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <Menu size={20} /> : <X size={20} />}
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto py-2">
        <ul className="space-y-1 px-2">
          {filteredNavItems.map((item) => (
            <li key={item.name}>
              {item.subItems ? (
                <div>
                  <button
                    onClick={() => toggleDropdown(item.menu)}
                    className={`w-full flex items-center justify-between p-3 rounded-lg hover:bg-primary-light hover:text-primary transition-colors
                      ${openDropdown[item.menu] ? 'bg-primary-light text-primary' : 'text-gray-700'}`}
                  >
                    <div className="flex items-center space-x-3">
                      <span className="flex-shrink-0">{item.icon}</span>
                      {!collapsed && <span>{item.name}</span>}
                    </div>
                    {!collapsed && (openDropdown[item.menu] ? <ChevronDown size={18} /> : <ChevronRight size={18} />)}
                  </button>
                  
                  {(!collapsed && openDropdown[item.menu]) && (
                    <ul className="ml-10 mt-1 space-y-1 border-l-2 border-gray-100 pl-2">
                      {item.subItems.map((subItem) => (
                        <li key={subItem.name}>
                          <Link 
                            to={subItem.path}
                            className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-100 text-gray-600 hover:text-gray-900 text-sm"
                          >
                            <span className="flex-shrink-0">{subItem.icon}</span>
                            <span>{subItem.name}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ) : (
                <Link
                  to={item.path}
                  className="flex items-center space-x-3 p-3 rounded-lg hover:bg-primary-light hover:text-primary text-gray-700"
                >
                  <span className="flex-shrink-0">{item.icon}</span>
                  {!collapsed && <span>{item.name}</span>}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </nav>

      <div className="border-t border-gray-200 p-4 flex-shrink-0">
        <Link 
          to="/help" 
          className="flex items-center space-x-3 text-gray-600 hover:text-primary w-full p-2 rounded-lg"
        >
          <LifeBuoy size={20} />
          {!collapsed && <span>Help Center</span>}
        </Link>
      </div>
    </div>
  );
};

export default Sidebar;