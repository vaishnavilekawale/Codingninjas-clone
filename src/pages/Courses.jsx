import React from 'react';
import { useNavigate } from 'react-router-dom';

// Images
import DataSciencePython from "../assets/datascience.jpg";
import MernStack from "../assets/mernstack.avif";
import AIML from "../assets/aiml.webp";
import WebDevelopment from "../assets/webdevelopment.webp";
import DSA from "../assets/dsa.webp";
import MachineLearning from "../assets/machinelearning.webp";
import AndroidDevelopment from "../assets/androiddevelopment.webp";
import SystemDesign from "../assets/systemdesign.webp";
import CyberSecurity from "../assets/cybersecurity.jpg";
import DevOps from "../assets/devops.webp";
import Cloud from "../assets/cloudcomputing.jpg";
import UIUX from "../assets/uiuxdesign.avif";
import PythonProgramming from "../assets/pythonprogramming.jpg";
import CProgramming from "../assets/cprogramming.webp";
import DatabaseManagement from "../assets/database.webp";

// Reusable Course Card Component with enhanced styling
const CourseCard = ({ course, onBuyNow }) => (
  <div className="bg-white rounded-3xl shadow-xl overflow-hidden transform hover:-translate-y-2 transition-all duration-300 relative">
    <div className="w-full h-48 overflow-hidden">
      <img
        src={course.image}
        alt={course.title}
        className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
      />
    </div>
    <div className="p-6">
      <h3 className="text-2xl font-bold text-gray-800 mb-2">{course.title}</h3>
      <p className="text-gray-600 text-sm mb-4 line-clamp-2">{course.description}</p>
      
      <div className="mt-4 flex items-center justify-between">
        <span className="text-2xl font-bold text-gray-900">{course.price}</span>
        <button
          onClick={() => onBuyNow(course.title)}
          className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-6 rounded-full transition-colors duration-200"
        >
          Buy Now
        </button>
      </div>
    </div>
  </div>
);

const Courses = () => {
  const navigate = useNavigate();

  const courseList = [
    { title: "Data Science with Python", description: "Turn raw data into powerful insights and predictions—from scratch!", image: DataSciencePython, price: "₹4999/-" },
    { title: "Mern Stack Development", description: "Become a full-stack developer and build powerful, modern web applications from scratch!", image: MernStack, price: "₹5999/-" },
    { title: "AI & ML", description: "Explore the world of Artificial Intelligence and Machine Learning—learn to build smart, data-driven applications!", image: AIML, price: "₹6999/-" },
    { title: "Web Development", description: "HTML, CSS, JavaScript, React, Node.js, and full-stack projects.", image: WebDevelopment, price: "₹4500/-" },
    { title: "Data Structures & Algorithms", description: "Master DSA for interviews using C++, Java, or Python.", image: DSA, price: "₹3500/-" },
    { title: "Machine Learning", description: "Start your AI/ML journey with hands-on Python projects and theory.", image: MachineLearning, price: "₹6000/-" },
    { title: "Android Development", description: "Build real-world Android apps using Kotlin and Jetpack Compose.", image: AndroidDevelopment, price: "₹5500/-" },
    { title: "System Design", description: "Learn to design scalable backend systems with real-world examples.", image: SystemDesign, price: "₹7000/-" },
    { title: "Cybersecurity Basics", description: "Understand fundamentals of cyber attacks, encryption, and secure coding.", image: CyberSecurity, price: "₹4000/-" },
    { title: "DevOps & CI/CD", description: "Master Jenkins, Docker, Kubernetes, and continuous integration.", image: DevOps, price: "₹6500/-" },
    { title: "Cloud Computing", description: "Get started with AWS, Azure, GCP and cloud architecture fundamentals.", image: Cloud, price: "₹8000/-" },
    { title: "UI/UX Design", description: "Design user-friendly interfaces using Figma and design systems.", image: UIUX, price: "₹3000/-" },
    { title: "Python Programming", description: "Learn Python from scratch with projects, OOP, and libraries.", image: PythonProgramming, price: "₹2500/-" },
    { title: "C Programming", description: "Solidify your base in programming by mastering the C language.", image: CProgramming, price: "₹2000/-" },
    { title: "Database Management", description: "Learn SQL, normalization, indexing, and relational database design.", image: DatabaseManagement, price: "₹3500/-" },
  ];

  const handleBuyNow = (courseTitle) => {
    navigate(`/payment/${encodeURIComponent(courseTitle)}`);
  };

  return (
    <div className="bg-gray-100 py-20 px-6">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
          <span className="text-orange-600">Popular</span> Courses
        </h2>
        <p className="text-gray-600 text-lg mb-12 max-w-2xl mx-auto">
          Explore our wide range of courses designed by industry experts to help you achieve your career goals.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {courseList.map((course, index) => (
            <CourseCard key={index} course={course} onBuyNow={handleBuyNow} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Courses;
