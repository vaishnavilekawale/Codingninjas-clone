import { Link } from "react-router-dom";
import HomeImg from "../assets/home.png";
import { FaStar, FaGraduationCap, FaCertificate, FaBriefcase } from 'react-icons/fa';

// Import the images for the "Why Choose Us" section
import FeatureImg1 from "../assets/choose1.avif";
import FeatureImg2 from "../assets/choose2.jpg";
import FeatureImg3 from "../assets/choose3.jpg";

const Home = () => {
  const features = [
    {
      title: "Industry-Relevant Curriculum",
      description: "Our carefully crafted curriculum is designed to match the latest industry standards. It covers essential technologies and tools to ensure you gain the practical knowledge required for real-world projects.",
      image: FeatureImg1,
    },
    {
      title: "Hands-on Project Experience",
      description: "Each training program includes project-based learning, allowing you to work on real-world applications. This hands-on experience ensures you can apply theoretical concepts and enhance your practical skills.",
      image: FeatureImg2,
    },
    {
      title: "Expert Mentorship",
      description: "Get personalized guidance from mentors who are seasoned professionals. They will help you navigate challenges, provide feedback, and prepare you for your career in tech.",
      image: FeatureImg3,
    },
  ];

  const services = [
    {
      title: "Bootcamp Training",
      description: "Intensive short-term bootcamps focused on full-stack development, data science, and more.",
      icon: <FaGraduationCap className="text-orange-600 text-5xl mb-4" />,
    },
    {
      title: "IIT Certification",
      description: "Courses with certification opportunities co-created with IIT professors and researchers.",
      icon: <FaCertificate className="text-orange-600 text-5xl mb-4" />,
    },
    {
      title: "Internship Programs",
      description: "Real-world internship opportunities to help you apply your knowledge in professional environments.",
      icon: <FaBriefcase className="text-orange-600 text-5xl mb-4" />,
    },
  ];

  const testimonials = [
    {
      quote: "The courses are incredibly comprehensive and the support team is fantastic!",
      author: "Jane Doe",
      role: "Software Engineer",
      image: "https://randomuser.me/api/portraits/women/1.jpg"
    },
    {
      quote: "I landed my dream job after completing the full-stack web development course.",
      author: "John Smith",
      role: "Full-Stack Developer",
      image: "https://randomuser.me/api/portraits/men/1.jpg"
    },
    {
      quote: "The best learning platform I've ever used. Highly recommended!",
      author: "Alice Brown",
      role: "Data Scientist",
      image: "https://randomuser.me/api/portraits/women/2.jpg"
    },
    {
      quote: "Amazing content and seamless navigation. Perfect for busy professionals like me.",
      author: "Sofia Martinez",
      role: "Product Manager",
      image: "https://randomuser.me/api/portraits/women/22.jpg"
    }
  ];

  return (
    <div className="bg-gray-100">
      {/* Hero Section */}
      <div className="bg-white py-20 px-6 shadow-md">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="md:w-1/2 text-center md:text-left">
            <h1 className="text-5xl md:text-6xl font-extrabold text-gray-800 mb-6 leading-tight">
              <span className="text-orange-600">Start Your Journey</span> to Become a Skilled Developer
            </h1>
            <p className="text-gray-600 text-lg md:text-xl mb-8">
              Explore top-notch courses, read insightful blogs, and get interview ready with our comprehensive platform.
            </p>
            <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4">
              <Link to="/courses">
                <button className="bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105">
                  Explore Courses
                </button>
              </Link>
              <Link to="/blogs">
                <button className="bg-white hover:bg-gray-200 text-orange-600 font-semibold py-3 px-8 rounded-full border-2 border-orange-600 transition-all duration-300 transform hover:scale-105">
                  Read Blogs
                </button>
              </Link>
            </div>
          </div>
          <div className="md:w-1/2">
            <img 
              src={HomeImg} 
              alt="Home" 
              className="w-full h-auto rounded-2xl shadow-2xl" 
            />
          </div>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-4">
            Why <span className="text-orange-600">Choose Us?</span>
          </h2>
          <p className="text-gray-600 text-lg mb-12 max-w-2xl mx-auto">
            We provide a unique learning experience with a focus on practical skills and career growth.
          </p>
          {features.map((feature, index) => (
            <div 
              key={index} 
              className={`flex flex-col lg:flex-row items-center justify-between gap-10 mb-20 p-8 bg-white rounded-3xl shadow-lg transition-transform transform hover:-translate-y-2 ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
            >
              <div className="lg:w-1/2 text-center lg:text-left">
                <h3 className="text-3xl font-bold text-gray-800 mb-4">{feature.title}</h3>
                <p className="text-gray-600 text-lg">{feature.description}</p>
              </div>
              <div className="lg:w-1/2 flex justify-center">
                <img 
                  src={feature.image} 
                  alt={feature.title} 
                  className="w-full max-w-lg h-auto rounded-2xl shadow-xl" 
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Our Services */}
      <div className="bg-white py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-4">
            Our <span className="text-orange-600">Services</span>
          </h2>
          <p className="text-gray-600 text-lg mb-12 max-w-2xl mx-auto">
            We offer diverse learning and career-building opportunities designed for every tech enthusiast.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-gray-100 p-8 rounded-2xl shadow-lg transform hover:scale-105 transition-all duration-300"
              >
                <div className="flex justify-center mb-4">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">{service.title}</h3>
                <p className="text-gray-600 text-base">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-4">
            What Our <span className="text-orange-600">Learners Say</span>
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index} 
                className="bg-white p-8 rounded-2xl shadow-xl transform hover:scale-105 transition-all duration-300 text-center"
              >
                <img 
                  src={testimonial.image} 
                  alt={testimonial.author} 
                  className="w-20 h-20 rounded-full mx-auto mb-4 border-4 border-orange-500" 
                />
                <div className="flex items-center justify-center mb-2">
                  {Array(5).fill().map((_, i) => (
                    <FaStar key={i} className="text-yellow-500 mr-1 text-2xl" />
                  ))}
                </div>
                <p className="text-gray-700 italic text-lg mb-4">"{testimonial.quote}"</p>
                <div>
                  <p className="font-bold text-xl text-gray-800">{testimonial.author}</p>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;