// import React, { useState } from 'react';

// const MultiStepForm = () => {
//   const [website, setWebsite] = useState('www.prefill.com');
//   const [socialUrl, setSocialUrl] = useState('');
//   const [hasSocial, setHasSocial] = useState(true);
//   const [hasWebsite, setHasWebsite] = useState(true);
//   const [hasDocuments, setHasDocuments] = useState(null);
//   const [selectedOption, setSelectedOption] = useState("GSTIN");
//   const [gstin, setGstin] = useState("");
//   const [panNumber, setPanNumber] = useState("");
//   const [panName, setPanName] = useState("");
//   const [file, setFile] = useState(null);
//   const [step, setStep] = useState(1); // Tracks the current step in the form
//   const [formData, setFormData] = useState({
//     email: '',
//     password: '', // Added password field for authentication
//     businessType: 'Individual / Freelancer',
//     legalName: '',
//     brandName: '',
//     dba: '',
//     isSameAsLegalName: false,
//     gstin: '',
//     panNumber: '',
//     panName: '',
//     address: {
//       line1: '',
//       line2: '',
//       city: '',
//       state: '',
//       zipcode: '',
//     },
//     accountNumber: '',
//     ifsc: '',
//     website: '',
//     socialUrl: '',
//     hasSocial: true,
//     hasWebsite: true,
//     agreedToTerms: false,
//   });

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     if (name.includes('address.')) {
//       const field = name.split('.')[1];
//       setFormData((prev) => ({
//         ...prev,
//         address: {
//           ...prev.address,
//           [field]: value,
//         },
//       }));
//     } else {
//       setFormData({
//         ...formData,
//         [name]: type === 'checkbox' ? checked : value,
//       });
//     }
//   };

//   const handleNext = (e) => {
//     e.preventDefault();
//     setStep(step + 1);
//   };

//   const handleBack = (e) => {
//     e.preventDefault();
//     setStep(step - 1);
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log(formData);
//     alert('Form submitted successfully!');
//   };

//   const handleNoWebsiteCheck = () => {
//     setFormData((prev) => ({
//       ...prev,
//       hasWebsite: !prev.hasWebsite,
//       website: '',
//     }));
//   };

//   const handleNoSocialCheck = () => {
//     setFormData((prev) => ({
//       ...prev,
//       hasSocial: !prev.hasSocial,
//       socialUrl: '',
//     }));
//   };

//   const handleWebsiteChange = (e) => {
//     setWebsite(e.target.value);
//   };

//   const handleSocialUrlChange = (e) => {
//     setSocialUrl(e.target.value);
//   };
//   const handleFileUpload = (e) => {
//     setFile(e.target.files[0]); // Storing the selected file in state
//     console.log("Selected file:", e.target.files[0]); // Optional: Log the selected file for debugging
//   };

//   // Step 1: Basic Information Form
//   const BasicInfo = () => (
//     <div className="max-w-lg mx-auto bg-white p-6 mt-20 rounded-lg shadow-md">
//     <h2 className="text-2xl font-semibold mb-4">Let's start with basics!</h2>
//     <h2 className="text-sm font-medium text-gray-500 mb-4">
//       Help us the basic deatail's of the business.
//     </h2>
//     <form onSubmit={handleSubmit}>
//       {/* Email Input */}
//       <div className="mb-4">
//         <label htmlFor="email" className="block text-gray-700">
//           Email
//         </label>
//         <input
//           type="email"
//           id="email"
//           className={`mt-1 p-2 w-full border rounded ${
//             !email.includes("@") && "border-red-500"
//           }`}
//           value={email}
//           onChange={handleEmailChange}
//           placeholder="Enter your email"
//           required
//         />
//         {!email.includes("@") && (
//           <p className="text-red-500 text-sm">Email ID is invalid</p>
//         )}
//       </div>

//       {/* Business Type */}
//       <div className="mb-4">
//         <label htmlFor="businessType" className="block text-gray-700">
//           Business Type
//         </label>
//         <select
//           id="businessType"
//           className="mt-1 p-2 w-full border rounded"
//           value={businessType}
//           onChange={(e) => setBusinessType(e.target.value)}
//         >
//           <option>Individual / Freelancer</option>
//           <option>Company / Organization</option>
//           <option>Limited Liability Partnership</option>
//           <option>Partnership</option>
//           <option>Sole Proprietorship</option>
//         </select>
//       </div>

//       {/* Business Legal Name */}
//       <div className="mb-4">
//         <label htmlFor="legalName" className="block text-gray-700">
//           Business Legal Name
//         </label>
//         <input
//           type="text"
//           id="legalName"
//           className="mt-1 p-2 w-full border rounded"
//           value={legalName}
//           onChange={(e) => setLegalName(e.target.value)}
//           placeholder="Enter full legal name"
//           required
//         />
//         {!legalName && (
//           <p className="text-red-500 text-sm">
//             Business Legal Name is mandatory
//           </p>
//         )}
//       </div>

//       {/* Brand Name */}
//       <div className="mb-4">
//         <label htmlFor="brandName" className="block text-gray-700">
//           Brand Name (Optional)
//         </label>
//         <div className="flex items-center">
//           <input
//             type="checkbox"
//             id="sameAsLegalName"
//             className="mr-2"
//             checked={isSameAsLegalName}
//             onChange={(e) => setIsSameAsLegalName(e.target.checked)}
//           />
//           <label htmlFor="sameAsLegalName" className="text-gray-700">
//             Same as above
//           </label>
//         </div>
//         <input
//           type="text"
//           id="brandName"
//           className="mt-1 p-2 w-full border rounded"
//           value={isSameAsLegalName ? legalName : brandName}
//           onChange={(e) => setBrandName(e.target.value)}
//           disabled={isSameAsLegalName}
//           placeholder="Enter brand name"
//         />
//       </div>

//       {/* DBA (Doing Business As) */}
//       <div className="mb-4">
//         <label htmlFor="dba" className="block text-gray-700">
//           DBA (Doing Business As)
//         </label>
//         <input
//           type="text"
//           id="dba"
//           className="mt-1 p-2 w-full border rounded"
//           value={dba}
//           onChange={(e) => setDba(e.target.value)}
//           placeholder="Enter DBA"
//         />
//       </div>

//       {/* Buttons */}
//       <div className="flex justify-between">
//         <button
//           type="button"
//           className="px-4 py-2 bg-gray-300 rounded-md hover:bg-gray-400"
//         >
//           Back
//         </button>
//         <button
//           type="button"
//           onClick={() => (window.location.href = "/business")}
//           className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
//         >
//           Next
//         </button>
//       </div>
//     </form>
//   </div>
  
//   );

//   // Step 2: Business Identifiers Form
//   const BusinessIdentifiers = () => (
//     <div className="p-8 max-w-lg mx-auto bg-white shadow-md rounded-lg">
//       <div>
//         {/* Business Documents Section */}
//         <h2 className="text-xl font-bold mb-4">Business Documents</h2>

//         {/* Radio Buttons for GSTIN/IEC/No GSTIN or IEC */}
//         <div className="mb-6">
//           <label className="mr-4">
//             <input
//               type="radio"
//               value="GSTIN"
//               checked={selectedOption === "GSTIN"}
//               onChange={() => setSelectedOption("GSTIN")}
//               className="mr-2"
//             />
//             GSTIN
//           </label>
//           <label className="mr-4">
//             <input
//               type="radio"
//               value="IEC"
//               checked={selectedOption === "IEC"}
//               onChange={() => setSelectedOption("IEC")}
//               className="mr-2"
//             />
//             IEC
//           </label>
//           <label>
//             <input
//               type="radio"
//               value="No GSTIN or IEC"
//               checked={selectedOption === "No GSTIN or IEC"}
//               onChange={() => setSelectedOption("No GSTIN or IEC")}
//               className="mr-2"
//             />
//             I don't have GSTIN or IEC
//           </label>
//         </div>

//         {/* Additional Document Requirements */}
//         {selectedOption === "No GSTIN or IEC" && (
//           <div className="mb-6">
//             <h3 className="text-lg font-semibold">
//               Do you have 3 of the 4 documents mentioned below?
//             </h3>
//             <ul className="list-disc ml-6 mb-4">
//               <li>
//                 Certificate/license issued by the municipal authorities under the
//                 Shop and Establishment Act
//               </li>
//               <li>Udyam Certificate (all pages)</li>
//               <li>
//                 Certificate/registration document issued by Sales Tax/Service
//                 Tax/Professional Tax authorities (within the last 12 months)
//               </li>
//               <li>
//                 Utility bills such as electricity, water, landline telephone bills, etc.,
//                 in the trade name of the business (within the last three months)
//               </li>
//             </ul>
//             <div className="flex items-center mb-6">
//               <label className="mr-4">
//                 <input
//                   type="radio"
//                   value="Yes"
//                   checked={hasDocuments === "Yes"}
//                   onChange={() => setHasDocuments("Yes")}
//                   className="mr-2"
//                 />
//                 Yes
//               </label>
//               <label>
//                 <input
//                   type="radio"
//                   value="No"
//                   checked={hasDocuments === "No"}
//                   onChange={() => setHasDocuments("No")}
//                   className="mr-2"
//                 />
//                 No
//               </label>
//             </div>

//             {/* Permanent Address Section */}
//             <h3 className="text-lg font-semibold">Permanent Address</h3>
//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
//               <div>
//                 <label className="block text-sm font-medium mb-2">Line 1</label>
//                 <input
//                   type="text"
//                   name="line1"
//                   value={formData.address.line1}
//                   onChange={handleChange}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-md"
//                   placeholder="Enter address line 1"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium mb-2">Line 2</label>
//                 <input
//                   type="text"
//                   name="line2"
//                   value={formData.address.line2}
//                   onChange={handleChange}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-md"
//                   placeholder="Enter address line 2"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium mb-2">City</label>
//                 <input
//                   type="text"
//                   name="city"
//                   value={formData.address.city}
//                   onChange={handleChange}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-md"
//                   placeholder="Enter city"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium mb-2">State/Province/Region</label>
//                 <input
//                   type="text"
//                   name="state"
//                   value={formData.address.state}
//                   onChange={handleChange}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-md"
//                   placeholder="Enter state"
//                 />
//               </div>
//               <div className="col-span-2">
//                 <label className="block text-sm font-medium mb-2">Zipcode</label>
//                 <input
//                   type="text"
//                   name="zipcode"
//                   value={formData.address.zipcode}
//                   onChange={handleChange}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-md"
//                   placeholder="Enter zipcode"
//                 />
//               </div>
//             </div>
//           </div>
//         )}

//         {/* GSTIN Input */}
//         {selectedOption === "GSTIN" && (
//           <div className="mb-6">
//             <label className="block text-sm font-medium mb-2">GSTIN</label>
//             <input
//               type="text"
//               className="w-full px-3 py-2 border border-gray-300 rounded-md"
//               placeholder="Enter your GSTIN"
//             />
//           </div>
//         )}
//       </div>

//       <div>
//         {/* PAN Document Section */}
//         <h2 className="text-xl font-bold mb-4 mt-8">PAN Document</h2>

//         {/* PAN Number and Name on PAN Fields */}
//         <div className="mb-6">
//           <label className="block text-sm font-medium mb-2">PAN Number</label>
//           <input
//             type="text"
//             value={panNumber}
//             onChange={(e) => setPanNumber(e.target.value)}
//             className="w-full px-3 py-2 border border-gray-300 rounded-md"
//             placeholder="Enter your PAN Number"
//           />
//         </div>
//         <div className="mb-6">
//           <label className="block text-sm font-medium mb-2">Name on PAN</label>
//           <input
//             type="text"
//             value={panName}
//             onChange={(e) => setPanName(e.target.value)}
//             className="w-full px-3 py-2 border border-gray-300 rounded-md"
//             placeholder="Enter Name on PAN"
//           />
//         </div>

//         {/* PAN File Upload */}
//         <div className="mb-6">
//           <label className="block text-sm font-medium mb-2">
//             Upload Individual PAN
//           </label>
//           <div className="border-dashed border-2 border-gray-400 py-6 px-4 text-center rounded-md">
//             <input
//               type="file"
//               onChange={handleFileUpload}
//               className="hidden"
//               id="panFileUpload"
//             />
//             <label
//               htmlFor="panFileUpload"
//               className="cursor-pointer text-blue-500 hover:underline"
//             >
//               Drag and drop here or click to upload the files
//             </label>
//             <p className="mt-2 text-sm">
//               We accept files less than 10MB. Please ensure the file is in one
//               of the following formats: PDF, JPG, JPEG, PNG.
//             </p>
//           </div>
//         </div>

//         {/* Back and Next Buttons */}
//         <div className="flex justify-between">
//           <button
//             type="button"
//             onClick={() => (window.location.href = "/register")}
//             className="bg-gray-500 text-white py-2 px-4 rounded-md hover:bg-gray-600 transition duration-200"
//           >
//             Back
//           </button>
//           <button
//             type="button"
//             onClick={() => (window.location.href = "/aboutbusiness")}
//             className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
//           >
//             Next
//           </button>
//         </div>
//       </div>
//     </div>
//   );

//   // Step 3: About your Business Form
//   const AboutyourBusiness = () => (
//     <div className="max-w-lg mx-auto p-6 bg-white shadow-lg rounded-lg">
//       {/* Connected User Name */}
//       <div className="mb-6">
//         <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="connected-user">
//           Connected User Name
//         </label>
//         <div className="bg-blue-100 p-3 rounded-md text-gray-700">Trading</div>
//       </div>

//       {/* Business Offerings Section */}
//       <div className="mb-6">
//         <label className="block text-gray-700 text-sm font-bold mb-2">
//           Tell us more about the business
//         </label>
//         <p className="text-sm text-gray-600 mb-4">
//           Describe the business offerings and share your online profile.
//         </p>
//         <div className="bg-blue-50 p-4 rounded-md text-blue-600">
//           <i className="fas fa-info-circle"></i> We have prefilled the information for your convenience in test mode
//         </div>
//       </div>

//       <div className="max-w-lg mx-auto p-6 bg-white shadow-lg rounded-lg">
//         {/* Describe what the business does */}
//         <div className="mb-6">
//           <label className="block text-gray-700 text-sm font-bold mb-2">
//             Describe what the business does
//           </label>
//           <div className="bg-gray-100 p-4 rounded-md text-gray-600 mb-2">
//             <i className="fas fa-exclamation-circle"></i> We have seen our customers' verification time reduce <strong>3x times</strong> when they provide accurate information below!
//           </div>
//           <textarea
//             className="w-full px-4 py-2 border rounded-md text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
//             placeholder="This information is prefilled for your convenience in test mode"
//             rows="4"
//           ></textarea>
//         </div>

//         {/* Online Presence Section */}
//         <div className="mb-6">
//           <label className="block text-gray-700 text-sm font-bold mb-2">
//             Online Presence
//           </label>
//           <div className="mb-4">
//             <label className="block text-gray-700 text-sm mb-2" htmlFor="website">
//               Website URL
//             </label>
//             <input
//               type="text"
//               id="website"
//               className="w-full px-4 py-2 border rounded-md text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
//               value={website}
//               onChange={handleWebsiteChange}
//               disabled={!hasWebsite}
//             />
//           </div>
//           <div className="flex items-center">
//             <input
//               type="checkbox"
//               id="no-website"
//               className="mr-2"
//               checked={!hasWebsite}
//               onChange={handleNoWebsiteCheck}
//             />
//             <label htmlFor="no-website" className="text-gray-700 text-sm">
//               I do not have a website
//             </label>
//           </div>
//         </div>
//         <div className="mb-4">
//           <label className="block text-gray-700 text-sm mb-2" htmlFor="social-url">
//             Instagram or LinkedIn URL
//           </label>
//           <div className="flex items-center">
//             <input
//               type="checkbox"
//               id="no-social"
//               className="mr-2"
//               checked={!hasSocial}
//               onChange={handleNoSocialCheck}
//             />
//             <label htmlFor="no-social" className="text-gray-700 text-sm">
//               I do not have Instagram or LinkedIn
//             </label>
//           </div>

//           <input
//             type="text"
//             id="social-url"
//             className="w-full px-4 py-2 border rounded-md text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
//             value={socialUrl}
//             onChange={handleSocialUrlChange}
//             placeholder="Enter Instagram or LinkedIn URL"
//           />
//         </div>

//         {/* Buttons */}
//         <div className="flex justify-between">
//           <button
//             type="button"
//             onClick={() => (window.location.href = "/business")}
//             className="bg-gray-500 text-white py-2 px-4 rounded-md hover:bg-gray-600 transition duration-200"
//           >
//             Back
//           </button>
//           <button
//             type="button"
//             onClick={() => (window.location.href = "/bankdetails")}
//             className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
//           >
//             Next
//           </button>
//         </div>
//       </div>
//     </div>
//   );

//   // Step 4: Bank Details Form
//   const BankDetails = () => (
//     <div className="w-full flex items-center justify-center bg-gray-50">
//       <div className="w-full max-w-md p-2 space-y-6 bg-white shadow-md rounded-lg">
//         {/* Connected User Name */}
//         <div className="mb-4">
//           <p className="text-sm font-medium text-gray-700">Connected User Name</p>
//           <p className="text-lg font-semibold text-blue-600">Trading</p>
//         </div>

//         {/* Provide Bank Account Details */}
//         <div className="mb-4">
//           <p className="text-lg font-semibold text-gray-900">Provide Bank Account Details</p>
//           <p className="text-sm text-gray-600">Provide your bank account details to receive payouts.</p>
//         </div>

//         {/* Prefilled Information Alert */}
//         <div className="p-3 bg-blue-50 rounded-lg text-blue-700 text-sm">
//           <p>
//             We have prefilled the information for your convenience in
//             <span className="font-bold"> testmode</span>
//           </p>
//         </div>

//         {/* Bank Account Form */}
//         <form
//           onSubmit={handleSubmit}
//           className="border rounded-lg p-4 space-y-4 shadow-sm bg-gray-50"
//         >
//           <div className="flex justify-between">
//             <p className="text-gray-600 font-medium">Bank Account</p>
//             <button
//               type="button"
//               className="text-blue-500 hover:underline"
//               onClick={() => (window.location.href = "/bankform")}
//             >
//               Add
//             </button>
//           </div>

//           <div className="p-4 bg-white border rounded-lg space-y-4">
//             <div className="flex flex-col">
//               <label htmlFor="accountNumber" className="font-semibold text-gray-700">
//                 Bank Account Number
//               </label>
//               <input
//                 type="text"
//                 name="accountNumber"
//                 value={formData.accountNumber}
//                 onChange={handleChange}
//                 placeholder="Enter bank account number"
//                 className="mt-1 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 required
//               />
//             </div>

//             {/* IFSC */}
//             <div className="flex flex-col">
//               <label htmlFor="ifsc" className="font-semibold text-gray-700">
//                 IFSC
//               </label>
//               <input
//                 type="text"
//                 name="ifsc"
//                 value={formData.ifsc}
//                 onChange={handleChange}
//                 placeholder="Enter IFSC code"
//                 className="mt-1 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 required
//               />
//             </div>

//             {/* Currency */}
//             <div className="flex flex-col">
//               <label htmlFor="currency" className="font-semibold text-gray-700">
//                 Currency
//               </label>
//               <select
//                 name="currency"
//                 value={formData.currency}
//                 onChange={handleChange}
//                 className="mt-1 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//               >
//                 <option value="INR">INR</option>
//                 <option value="USD">USD</option>
//                 <option value="EUR">EUR</option>
//               </select>
//             </div>
//           </div>

//           {/* Next Button */}
//           <div className="flex justify-between">
//             <button
//               type="button"
//               onClick={() => (window.location.href = "/register")}
//               className="bg-gray-500 text-white py-2 px-4 rounded-md hover:bg-gray-600 transition duration-200"
//             >
//               Back
//             </button>
//             <button
//               type="button"
//               onClick={() => (window.location.href = "/bankdetails")}
//               className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
//             >
//               Next
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );

