import React from 'react';
import { Play, Check, Lock, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';

const CourseCard = () => (
  <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 flex flex-col items-center max-w-[320px] sticky top-8">
    <div className="bg-purple-100 w-32 h-32 rounded-2xl mb-6 flex items-center justify-center relative overflow-hidden">
      {/* Decorative abstract math shapes */}
      <div className="absolute top-2 left-2 w-12 h-6 bg-yellow-400 rounded flex items-center justify-center font-bold text-yellow-800 text-xs">A + B</div>
      <div className="absolute top-10 left-6 w-16 h-8 bg-purple-500 rounded flex items-center justify-center text-white text-sm font-semibold">x = y²</div>
      <div className="absolute bottom-4 right-4 w-10 h-10 bg-indigo-400 rounded-full flex items-center justify-center text-white font-bold">%</div>
    </div>
    <h2 className="text-2xl font-bold text-gray-900 mb-2 text-center">Toán Tư Duy & Lập Trình</h2>
    <p className="text-gray-500 text-center mb-8">
      Xây dựng nền tảng vững chắc về tư duy logic và giải quyết vấn đề bằng phương pháp trực quan.
    </p>
    <div className="flex gap-4 text-sm font-semibold text-gray-700 w-full justify-center">
      <div className="flex items-center gap-1">
        <BookOpen className="w-4 h-4" />
        <span>48 Bài học</span>
      </div>
      <div className="flex items-center gap-1">
        <Check className="w-4 h-4" />
        <span>588 Bài tập</span>
      </div>
    </div>
  </div>
);

const LessonNode = ({ title, status, isLast }) => {
  const isCompleted = status === 'completed';
  const isActive = status === 'active';
  const isLocked = status === 'locked';

  return (
    <div className="flex flex-col items-center relative z-10 w-full">
      <div className="flex items-center w-full justify-center gap-8 group cursor-pointer">
        <div className="w-32 text-right">
           <span className={`font-semibold transition-colors duration-300 ${isActive ? 'text-gray-900' : 'text-gray-400'}`}>
              {title}
           </span>
        </div>
        
        {/* Node Circle */}
        <div className="relative">
          <motion.div 
            whileHover={{ scale: isLocked ? 1 : 1.05 }}
            className={`w-16 h-16 rounded-full flex items-center justify-center border-4 shadow-sm z-20 relative bg-white
              ${isCompleted ? 'border-purple-200' : ''}
              ${isActive ? 'border-purple-500 shadow-purple-200 shadow-lg' : ''}
              ${isLocked ? 'border-gray-200 bg-gray-50' : ''}
            `}
          >
            <div className={`w-12 h-12 rounded-full flex items-center justify-center
               ${isCompleted ? 'bg-purple-100 text-purple-600' : ''}
               ${isActive ? 'bg-gradient-to-tr from-green-400 to-green-500 text-white shadow-md' : ''}
               ${isLocked ? 'bg-gray-100 text-gray-400' : ''}
            `}>
              {isCompleted && <Check className="w-6 h-6" />}
              {isActive && <div className="w-4 h-4 bg-white rounded-sm"></div>}
              {isLocked && <Lock className="w-5 h-5" />}
            </div>
          </motion.div>
          
          {/* Active ring animation */}
          {isActive && (
            <motion.div 
              className="absolute -inset-2 border-2 border-purple-200 rounded-full"
              animate={{ scale: [1, 1.1, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ repeat: Infinity, duration: 2 }}
            />
          )}

          {/* Connection Line */}
          {!isLast && (
             <div className={`absolute top-16 left-1/2 -translate-x-1/2 w-1.5 h-16 z-0
                ${isCompleted ? 'bg-purple-200' : 'bg-gray-200'}
             `} />
          )}
        </div>
        
        <div className="w-32">
          {/* Empty spacer for alignment */}
        </div>
      </div>
    </div>
  );
};

const ActiveLessonCard = ({ title }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 flex flex-col items-center w-[400px] mt-8 relative z-30"
  >
    <h3 className="text-xl font-bold text-gray-900 mb-6 text-center">{title}</h3>
    <button className="w-full bg-purple-500 hover:bg-purple-600 text-white font-bold py-4 rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2">
      <Play className="w-5 h-5 fill-current" />
      Bắt đầu ngay
    </button>
  </motion.div>
);

const MathLearningPath = () => {
  const lessons = [
    { id: 1, title: 'Viết chương trình đầu tiên', status: 'completed' },
    { id: 2, title: 'Tuần tự hóa lệnh', status: 'active' },
    { id: 3, title: 'Lặp lại các mẫu', status: 'locked' },
    { id: 4, title: 'Lặp với điều kiện', status: 'locked' },
  ];

  return (
    <div className="min-h-screen bg-[#FDFDFD] text-gray-800 font-sans">
      {/* Navbar placeholder */}
      <nav className="h-16 border-b border-gray-100 flex items-center px-8 bg-white justify-between sticky top-0 z-50">
        <div className="flex items-center gap-8">
          <div className="text-2xl font-black tracking-tighter text-gray-900">ToánHọc<span className="text-purple-600">.pro</span></div>
          <div className="flex gap-6 font-semibold text-gray-500 text-sm">
            <a href="#" className="hover:text-gray-900 transition-colors">Trang chủ</a>
            <a href="#" className="text-gray-900 border-b-2 border-gray-900 pb-1">Khóa học</a>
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

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-8 py-12 flex gap-16 relative">
        {/* Left Sidebar */}
        <div className="w-[320px] shrink-0">
          <CourseCard />
        </div>

        {/* Right Path Area */}
        <div className="flex-1 pb-32">
          {/* Level Header */}
          <div className="flex justify-center mb-16 relative">
             <div className="absolute top-1/2 left-0 w-full h-px bg-purple-100 -translate-y-1/2 z-0" />
             <div className="bg-white border-2 border-purple-200 rounded-full py-3 px-8 z-10 text-center shadow-sm relative">
                <div className="text-xs font-bold text-purple-600 tracking-widest uppercase mb-1">Cấp độ 1</div>
                <div className="text-lg font-bold text-gray-900">Bước đi đầu tiên</div>
             </div>
          </div>

          {/* Lessons Path */}
          <div className="flex flex-col items-center gap-16">
            {lessons.map((lesson, index) => (
              <React.Fragment key={lesson.id}>
                <LessonNode 
                  title={lesson.title} 
                  status={lesson.status} 
                  isLast={index === lessons.length - 1} 
                />
                {lesson.status === 'active' && (
                  <ActiveLessonCard title={lesson.title} />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default MathLearningPath;
