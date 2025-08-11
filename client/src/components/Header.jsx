// import { useState, useEffect } from 'react';
// import { Search, BellDot, Settings2, LogOut, User, ChevronDown, Check, Loader2, Menu, School } from 'lucide-react';

// const Header = ({ toggleSidebar }) => {
//   const [saveStatus, setSaveStatus] = useState('saved');
//   const [userDropdown, setUserDropdown] = useState(false);

//   // Simulate auto-save
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setSaveStatus('saving');
//       setTimeout(() => setSaveStatus('saved'), 1000);
//     }, 30000);
//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <header className="bg-white shadow-sm sticky top-0 z-10">
//       <div className="flex items-center justify-between px-4 py-3">
//         <div className="flex items-center space-x-4">
//           <button onClick={toggleSidebar} className="md:hidden text-gray-600">
//             <Menu size={24} />
//           </button>
//           <div className="hidden md:flex items-center space-x-2">
//             <School className="text-primary" size={24} />
//             <span className="font-semibold">EduCore</span>
//           </div>
//         </div>

//         <div className="flex-1 max-w-md mx-4 hidden md:block">
//           <div className="relative">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
//             <input
//               type="text"
//               placeholder="Search students, exams..."
//               className="w-full pl-10 pr-4 py-2 bg-gray-100 rounded-full focus:outline-none focus:ring-2 focus:ring-primary-light"
//             />
//           </div>
//         </div>

//         <div className="flex items-center space-x-4">
//           <div className="hidden md:flex items-center space-x-2 bg-gray-100 px-3 py-1 rounded-full">
//             <span className="text-sm text-gray-700">2025 - First Term</span>
//             <ChevronDown size={16} className="text-gray-500" />
//           </div>

//           <div className="flex items-center space-x-1 text-sm text-gray-500">
//             {saveStatus === 'saved' ? (
//               <>
//                 <Check size={16} className="text-green-500" />
//                 <span className="hidden sm:inline">Saved</span>
//               </>
//             ) : (
//               <>
//                 <Loader2 size={16} className="animate-spin text-yellow-500" />
//                 <span className="hidden sm:inline">Saving...</span>
//               </>
//             )}
//           </div>

//           <button className="p-2 text-gray-600 hover:text-primary relative">
//             <BellDot size={20} />
//             <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">3</span>
//           </button>

//           <div className="relative">
//             <button 
//               onClick={() => setUserDropdown(!userDropdown)}
//               className="flex items-center space-x-2 p-1 rounded-full hover:bg-gray-100"
//             >
//               <div className="w-8 h-8 rounded-full bg-primary-light flex items-center justify-center text-primary">
//                 <User size={18} />
//               </div>
//               <span className="hidden md:inline text-sm font-medium">MR. Senjang</span>
//               <ChevronDown size={16} className="hidden md:inline text-gray-500" />
//             </button>

//             {userDropdown && (
//               <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-20">
//                 <a href="#" className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
//                   <User size={16} className="mr-2" /> Profile
//                 </a>
//                 <a href="#" className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
//                   <Settings2 size={16} className="mr-2" /> Switch Role
//                 </a>
//                 <a href="#" className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
//                   <LogOut size={16} className="mr-2" /> Logout
//                 </a>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </header>
//   );
// };

// export default Header;


// src/components/Header.jsx
import { useState, useEffect } from 'react';
import { Search, BellDot, Settings2, LogOut, User, ChevronDown, Check, Loader2, Menu, School } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Header = ({ toggleSidebar }) => {
  const { currentUser, logout, switchRole } = useAuth();
  const [saveStatus, setSaveStatus] = useState('saved');
  const [userDropdown, setUserDropdown] = useState(false);

  // Simulate auto-save
  useEffect(() => {
    const interval = setInterval(() => {
      setSaveStatus('saving');
      setTimeout(() => setSaveStatus('saved'), 1000);
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  const handleRoleSwitch = (role) => {
    switchRole(role);
    setUserDropdown(false);
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-10">
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center space-x-4">
          <button onClick={toggleSidebar} className="md:hidden text-gray-600">
            <Menu size={24} />
          </button>
          <div className="hidden md:flex items-center space-x-2">
            <School className="text-primary" size={24} />
            <span className="font-semibold">EduCore</span>
          </div>
        </div>

        <div className="flex-1 max-w-md mx-4 hidden md:block">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search students, exams..."
              className="w-full pl-10 pr-4 py-2 bg-gray-100 rounded-full focus:outline-none focus:ring-2 focus:ring-primary-light"
            />
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <div className="hidden md:flex items-center space-x-2 bg-gray-100 px-3 py-1 rounded-full">
            <span className="text-sm text-gray-700">2025 - First Term</span>
            <ChevronDown size={16} className="text-gray-500" />
          </div>

          <div className="flex items-center space-x-1 text-sm text-gray-500">
            {saveStatus === 'saved' ? (
              <>
                <Check size={16} className="text-green-500" />
                <span className="hidden sm:inline">Saved</span>
              </>
            ) : (
              <>
                <Loader2 size={16} className="animate-spin text-yellow-500" />
                <span className="hidden sm:inline">Saving...</span>
              </>
            )}
          </div>

          <button className="p-2 text-gray-600 hover:text-primary relative">
            <BellDot size={20} />
            <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">3</span>
          </button>

          <div className="relative">
            <button 
              onClick={() => setUserDropdown(!userDropdown)}
              className="flex items-center space-x-2 p-1 rounded-full hover:bg-gray-100"
            >
              <div className="w-8 h-8 rounded-full bg-primary-light flex items-center justify-center text-primary">
                <User size={18} />
              </div>
              <span className="hidden md:inline text-sm font-medium">
                {currentUser?.name || 'User'}
              </span>
              <ChevronDown size={16} className="hidden md:inline text-gray-500" />
            </button>

            {userDropdown && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-20">
                <a href="#" className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                  <User size={16} className="mr-2" /> Profile
                </a>
                {currentUser?.role === 'admin' && (
                  <>
                    <button 
                      onClick={() => handleRoleSwitch('accountant')}
                      className="w-full flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      <Settings2 size={16} className="mr-2" /> Switch to Accountant
                    </button>
                    <button 
                      onClick={() => handleRoleSwitch('teacher')}
                      className="w-full flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      <Settings2 size={16} className="mr-2" /> Switch to Teacher
                    </button>
                  </>
                )}
                <button 
                  onClick={logout}
                  className="w-full flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  <LogOut size={16} className="mr-2" /> Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;