//   // Step 5: Summary and Declaration
//   const Summary = () => (
//     <div className="p-6 max-w-md mx-auto bg-white shadow-md rounded-lg">
//       <h1 className="text-2xl font-bold mb-4">Business Information</h1>
//       <form onSubmit={handleSubmit}>
//         {/* GST Number */}
//         <div className="mb-4">
//           <label className="block text-sm font-medium text-gray-700 mb-1">GSTIN</label>
//           <input
//             type="text"
//             name="gstNumber"
//             value={formData.gstNumber}
//             onChange={handleChange}
//             placeholder="Enter GST number"
//             className="w-full border-gray-300 rounded-md shadow-sm p-2"
//           />
//         </div>

//         {/* PAN Document */}
//         <div className="mb-4">
//           <label className="block text-sm font-medium text-gray-700 mb-1">PAN Document</label>
//           <div className="mb-2">
//             <input
//               type="text"
//               name="panName"
//               value={formData.panName}
//               onChange={handleChange}
//               placeholder="Enter PAN name"
//               className="w-full border-gray-300 rounded-md shadow-sm p-2 mb-2"
//             />
//             <input
//               type="text"
//               name="panNumber"
//               value={formData.panNumber}
//               onChange={handleChange}
//               placeholder="Enter PAN number"
//               className="w-full border-gray-300 rounded-md shadow-sm p-2"
//             />
//           </div>
//         </div>

