import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  const [activeTab, setActiveTab] = useState('courses');

  const courses = [
    {
      id: 1,
      title: 'Python基础',
      description: 'Python编程语言的基础知识和应用',
      icon: '🐍'
    },
    {
      id: 2,
      title: '数据分析技术',
      description: '使用数据分析工具和技术进行数据处理和分析',
      icon: '📊'
    },
    {
      id: 3,
      title: '数据采集与处理',
      description: '从各种来源采集数据并进行预处理',
      icon: '🔍'
    },
    {
      id: 4,
      title: '供应链数据分析',
      description: '分析供应链数据，优化供应链管理',
      icon: '📦'
    },
    {
      id: 5,
      title: '数据库原理与应用',
      description: '数据库的基本原理和实际应用',
      icon: '💾'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <span className="text-xl font-semibold text-blue-600">许宜汉的个人页面</span>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setActiveTab('about')}
                className={`px-3 py-2 rounded-md text-sm font-medium ${activeTab === 'about' ? 'text-blue-600 bg-blue-50' : 'text-gray-600 hover:text-blue-600'}`}
              >
                关于我
              </button>
              <button
                onClick={() => setActiveTab('courses')}
                className={`px-3 py-2 rounded-md text-sm font-medium ${activeTab === 'courses' ? 'text-blue-600 bg-blue-50' : 'text-gray-600 hover:text-blue-600'}`}
              >
                课程
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Personal Info */}
        <div className="mb-12 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">许宜汉</h1>
          <p className="text-xl text-gray-600 mb-4">广东科学技术职业学院</p>
          <p className="text-lg text-gray-600 mb-2">商学院 | 商务数据分析与应用专业</p>
          <p className="text-gray-500">大二学生</p>
        </div>

        {/* Course List */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">我的课程</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
              <div key={course.id} className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow duration-300">
                <div className="text-4xl mb-4">{course.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{course.title}</h3>
                <p className="text-gray-600">{course.description}</p>
                <div className="mt-4">
                  <Link to={`/course/${course.id}`} className="text-blue-600 font-medium hover:underline">查看详情 →</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-gray-500 text-sm">© 2026 许宜汉的个人页面</p>
        </div>
      </footer>
    </div>
  );
}