import { ArrowRight } from 'lucide-react';
import reactImg from "../assets/react.webp";
import JavaScriptImg from "../assets/javascript.png";
import MongoDBImg from "../assets/mongo.jpg";


const Blogs = () => {
  return (
    <div className="bg-gray-100 py-20 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
          <span className="text-orange-600">Latest</span> Blogs
        </h2>
        <p className="text-gray-600 text-lg mb-10 max-w-2xl mx-auto">
          Stay updated with our latest articles and tutorials in web development, data science, and other tech trends.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          <BlogCard
            title="Mastering React in 2025"
            excerpt="Learn how to build modern and fast React apps using hooks, Vite, and state management best practices."
            date="August 1, 2025"
            image = {reactImg}
          />
          <BlogCard
            title="JavaScript ES2025 Features"
            excerpt="Explore what's new in JavaScript with ES2025 and how it improves developer productivity and performance."
            date="July 28, 2025"
            image = {JavaScriptImg}
          />
          <BlogCard
            title="Getting Started with MongoDB"
            excerpt="A beginner’s guide to using MongoDB with Node.js for building scalable full-stack applications."
            date="July 25, 2025"
            image = {MongoDBImg}
          />
        </div>

        {/* View All Blogs Button */}
        <div className="mt-12">
          <a
            href="#"
            className="inline-flex items-center gap-2 bg-orange-500 text-white font-semibold px-6 py-3 rounded-full hover:bg-orange-600 transition-colors duration-300 transform hover:scale-105"
          >
            View All Blogs
            <ArrowRight size={20} />
          </a>
        </div>
      </div>
    </div>
  );
};

// Reusable Blog Card Component with enhanced styling
const BlogCard = ({ title, excerpt, date, image }) => (
  <div className="bg-white rounded-2xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition-all duration-300 text-left">
    <div className="h-48 overflow-hidden">
      <img src={image} alt={title} className="w-full h-full object-cover" />
    </div>
    <div className="p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-2">{title}</h3>
      <p className="text-sm text-gray-600 mb-4 line-clamp-3">{excerpt}</p>
      <div className="flex justify-between items-center mt-4">
        <p className="text-xs text-gray-500 font-medium">{date}</p>
        <a href="#" className="text-orange-500 text-sm font-semibold hover:underline flex items-center gap-1">
          Read More
          <ArrowRight size={16} />
        </a>
      </div>
    </div>
  </div>
);

export default Blogs;