//         {/* Business Description */}
//         <div className="mb-4">
//           <label className="block text-sm font-medium text-gray-700 mb-1">About Your Business</label>
//           <textarea
//             name="businessDescription"
//             value={formData.businessDescription}
//             onChange={handleChange}
//             placeholder="Describe what the business does"
//             className="w-full border-gray-300 rounded-md shadow-sm p-2"
//           />
//           <input
//             type="text"
//             name="website"
//             value={formData.website}
//             onChange={handleChange}
//             placeholder="Website not added"
//             className="w-full border-gray-300 rounded-md shadow-sm p-2 mt-2"
//           />
//         </div>

//         {/* Bank Account Details */}
//         <div className="mb-4">
//           <label className="block text-sm font-medium text-gray-700 mb-1">INR Bank Account</label>
//           <div className="border p-4 rounded-md">
//             <div className="mb-2">
//               <label className="block text-sm font-medium text-gray-700">Prefilled Name</label>
//               <input
//                 type="text"
//                 name="bankAccount"
//                 value={formData.bankAccount}
//                 onChange={handleChange}
//                 placeholder="Bank Account Number"
//                 className="w-full border-gray-300 rounded-md shadow-sm p-2 mb-2"
//               />
//             </div>
//             <div className="mb-2">
//               <input
//                 type="text"
//                 name="ifscCode"
//                 value={formData.ifscCode}
//                 onChange={handleChange}
//                 placeholder="IFSC Code"
//                 className="w-full border-gray-300 rounded-md shadow-sm p-2"
//               />
//             </div>
//             <div className="mb-2">
//               <input
//                 type="text"
//                 name="currency"
//                 value={formData.currency}
//                 onChange={handleChange}
//                 placeholder="Currency"
//                 className="w-full border-gray-300 rounded-md shadow-sm p-2"
//                 disabled
//               />
//             </div>
//           </div>
//         </div>

