import React from 'react';
import { motion } from 'framer-motion';
import { Target, Flame, Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  return (
    <main className="max-w-6xl mx-auto px-8 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Chào buổi sáng, Học giả! 👋</h1>
        <p className="text-gray-500 text-lg">Tiếp tục hành trình chinh phục toán học của bạn hôm nay nhé.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <motion.div whileHover={{ y: -5 }} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-orange-100 flex items-center justify-center text-orange-500">
            <Flame className="w-8 h-8" />
          </div>
          <div>
            <div className="text-3xl font-bold text-gray-900">14</div>
            <div className="text-gray-500 font-medium">Chuỗi ngày học</div>
          </div>
        </motion.div>

        <motion.div whileHover={{ y: -5 }} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-500">
            <Target className="w-8 h-8" />
          </div>
          <div>
            <div className="text-3xl font-bold text-gray-900">120</div>
            <div className="text-gray-500 font-medium">Bài đã giải</div>
          </div>
        </motion.div>

        <motion.div whileHover={{ y: -5 }} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-yellow-100 flex items-center justify-center text-yellow-600">
            <Trophy className="w-8 h-8" />
          </div>
          <div>
            <div className="text-3xl font-bold text-gray-900">Top 5%</div>
            <div className="text-gray-500 font-medium">Hạng tuần này</div>
          </div>
        </motion.div>
      </div>

      <h2 className="text-2xl font-bold text-gray-900 mb-6">Đang học dở dang</h2>
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-center justify-between group cursor-pointer hover:border-purple-300 transition-colors">
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 rounded-xl bg-purple-100 flex items-center justify-center">
            <span className="text-2xl font-bold text-purple-600">x=y²</span>
          </div>
          <div>
            <div className="text-sm font-bold text-purple-600 tracking-wider uppercase mb-1">Toán Tư Duy & Lập Trình</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Tuần tự hóa lệnh</h3>
            <div className="w-64 h-2 bg-gray-100 rounded-full overflow-hidden">
              <div className="w-1/4 h-full bg-purple-500 rounded-full"></div>
            </div>
          </div>
        </div>
        <Link to="/course/1" className="bg-gray-100 hover:bg-purple-600 hover:text-white text-gray-900 font-bold py-3 px-6 rounded-xl transition-colors">
          Tiếp tục
        </Link>
      </div>
    </main>
  );
};

export default Dashboard;
