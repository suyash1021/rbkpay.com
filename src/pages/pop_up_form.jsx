import React, { useState } from 'react';

const PopUpForm = ({ onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    accountType: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onClose(true); // Pass true to indicate the form was submitted
  };

  return (
    <div className="fixed inset-0 flex justify-center items-center bg-black bg-opacity-50 z-50">
      <div className="bg-white p-6 rounded shadow-lg max-w-4xl w-full flex relative">
        
        {/* Left side content */}
        <div className="w-1/2 pr-4">
          <h2 className="text-2xl font-bold mb-4">Get Started</h2>
          <ul className="list-disc list-inside space-y-2">
            <li>Get International account with Multi-currency IBAN</li>
            <li>Cross border payments with lowest FX rates</li>
            <li>Trade Finance Services</li>
            <li>Free FIRA</li>
          </ul>
        </div>

        {/* Divider */}
        <div className="border-l border-gray-300 mx-4"></div>

        {/* Right side form */}
        <div className="w-1/2 pl-4 relative">
          {/* Close Button */}
          <div className='mb-14'> 
          <button 
            onClick={() => onClose(false)} 
            className="absolute top-0 right-0 p-2 text-gray-600 font-bold bg-blue-400 hover:bg-white rounded-xl"
          >
            ✖
          </button>
          </div>

          <form className="space-y-4 mt-8" onSubmit={handleSubmit}>
            <input
              className="w-full p-2 border border-gray-300 rounded"
              type="text"
              placeholder="Enter Your Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
            <input
              className="w-full p-2 border border-gray-300 rounded"
              type="email"
              placeholder="Enter Your Email Address"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
            <input
              className="w-full p-2 border border-gray-300 rounded"
              type="tel"
              placeholder="Enter Your Phone Number"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              required
            />
            <select
              className="w-full p-2 border border-gray-300 rounded"
              value={formData.accountType}
              onChange={(e) => setFormData({ ...formData, accountType: e.target.value })}
              required
            >
              <option value="">Please Select Account Type</option>
              <option value="personal">Personal</option>
              <option value="business">Business</option>
            </select>
            <textarea
              className="w-full p-2 border border-gray-300 rounded"
              placeholder="Message"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            />
            <button
              type="submit"
              className="w-full bg-blue-500 hover:bg-white text-white p-2 rounded"
            >
              Submit
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default PopUpForm;
