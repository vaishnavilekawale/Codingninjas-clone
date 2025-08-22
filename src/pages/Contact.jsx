import { Mail, Phone, User, Linkedin, Twitter, Instagram } from 'lucide-react';

const Contact = () => {
  return (
    <div className="p-4 md:p-10 min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-5xl overflow-hidden flex flex-col lg:flex-row">
        
        {/* Left Side: Contact Info & Socials */}
        <div className="lg:w-1/2 bg-orange-500 text-white p-10 flex flex-col justify-center items-center">
          <h2 className="text-4xl font-extrabold mb-4 animate-fade-in">Get in Touch</h2>
          <p className="text-lg text-orange-200 mb-8 text-center animate-fade-in-delay">
            We are here to help and answer any question you might have. We look forward to hearing from you!
          </p>
          <div className="space-y-4 text-left w-full max-w-sm">
            <div className="flex items-center space-x-3">
              <Mail className="w-6 h-6 text-orange-200" />
              <span className="text-lg">support@codingninjas.com</span>
            </div>
            <div className="flex items-center space-x-3">
              <Phone className="w-6 h-6 text-orange-200" />
              <span className="text-lg">+91 12345 67890</span>
            </div>
          </div>
          <div className="mt-10 flex space-x-6">
            <a href="#" className="hover:text-orange-200 transition-colors duration-300">
              <Linkedin className="w-7 h-7" />
            </a>
            <a href="#" className="hover:text-orange-200 transition-colors duration-300">
              <Twitter className="w-7 h-7" />
            </a>
            <a href="#" className="hover:text-orange-200 transition-colors duration-300">
              <Instagram className="w-7 h-7" />
            </a>
          </div>
        </div>

        {/* Right Side: Contact Form */}
        <div className="lg:w-1/2 p-10">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center lg:text-left">Send us a message</h2>
          <form className="space-y-6">
            <div>
              <label className="block mb-2 font-semibold text-gray-700">Your Name</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
            </div>

            <div>
              <label className="block mb-2 font-semibold text-gray-700">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
            </div>

            <div>
              <label className="block mb-2 font-semibold text-gray-700">Phone Number</label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="tel"
                  placeholder="Enter your phone number"
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
            </div>

            <div>
              <label className="block mb-2 font-semibold text-gray-700">Message</label>
              <textarea
                rows="4"
                placeholder="Your message..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              ></textarea>
            </div>

            <div className="text-center">
              <button
                type="submit"
                className="w-full bg-orange-500 text-white font-bold py-3 rounded-full hover:bg-orange-600 transition-colors duration-300 transform hover:scale-105"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;