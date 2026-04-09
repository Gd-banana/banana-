import { useParams, Link } from 'react-router-dom';

interface Course {
  id: number;
  title: string;
  description: string;
  icon: string;
  details: string;
  topics: string[];
  resources: string[];
}

const courses: Course[] = [
  {
    id: 1,
    title: 'Python基础',
    description: 'Python编程语言的基础知识和应用',
    icon: '🐍',
    details: '本课程主要介绍Python编程语言的基础知识，包括变量、数据类型、控制结构、函数、模块等内容。通过本课程的学习，学生将掌握Python编程的基本技能，为后续的数据分析和应用开发打下基础。',
    topics: ['Python环境搭建', '基本语法', '数据类型', '控制结构', '函数', '模块与包', '文件操作'],
    resources: ['Python官方文档', '《Python编程：从入门到实践》', '在线编程平台']
  },
  {
    id: 2,
    title: '数据分析技术',
    description: '使用数据分析工具和技术进行数据处理和分析',
    icon: '📊',
    details: '本课程介绍数据分析的基本概念、方法和工具，包括数据清洗、数据可视化、统计分析等内容。学生将学习使用Python库如NumPy、Pandas、Matplotlib等进行数据分析，培养数据思维和分析能力。',
    topics: ['数据分析概述', '数据清洗', '数据可视化', '统计分析', '机器学习基础', '案例分析'],
    resources: ['Pandas官方文档', '《Python数据分析》', 'Kaggle数据集']
  },
  {
    id: 3,
    title: '数据采集与处理',
    description: '从各种来源采集数据并进行预处理',
    icon: '🔍',
    details: '本课程介绍数据采集的方法和技术，包括网络爬虫、API调用、数据存储等内容。学生将学习如何从各种来源获取数据，并进行清洗、转换和存储，为后续的数据分析做准备。',
    topics: ['数据采集概述', '网络爬虫', 'API调用', '数据清洗', '数据转换', '数据存储'],
    resources: ['Scrapy文档', 'Requests库文档', '《网络爬虫实战》']
  },
  {
    id: 4,
    title: '供应链数据分析',
    description: '分析供应链数据，优化供应链管理',
    icon: '📦',
    details: '本课程介绍供应链管理的基本概念和数据分析方法，包括需求预测、库存管理、物流优化等内容。学生将学习如何使用数据分析技术优化供应链流程，提高供应链效率。',
    topics: ['供应链管理概述', '需求预测', '库存管理', '物流优化', '供应商管理', '供应链风险分析'],
    resources: ['《供应链管理》', 'Excel高级应用', '供应链分析工具']
  },
  {
    id: 5,
    title: '数据库原理与应用',
    description: '数据库的基本原理和实际应用',
    icon: '💾',
    details: '本课程介绍数据库的基本原理和设计方法，包括关系型数据库、SQL语言、数据库设计等内容。学生将学习如何设计和管理数据库，以及如何使用SQL进行数据查询和操作。',
    topics: ['数据库概述', '关系型数据库', 'SQL语言', '数据库设计', '数据库管理', 'NoSQL数据库'],
    resources: ['MySQL官方文档', '《数据库系统概论》', 'SQL练习平台']
  }
];

export default function CourseDetail() {
  const { id } = useParams<{ id: string }>();
  const courseId = parseInt(id || '1');
  const course = courses.find(c => c.id === courseId) || courses[0];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link to="/" className="text-xl font-semibold text-blue-600">许宜汉的个人页面</Link>
            </div>
            <div className="flex items-center space-x-4">
              <Link to="/" className="px-3 py-2 rounded-md text-sm font-medium text-gray-600 hover:text-blue-600">
                首页
              </Link>
              <Link to="/" className="px-3 py-2 rounded-md text-sm font-medium text-gray-600 hover:text-blue-600">
                课程
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-6">
          <Link to="/" className="text-blue-600 font-medium hover:underline">← 返回首页</Link>
        </div>

        {/* Course Detail */}
        <div className="bg-white rounded-lg shadow-sm p-8">
          <div className="flex flex-col md:flex-row items-start md:items-center mb-8">
            <div className="text-6xl mr-6 mb-4 md:mb-0">{course.icon}</div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{course.title}</h1>
              <p className="text-gray-600">{course.description}</p>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">课程详情</h2>
            <p className="text-gray-700 leading-relaxed">{course.details}</p>
          </div>

          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">课程主题</h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {course.topics.map((topic, index) => (
                <li key={index} className="flex items-center">
                  <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mr-3">{index + 1}</span>
                  <span className="text-gray-700">{topic}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">参考资源</h2>
            <ul className="space-y-2">
              {course.resources.map((resource, index) => (
                <li key={index} className="flex items-center">
                  <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mr-3">📚</span>
                  <span className="text-gray-700">{resource}</span>
                </li>
              ))}
            </ul>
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