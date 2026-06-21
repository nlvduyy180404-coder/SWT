import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const CourseCard = ({ title, desc, icon, color, id }) => (
  <Link to={`/course/${id}`}>
    <motion.div 
      whileHover={{ y: -8 }}
      className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 cursor-pointer h-full flex flex-col"
    >
      <div className={`w-16 h-16 rounded-2xl mb-6 flex items-center justify-center text-2xl font-bold ${color}`}>
        {icon}
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-500 flex-1">{desc}</p>
    </motion.div>
  </Link>
);

const Courses = () => {
  return (
    <main className="max-w-6xl mx-auto px-8 py-12">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Khám phá các khóa học</h1>
        <p className="text-gray-500 text-lg max-w-2xl mx-auto">Phát triển tư duy logic và kỹ năng giải quyết vấn đề với các lộ trình học được thiết kế chuẩn mực.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <CourseCard 
          id={1}
          title="Toán Tư Duy & Lập Trình" 
          desc="Xây dựng nền tảng vững chắc về tư duy logic và giải quyết vấn đề bằng phương pháp trực quan."
          icon="x=y²"
          color="bg-purple-100 text-purple-600"
        />
        <CourseCard 
          id={2}
          title="Đại số Cơ bản" 
          desc="Hiểu sâu về biến số, phương trình và hàm số. Bước đệm quan trọng cho toán học cao cấp."
          icon="a+b"
          color="bg-blue-100 text-blue-600"
        />
        <CourseCard 
          id={3}
          title="Xác suất & Thống kê" 
          desc="Học cách đưa ra quyết định dựa trên dữ liệu. Hiểu về sự ngẫu nhiên trong thế giới thực."
          icon="P(x)"
          color="bg-emerald-100 text-emerald-600"
        />
        <CourseCard 
          id={4}
          title="Toán Rời rạc" 
          desc="Nền tảng của khoa học máy tính: đồ thị, logic, và lý thuyết tổ hợp."
          icon="∀x"
          color="bg-rose-100 text-rose-600"
        />
        <CourseCard 
          id={5}
          title="Hình học Không gian" 
          desc="Tưởng tượng và làm việc với các không gian 3 chiều."
          icon="△"
          color="bg-orange-100 text-orange-600"
        />
      </div>
    </main>
  );
};

export default Courses;