//         {/* Declaration */}
//         <div className="mb-4">
//           <label className="block text-sm font-medium text-gray-700 mb-1">Declaration</label>
//           <div className="flex items-start">
//             <input
//               type="checkbox"
//               name="agreedToTerms"
//               checked={formData.agreedToTerms}
//               onChange={handleChange}
//               className="mr-2"
//             />
//             <p className="text-sm">
//               By submitting this form, you certify that the information provided is complete and correct. You also confirm that the connected user has agreed to the{' '}
//               <a href="#" className="text-blue-600 underline">Connected User Terms of Use.</a>
//             </p>
//           </div>
//         </div>

//         {/* Buttons */}
//         <div className="flex justify-between">
//           <button
//             type="button"
//             className="bg-gray-200 text-gray-700 px-4 py-2 rounded-md"
//           >
//             Back
//           </button>
//           <button
//             type="submit"
//             className="bg-blue-500 text-white px-4 py-2 rounded-md"
//             disabled={!formData.agreedToTerms}
//           >
//             Activate Account
//           </button>
//         </div>
//       </form>
//     </div>
//   );

//   switch (step) {
//     case 1:
//       return <BasicInfo />;
//     case 2:
//       return <BusinessIdentifiers />;
//     case 3:
//       return <AboutyourBusiness />;
//     case 4:
//       return <BankDetails />;
//     case 5:
//       return <Summary />;
//     default:
//       return null;
//   }
// };

