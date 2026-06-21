import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';

const MainLayout = () => {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-[#FDFDFD] text-gray-800 font-sans">
      <nav className="h-16 border-b border-gray-100 flex items-center px-8 bg-white justify-between sticky top-0 z-50">
        <div className="flex items-center gap-8">
          <Link to="/" className="text-2xl font-black tracking-tighter text-gray-900">
            ToánHọc<span className="text-purple-600">.pro</span>
          </Link>
          <div className="flex gap-6 font-semibold text-gray-500 text-sm">
            <Link 
              to="/" 
              className={`hover:text-gray-900 transition-colors ${location.pathname === '/' ? 'text-gray-900 border-b-2 border-gray-900 pb-1' : ''}`}
            >
              Trang chủ
            </Link>
            <Link 
              to="/courses" 
              className={`hover:text-gray-900 transition-colors ${location.pathname.startsWith('/course') ? 'text-gray-900 border-b-2 border-gray-900 pb-1' : ''}`}
            >
              Khóa học
            </Link>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="px-4 py-2 text-purple-600 font-bold border border-purple-200 rounded-full hover:bg-purple-50 transition-colors text-sm">
            Tặng Premium
          </button>
          <div className="flex items-center gap-1 text-yellow-500 font-bold bg-yellow-50 px-3 py-1.5 rounded-full text-sm">
             <span className="text-yellow-600">⚡</span> 14
          </div>
          <div className="w-8 h-8 rounded-full bg-gray-200"></div>
        </div>
      </nav>

      {/* Main Content Area */}
      <Outlet />
    </div>
  );
};

export default MainLayout;
