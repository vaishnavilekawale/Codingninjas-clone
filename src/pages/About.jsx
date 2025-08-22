import { Code2, GraduationCap, Users } from 'lucide-react';

const About = () => {
  return (
    <div className="bg-gray-100 py-20 px-6">
      <div className="max-w-6xl mx-auto">
        
        {/* Main Page Heading Section */}
        <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            <span className="text-orange-600">About</span> Us
          </h2>
          <p className="text-gray-600 text-lg md:text-xl max-w-3xl mx-auto">
            We’re on a mission to provide quality coding education to every student and working professional.
          </p>
        </div>

        {/* Story Section with a Split Layout */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 mb-16">
          <div className="lg:w-1/2 text-center lg:text-left">
            <h3 className="text-3xl font-bold text-gray-800 mb-4">
              Our Story: Empowering the Next Generation of Coders
            </h3>
            <p className="text-gray-500 text-lg leading-relaxed mb-6">
              Our platform is built on the belief that coding skills are the key to unlocking future opportunities.
              With a focus on hands-on practice and community-driven learning, we create an environment where
              innovation and collaboration thrive.
            </p>
          </div>
          <div className="lg:w-1/2 hidden lg:flex items-center justify-center">
            {/* Placeholder for an image or a decorative element */}
            <div className="w-80 h-80 bg-orange-200 rounded-full flex items-center justify-center animate-pulse-slow">
              <Code2 size={120} className="text-orange-600" />
            </div>
          </div>
        </div>

        {/* Feature Cards Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left mt-16">
          <div className="bg-white rounded-2xl shadow-lg p-8 transform hover:scale-105 transition-all duration-300">
            <GraduationCap className="text-orange-500 w-10 h-10 mb-4" />
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Our Mission</h3>
            <p className="text-gray-600 text-base">
              Empower learners with the tools and guidance to master modern programming skills through hands-on practice.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 transform hover:scale-105 transition-all duration-300">
            <Code2 className="text-orange-500 w-10 h-10 mb-4" />
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Our Courses</h3>
            <p className="text-gray-600 text-base">
              From web development to data structures and algorithms, our platform covers real-world coding paths.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 transform hover:scale-105 transition-all duration-300">
            <Users className="text-orange-500 w-10 h-10 mb-4" />
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Our Community</h3>
            <p className="text-gray-600 text-base">
              Join thousands of learners, mentors, and professionals in our growing tech-driven community.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;