import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, CheckCircle, XCircle } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const LessonScreen = () => {
  const navigate = useNavigate();
  const [selectedOption, setSelectedOption] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const correctAnswer = 2; // Option C

  const handleSelect = (index) => {
    if (isSubmitted) return;
    setSelectedOption(index);
  };

  const checkAnswer = () => {
    if (selectedOption !== null) {
      setIsSubmitted(true);
    }
  };

  const handleContinue = () => {
    // Usually goes to next lesson, here we go back to course path
    navigate('/course/1');
  };

  const isCorrect = selectedOption === correctAnswer;

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans text-gray-900">
      {/* Top Progress Bar */}
      <div className="h-16 flex items-center px-4 md:px-8 border-b border-gray-100 shrink-0">
        <Link to="/course/1" className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500 hover:text-gray-900">
          <X className="w-6 h-6" />
        </Link>
        <div className="flex-1 mx-8 bg-gray-200 h-3 rounded-full overflow-hidden">
          <div className="bg-green-500 w-1/3 h-full rounded-full transition-all duration-1000"></div>
        </div>
        <div className="font-bold text-gray-500">
          Bài 2 / 10
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto pb-32">
        <div className="max-w-2xl mx-auto px-6 py-12">
          <h2 className="text-3xl font-bold mb-6">Tuần tự hóa lệnh là gì?</h2>
          <p className="text-lg text-gray-700 mb-8 leading-relaxed">
            Trong lập trình và toán học logic, thứ tự của các phép toán rất quan trọng.
            Ví dụ, việc mặc áo trước rồi mặc áo khoác sẽ khác với mặc áo khoác trước rồi mới mặc áo.
          </p>

          <div className="bg-purple-50 p-6 rounded-2xl border border-purple-100 mb-8">
            <p className="font-semibold text-purple-900 mb-4">Bài toán:</p>
            <p className="text-lg text-purple-800">
              Giả sử bạn có biến <code>x = 5</code>. 
              Bạn thực hiện các lệnh sau theo đúng thứ tự:
              <br/><br/>
              1. <code>x = x + 3</code><br/>
              2. <code>x = x * 2</code>
              <br/><br/>
              Giá trị cuối cùng của <code>x</code> là bao nhiêu?
            </p>
          </div>

          <div className="grid gap-4">
            {['11', '13', '16', '10'].map((opt, index) => {
              const isSelected = selectedOption === index;
              let optionClass = "border-2 rounded-2xl p-4 text-lg font-bold cursor-pointer transition-all flex items-center gap-4 ";
              
              if (!isSubmitted) {
                optionClass += isSelected ? "border-purple-500 bg-purple-50 text-purple-700" : "border-gray-200 hover:border-purple-300 hover:bg-gray-50 text-gray-700";
              } else {
                if (index === correctAnswer) {
                  optionClass += "border-green-500 bg-green-50 text-green-700";
                } else if (isSelected) {
                  optionClass += "border-red-500 bg-red-50 text-red-700";
                } else {
                  optionClass += "border-gray-200 text-gray-400 opacity-50";
                }
              }

              return (
                <motion.div 
                  key={index}
                  whileHover={!isSubmitted ? { scale: 1.01 } : {}}
                  whileTap={!isSubmitted ? { scale: 0.99 } : {}}
                  className={optionClass}
                  onClick={() => handleSelect(index)}
                >
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0
                    ${isSelected && !isSubmitted ? 'border-purple-500' : 'border-gray-300'}
                    ${isSubmitted && index === correctAnswer ? 'border-green-500 bg-green-500' : ''}
                    ${isSubmitted && isSelected && index !== correctAnswer ? 'border-red-500 bg-red-500' : ''}
                  `}>
                    {isSelected && !isSubmitted && <div className="w-3 h-3 bg-purple-500 rounded-full" />}
                    {isSubmitted && index === correctAnswer && <CheckCircle className="w-4 h-4 text-white" />}
                    {isSubmitted && isSelected && index !== correctAnswer && <XCircle className="w-4 h-4 text-white" />}
                  </div>
                  {opt}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className={`fixed bottom-0 left-0 w-full border-t border-gray-200 p-4 md:p-6 transition-colors duration-300 z-50
        ${!isSubmitted ? 'bg-white' : isCorrect ? 'bg-green-100 border-green-200' : 'bg-red-100 border-red-200'}
      `}>
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div>
             {isSubmitted && isCorrect && <h3 className="text-2xl font-bold text-green-700 flex items-center gap-2"><CheckCircle className="w-8 h-8"/> Chính xác!</h3>}
             {isSubmitted && !isCorrect && <h3 className="text-2xl font-bold text-red-700 flex items-center gap-2"><XCircle className="w-8 h-8"/> Sai rồi!</h3>}
          </div>
          
          {!isSubmitted ? (
            <button 
              onClick={checkAnswer}
              disabled={selectedOption === null}
              className={`px-12 py-4 rounded-2xl font-bold text-lg transition-all
                ${selectedOption !== null 
                  ? 'bg-purple-600 hover:bg-purple-700 text-white shadow-md hover:shadow-lg' 
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'}
              `}
            >
              Kiểm tra
            </button>
          ) : (
            <button 
              onClick={handleContinue}
              className={`px-12 py-4 rounded-2xl font-bold text-lg text-white shadow-md hover:shadow-lg transition-all
                ${isCorrect ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700'}
              `}
            >
              Tiếp tục
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default LessonScreen;