// const App = () => {
//   return (
//     <div className="App">
//       <MultiStepForm />
//     </div>
//   );
// };

// export default App;
const BankAccountForm = ({ formData, updateFormData, setFormType }) => {
  const [errors, setErrors] = useState({});

  const handleBankAccountChange = (e) => {
    const { name, value } = e.target;
    updateFormData({
      ...formData,
      bankAccount: {
        ...formData.bankAccount,
        [name]: value,
      },
    });
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.bankAccount.accountNumber) {
      newErrors.accountNumber = "Bank account number is required";
    }
    if (formData.bankAccount.accountNumber !== formData.bankAccount.reenterAccountNumber) {
      newErrors.reenterAccountNumber = "Account numbers do not match";
    }
    if (!formData.bankAccount.ifsc) {
      newErrors.ifsc = "IFSC code is required";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      console.log("Bank Account Details:", formData.bankAccount);
    }
  };

  return (
    <div className="w-full flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-md p-6 space-y-4 bg-white shadow-md rounded-lg">
        <h2 className="text-xl font-bold text-gray-700">Add Bank Account</h2>
        <p className="text-sm text-gray-500">Add the bank account to receive payouts.</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Payout currency:
            </label>
            <div className="flex space-x-4">
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="currency"
                  value="INR"
                  checked={formData.bankAccount.currency === "INR"}
                  onChange={handleBankAccountChange}
                  className="form-radio"
                />
                <span className="ml-2">INR</span>
              </label>
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="currency"
                  value="USD"
                  checked={formData.bankAccount.currency === "USD"}
                  onChange={handleBankAccountChange}
                  className="form-radio"
                />
                <span className="ml-2">USD (EEFC)</span>
              </label>
            </div>
          </div>

          {/* Bank Account Holder Name */}
          <div>
            <label htmlFor="holderName" className="block text-sm font-medium text-gray-700">
              Bank Account Holder Name
            </label>
            <input
              type="text"
              name="holderName"
              value={formData.bankAccount.holderName}
              onChange={handleBankAccountChange}
              placeholder="Enter Name"
              className="mt-1 p-2 w-full border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.holderName && <p className="text-red-500 text-sm mt-1">{errors.holderName}</p>}
          </div>

          {/* Bank Account Number */}
          <div>
            <label htmlFor="accountNumber" className="block text-sm font-medium text-gray-700">
              Bank Account Number
            </label>
            <input
              type="text"
              name="accountNumber"
              value={formData.bankAccount.accountNumber}
              onChange={handleBankAccountChange}
              placeholder="Enter Bank Account Number"
              className="mt-1 p-2 w-full border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.accountNumber && <p className="text-red-500 text-sm mt-1">{errors.accountNumber}</p>}
          </div>

          {/* Re-enter Account Number */}
          <div>
            <label htmlFor="reenterAccountNumber" className="block text-sm font-medium text-gray-700">
              Re-enter Account Number
            </label>
            <input
              type="text"
              name="reenterAccountNumber"
              value={formData.bankAccount.reenterAccountNumber}
              onChange={handleBankAccountChange}
              placeholder="Re-enter Bank Account Number"
              className="mt-1 p-2 w-full border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.reenterAccountNumber && (
              <p className="text-red-500 text-sm mt-1">{errors.reenterAccountNumber}</p>
            )}
          </div>

          {/* IFSC */}
          <div>
            <label htmlFor="ifsc" className="block text-sm font-medium text-gray-700">
              IFSC
            </label>
            <input
              type="text"
              name="ifsc"
              value={formData.bankAccount.ifsc}
              onChange={handleBankAccountChange}
              placeholder="Enter IFSC code"
              className="mt-1 p-2 w-full border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.ifsc && <p className="text-red-500 text-sm mt-1">{errors.ifsc}</p>}
          </div>

          <div className="bg-blue-50 p-2 rounded-lg">
            <p className="text-sm text-gray-600">
              Please verify the details of your bank account before submitting the information.
            </p>
          </div>

          <div className="flex justify-between">
            <button
              type="button"
              onClick={() => setFormType("info")}
              className="bg-gray-500 text-white py-2 px-4 rounded-md hover:bg-gray-600 transition duration-200"
            >
              Back
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

