import { FaFacebookF, FaLinkedinIn, FaInstagram, FaXTwitter } from "react-icons/fa6";
import { HiOutlineMail } from "react-icons/hi";

const Footer = () => {
  return (
    <footer className="bg-gray-100 py-6">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between px-8">
          {/* Logo Section */}
          <div className="flex items-center space-x-2">
          <img src="/logo.jpg" alt="Logo" className="h-14" />
          </div>

<div className="flex"> 
          {/* Social Media Icons */}
          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            <a href="https://www.facebook.com/RBKPay/"  target="_blank"
                rel="noopener noreferrer" className="text-gray-600 hover:text-gray-800">
              <FaFacebookF className="w-6 h-6" />
            </a>
            <a href="https://www.linkedin.com/company/rbk-payments-limited/mycompany/verification/"  target="_blank"
                rel="noopener noreferrer" className="text-gray-600 hover:text-gray-800">
              <FaLinkedinIn className="w-6 h-6" />
            </a>
            <a href="https://www.instagram.com/rbk_pay/"  target="_blank"
                rel="noopener noreferrer" className="text-gray-600 hover:text-gray-800">
              
              <FaInstagram className="w-6 h-6" />
            </a>
            <a href="https://x.com/RbkPay"  target="_blank"
                rel="noopener noreferrer" className="text-gray-600 hover:text-gray-800">
              <FaXTwitter className="w-6 h-6" />
            </a>
          </div>

          {/* Contact Info */}
          <a  href="mailto:info@rbkpay.in"  className="flex flex-col items-center space-x-2 mt-4">
            <HiOutlineMail className="text-gray-600 w-6 h-6" />
            <p className="text-gray-600">info@rbkpay.in</p>
          </a> </div>
        </div>

        <hr className="my-4 border-blue-500" />

        {/* Links Section */}
        <div className="flex flex-wrap justify-center space-x-6 text-gray-600 text-sm">
          <a href="/termservices" className="hover:underline">Terms of Service</a>
          <a href="/privacypolicy" className="hover:underline">Privacy Policy</a>
          <a href="/faq" className="hover:underline">FAQs</a>
          <a href="/contact" className="hover:underline">Contact Us</a>
        </div>

        {/* Copyright Section */}
        <div className="text-center text-gray-500 text-sm mt-4">
          © 2025 RBK Payments Ltd. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
