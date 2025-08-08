// import React, { useState } from "react";

// const SignUpForm = () => {
//   const [formData, setFormData] = useState({
//     email: "",
//     businessType: "Individual / Freelancer",
//     businessLegalName: "",
//     brandName: "",
//     dba: "",
//   });
//   const [errors, setErrors] = useState({
//     email: false,
//     businessLegalName: false,
//   });

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     // Reset errors
//     setErrors({
//       email: !formData.email,
//       businessLegalName: !formData.businessLegalName,
//     });

//     // Validation
//     if (!formData.email || !formData.businessLegalName) {
//       return;
//     }

//     console.log("Form submitted", formData);
//   };

//   return (
//     <div className="max-w-md mx-auto mt-28 mb-28 border px-10 py-10 rounded-lg">
//       <form onSubmit={handleSubmit} className="space-y-6">
//         {/* Email */}
//         <div>
//           <label htmlFor="email" className="block font-medium text-gray-700">
//             Email
//           </label>
//           <input
//             type="email"
//             name="email"
//             id="email"
//             value={formData.email}
//             onChange={handleChange}
//             className={`mt-1 block w-full border p-2 rounded ${
//               errors.email ? "border-red-500" : "border-gray-300"
//             }`}
//             placeholder="Enter email address"
//           />
//           {errors.email && (
//             <p className="mt-1 text-red-500 text-sm">Email is mandatory</p>
//           )}
//         </div>

//         {/* Business Type */}
//         <div>
//           <label
//             htmlFor="businessType"
//             className="block font-medium text-gray-700"
//           >
//             Business Type
//           </label>
//           <select
//             name="businessType"
//             id="businessType"
//             value={formData.businessType}
//             onChange={handleChange}
//             className="mt-1 block w-full border p-2 rounded border-gray-300"
//           >
//             <option>Individual / Freelancer</option>
//             <option>Company</option>
//           </select>
//         </div>

//         {/* Business Legal Name */}
//         <div>
//           <label
//             htmlFor="businessLegalName"
//             className="block font-medium text-gray-700"
//           >
//             Business Legal Name
//           </label>
//           <input
//             type="text"
//             name="businessLegalName"
//             id="businessLegalName"
//             value={formData.businessLegalName}
//             onChange={handleChange}
//             className={`mt-1 block w-full border p-2 rounded ${
//               errors.businessLegalName ? "border-red-500" : "border-gray-300"
//             }`}
//             placeholder="Enter full name of individual/freelancer"
//           />
//           {errors.businessLegalName && (
//             <p className="mt-1 text-red-500 text-sm">
//               Business Legal Name is mandatory
//             </p>
//           )}
//         </div>

//         {/* Brand Name */}
//         <div>
//           <label
//             htmlFor="brandName"
//             className="block font-medium text-gray-700"
//           >
//             Brand Name / Name on Invoice (optional)
//           </label>
//           <input
//             type="text"
//             name="brandName"
//             id="brandName"
//             value={formData.brandName}
//             onChange={handleChange}
//             className="mt-1 block w-full border p-2 rounded border-gray-300"
//             placeholder="Enter customer facing brand name"
//           />
//         </div>

//         {/* DBA */}
//         <div>
//           <label htmlFor="dba" className="block font-medium text-gray-700">
//             DBA (Doing Business As) (optional)
//           </label>
//           <input
//             type="text"
//             name="dba"
//             id="dba"
//             value={formData.dba}
//             onChange={handleChange}
//             className="mt-1 block w-full border p-2 rounded border-gray-300"
//             placeholder="Enter the DBA"
//           />
//         </div>

//         {/* Submit Button */}
//         <div>
//           <button
//             type="submit"
//             className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
//           >
//             Sing Up
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default SignUpForm;
// /src/App.js

import React, { useState } from 'react';

