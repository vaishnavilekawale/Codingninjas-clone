import { Facebook, Instagram, Twitter, Linkedin, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-center">
        {/* Company Info */}
        <div className="mx-auto">
          <h3 className="text-3xl font-extrabold text-orange-500 mb-4">CodingNinjas</h3>
          <p className="text-sm leading-relaxed max-w-xs mx-auto">
            Providing high-quality coding education to empower the next generation of developers.
          </p>
          <div className="mt-4 text-sm space-y-2">
            <p>📞 <a href="tel:+919876543210" className="hover:text-orange-400 transition">+91 1234567890</a></p>
            <p>📧 <a href="mailto:support@codingninjas.com" className="hover:text-orange-400 transition">support@codingninjas.com</a></p>
          </div>
        </div>

        {/* Quick Links */}
        <div className="mx-auto">
          <h4 className="text-lg font-bold text-white mb-4">Quick Links</h4>
          <ul className="space-y-3 text-base">
            <li><Link to="/" className="hover:text-orange-400 transition-colors duration-300">Home</Link></li>
            <li><Link to="/courses" className="hover:text-orange-400 transition-colors duration-300">Courses</Link></li>
            <li><Link to="/about" className="hover:text-orange-400 transition-colors duration-300">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-orange-400 transition-colors duration-300">Contact</Link></li>
          </ul>
        </div>

        {/* Resources */}
        <div className="mx-auto">
          <h4 className="text-lg font-bold text-white mb-4">Resources</h4>
          <ul className="space-y-3 text-base">
            <li><Link to="/blogs" className="hover:text-orange-400 transition-colors duration-300">Blog</Link></li>
            <li><a href="#" className="hover:text-orange-400 transition-colors duration-300">FAQ</a></li>
            <li><a href="#" className="hover:text-orange-400 transition-colors duration-300">Support</a></li>
            <li><a href="#" className="hover:text-orange-400 transition-colors duration-300">Privacy Policy</a></li>
          </ul>
        </div>

        {/* Follow Us */}
        <div className="mx-auto">
          <h4 className="text-lg font-bold text-white mb-4">Follow Us</h4>
          <div className="flex justify-center space-x-5">
            <a href="#" aria-label="Facebook" className="hover:text-orange-400 transition-colors duration-300">
              <Facebook size={24} />
            </a>
            <a href="#" aria-label="Instagram" className="hover:text-orange-400 transition-colors duration-300">
              <Instagram size={24} />
            </a>
            <a href="#" aria-label="Twitter" className="hover:text-orange-400 transition-colors duration-300">
              <Twitter size={24} />
            </a>
            <a href="#" aria-label="Linkedin" className="hover:text-orange-400 transition-colors duration-300">
              <Linkedin size={24} />
            </a>
            <a href="#" aria-label="Youtube" className="hover:text-orange-400 transition-colors duration-300">
              <Youtube size={24} />
            </a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="mt-12 text-center text-sm text-gray-500 border-t border-gray-700 pt-8">
        <p>&copy; {new Date().getFullYear()} CodingNinjas. All rights reserved.</p>
        <p className="mt-2">Made with ❤️ by Vaishnavi Lekawale</p>
      </div>
    </footer>
  );
}

export default Footer;