//////////////////News And Blogs//////////////////////
import React, { useState, useRef, useEffect } from 'react';

const NewsBlogs = () => {
  const [activeTab, setActiveTab] = useState('Current Update');
  const [slideIndex, setSlideIndex] = useState(0); // State for sliding the tabs
  const tabsContainerRef = useRef(null); // Reference for the tabs container

  // List of tabs to display
  const tabs = ['Current Update', 'Information Technologies', 'Data Science', 'Cyber Security', 'Resource Augmentation'];

  const contentData = {
    'Current Update': [
      { title: "How Data Science is Reshaping Diverse Industries", image: "/blog3.jpg", link: "/data-science-blog8" },
      { title: "Data Science in Banking", image: "/blog4.jpg", link: "/data-science-blog9" },
      { title: "Everything About Frontend Technologies That You Need to Know in 2024", image: "/blog5.jpg", link: "/information-technologies-blog5" }
    ],
    'Information Technologies': [
      { title: "Best Programming Languages to Develop iOS Apps", image: "/blog1.jpg", link: "/information-technologies-blog1" },
      { title: "Understanding the Difference Between UX and UI", image: "/blog2.jpg", link: "/information-technologies-blog2" },
      { title: "Empowering Your Digital Transformation: Top 6 Database Technologies for 2024", image: "/blog3.jpg", link: "/information-technologies-blog3" },
      { title: "What Can We Expect From AI in 2024?", image: "/blog4.jpg", link: "/information-technologies-blog4" },
      { title: "Everything About Frontend Technologies That You Need to Know in 2024", image: "/blog5.jpg", link: "/information-technologies-blog5" }
    ],
    'Data Science': [
      { title: "Essential Components of Data Science in Today's World", image: "/datascience.PNG", link: "/data-science-blog6" },
      { title: "Data Science and Machine Learning Tools for Non-Programmers", image: "/blog2.jpg", link: "/data-science-blog7" },
      { title: "How Data Science is Reshaping Diverse Industries", image: "/blog8.jpg", link: "/data-science-blog8" },
      { title: "Data Science in Banking", image: "/blog9.jpg", link: "/data-science-blog9" },
      { title: "Data Science in Finance: Unlocking New Potentials in Financial Markets", image: "/blog10.jpg", link: "/data-science-blog10" },
      { title: "Data Science in Government: From Policy Design to Performance Evaluation", image: "/blog3.jpg", link: "/data-science-blog11" },
      { title: "Data Science in the Automotive Industry", image: "/blog12.jpg", link: "/data-science-blog12" },
      { title: "Data Science Transformations for 2024 and Beyond", image: "/blog13.jpg", link: "/data-science-blog13" },
      { title: "Revolutionizing Healthcare with Data Science", image: "/blog14.jpg", link: "/data-science-blog14" },
      { title: "Revolutionizing Manufacturing with Data Science", image: "/blog15.jpg", link: "/data-science-blog15" },
    ],
    'Cyber Security': [],
    'Resource Augmentation': []
  };

  const handlePrevClick = () => {
    const newIndex = slideIndex === 0 ? tabs.length - 1 : slideIndex - 1;
    setSlideIndex(newIndex);
    setActiveTab(tabs[newIndex]);
  };

  const handleNextClick = () => {
    const newIndex = slideIndex === tabs.length - 1 ? 0 : slideIndex + 1;
    setSlideIndex(newIndex);
    setActiveTab(tabs[newIndex]);
  };

  // Adjust the scrolling of the tabs container when the slideIndex changes
  useEffect(() => {
    if (tabsContainerRef.current) {
      const tabWidth = tabsContainerRef.current.scrollWidth / tabs.length;
      const containerWidth = tabsContainerRef.current.offsetWidth;

      // Ensure tabs are fully visible when scrolling
      const scrollPosition = tabWidth * slideIndex - (containerWidth - tabWidth) / 2;
      tabsContainerRef.current.scrollTo({
        left: Math.max(0, scrollPosition),
        behavior: 'smooth',
      });
    }
  }, [slideIndex]);

  // Render the content based on active tab
  const renderContent = () => {
    const blogsToShow = contentData[activeTab] ? contentData[activeTab].slice(0, 4) : [];

    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
        {blogsToShow.map((item, index) => (
          <div
            key={index}
            className="relative p-5 rounded shadow group bg-white hover:cursor-pointer transform transition-transform duration-300 hover:scale-105"
            onClick={() => window.location.href = item.link}
          >
            <img src={item.image} alt={item.title} className="w-full h-42 object-cover rounded" />
            <h2 className="font-bold text-sm text-black mt-2">{item.title}</h2>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="bg-white p-6 mt-16">
      <h1 className="text-4xl font-bold mb-5 font-serif flex justify-center items-center">News And Blog</h1>

      {/* Arrow buttons and tabs */}
      <div className="flex items-center justify-center space-x-8 mb-6">
        {/* Left Arrow */}
        <button
          onClick={handlePrevClick}
          className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-500 text-white font-bold focus:outline-none"
        >
          &lt;
        </button>

        {/* Tabs with sliding effect */}
        <div className="overflow-hidden w-96" ref={tabsContainerRef}>
          <div className="flex transition-transform duration-300">
            {tabs.map((tab, index) => (
              <button
                key={index}
                className={`mx-2 px-4 py-2 rounded-lg whitespace-nowrap ${
                  activeTab === tab ? 'bg-blue-100 text-blue-600 font-semibold' : 'text-gray-600'
                } focus:outline-none`}
                onClick={() => {
                  setActiveTab(tab);
                  setSlideIndex(index); // Update slideIndex based on the tab clicked
                }}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Right Arrow */}
        <button
          onClick={handleNextClick}
          className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-500 text-white font-bold focus:outline-none"
        >
          &gt;
        </button>
      </div>

      {/* Content */}
      <div>
        {renderContent()}
      </div>
    </div>
  );
};

export default NewsBlogs;