function App() {
  // Set 'it_companies' as the default active button
  const [activeButton, setActiveButton] = useState('it_companies'); 

  // Data for button content and image
  const contentData = {
    it_companies: {
      title: 'Faster Payments and Predictable Cash Flow',
      text: 'Small businesses and freelancers rely on RBKpay to collect international payments efficiently. Clients pay for invoices via local bank transfers to the RBKpay Receiving Account. From there, we work with our global banking partners to securely move funds to your Indian bank account within 1 business day, ensuring fast and reliable cash flow.',
      image: 'business-meeting.jpg', // Replace with actual image URL
    },
    freelancers: {
      title: 'Affordable, Fast and Hassle-Free',
      text: 'RBKpay helps freelancers collect payments from platforms like Upwork, Deel and Toptal while saving up to 50% on payment fees. This allows freelancers to focus on their craft instead of dealing with the complexities of international payments and high fees.',
      image: 'business-meeting.jpg', // Replace with actual image URL
    },
    startups: {
      title: 'Maximize Your Investor’s Capital',
      text: 'VC and PE-backed startups often raise funds abroad but need to periodically transfer funds to India to cover expenses like payroll and vendor payments. These startups trust RBKpay for its guaranteed FX rates and swift 1-business day delivery, ensuring funds arrive in India quickly and efficiently.',
      image: 'business-meeting.jpg', // Replace with actual image URL
    },
    fintech: {
      title: 'Empower Your Business with International Payment APIs',
      text: 'Integrate RBKpay’s international payment capabilities directly into your platform with our easy-to-use APIs. Accept payments from abroad with no transaction limits and unlock revenue opportunities with multiple fee structures. Our white-label platform allows seamless operations behind the scenes while you monetize through flexible fee constructs.',
      image: 'business-meeting.jpg', // Replace with actual image URL
    },
    remote_employees: {
      title: 'Collect USD Salaries with a Guaranteed FX Rate',
      text: 'Remote employees in India working for companies abroad can receive salaries through RBKpay, benefiting from better exchange rates. Get paid in INR within 1 business day and lock in an FX rate for up to 90 days to reduce currency risk and save more on every dollar earned.',
      image: 'business-meeting.jpg', // Replace with actual image URL
    },
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-4xl font-bold mb-6 mt-20">You can use your Xflow account in various ways</h1>
      
      {/* Buttons Section */}
      <div className="flex space-x-4 mb-6">
        <button
          onClick={() => setActiveButton('it_companies')}
          className={`${
            activeButton === 'it_companies' ? 'bg-blue-500' : 'bg-gray-500'
          } text-white font-bold py-2 px-4 rounded`}
        >
          IT companies & Marketing agencies
        </button>
        <button
          onClick={() => setActiveButton('freelancers')}
          className={`${
            activeButton === 'freelancers' ? 'bg-blue-500' : 'bg-gray-500'
          } text-white font-bold py-2 px-4 rounded`}
        >
          Freelancers
        </button>
        <button
          onClick={() => setActiveButton('startups')}
          className={`${
            activeButton === 'startups' ? 'bg-blue-500' : 'bg-gray-500'
          } text-white font-bold py-2 px-4 rounded`}
        >
          Funded startups
        </button>
        <button
          onClick={() => setActiveButton('fintech')}
          className={`${
            activeButton === 'fintech' ? 'bg-blue-500' : 'bg-gray-500'
          } text-white font-bold py-2 px-4 rounded`}
        >
          Fintech platforms
        </button>
        <button
          onClick={() => setActiveButton('remote_employees')}
          className={`${
            activeButton === 'remote_employees' ? 'bg-blue-500' : 'bg-gray-500'
          } text-white font-bold py-2 px-4 rounded`}
        >
          Remote employees
        </button>
      </div>

      {/* Content Section */}
      <div className="bg-white shadow-md rounded px-20 py-6 w-full">
        {activeButton && (
          <div className="flex">
            {/* Left-side text */}
            <div className="w-full pr-4">
              <h2 className="text-xl font-semibold mb-4">{contentData[activeButton].title}</h2>
              <p>{contentData[activeButton].text}</p>
            </div>
            {/* Right-side image */}
            <div className="w-full h-full">
              <img
                src={contentData[activeButton].image} // Replace with actual image URLs
                alt={contentData[activeButton].title}
                className="rounded shadow-lg"
              />
            </div>
          </div>
        )}
      </div>
      
      {/* Buttons at the bottom */}
      <div className="mt-8">
        <button className="bg-[#5b5c61] hover:bg-green-700 text-white font-bold py-2 px-4 rounded mr-4">
          Sign up for free
        </button>
        <button className="bg-[#8e9097] hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded">
          Request Demo
        </button>
      </div>
    </div>
  );
}

export default App;

