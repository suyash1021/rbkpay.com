import React, { useState } from 'react';

const BusinessInfoForm = () => {
  const [website, setWebsite] = useState('www.prefill.com');
  
  const [socialUrl, setSocialUrl] = useState('');
  const [hasSocial, setHasSocial] = useState(true); 
  const [hasWebsite, setHasWebsite] = useState(true);
 

  // Handle changes to the checkbox (whether user has social media or not)
  const handleNoSocialCheck = () => {
    setHasSocial(!hasSocial);
    setSocialUrl('');  // Optionally clear the input field when user indicates no social media
  };
  const handleWebsiteChange = (e) => {
    setWebsite(e.target.value);
  };

  const handleNoWebsiteCheck = () => {
    setHasWebsite(!hasWebsite);
    setWebsite('');
  };
  const handleSocialUrlChange = (e) => {
    setSocialUrl(e.target.value);
  };

  return (
    
    <div className="max-w-lg mx-auto p-6 bg-white shadow-lg rounded-lg">
    {/* Connected User Name */}
    <div className="mb-6">
      <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="connected-user">
        Connected User Name
      </label>
      <div className="bg-blue-100 p-3 rounded-md text-gray-700">Trading</div>
    </div>

    {/* Business Offerings Section */}
    <div className="mb-6">
      <label className="block text-gray-700 text-sm font-bold mb-2">
        Tell us more about the business
      </label>
      <p className="text-sm text-gray-600 mb-4">
        Describe the business offerings and share your online profile.
      </p>
      <div className="bg-blue-50 p-4 rounded-md text-blue-600">
        <i className="fas fa-info-circle"></i> We have prefilled the information for your convenience in test mode
      </div>
    </div>

    <div className="max-w-lg mx-auto p-6 bg-white shadow-lg rounded-lg">
      {/* Describe what the business does */}
      <div className="mb-6">
        <label className="block text-gray-700 text-sm font-bold mb-2">
          Describe what the business does
        </label>
        <div className="bg-gray-100 p-4 rounded-md text-gray-600 mb-2">
          <i className="fas fa-exclamation-circle"></i> We have seen our customers' verification time reduce <strong>3x times</strong> when they provide accurate information below!
        </div>
        <textarea
          className="w-full px-4 py-2 border rounded-md text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="This information is prefilled for your convenience in test mode"
          rows="4"
        ></textarea>
      </div>

      {/* Online Presence Section */}
      <div className="mb-6">
        <label className="block text-gray-700 text-sm font-bold mb-2">
          Online Presence
        </label>
        <div className="mb-4">
          <label className="block text-gray-700 text-sm mb-2" htmlFor="website">
            Website URL
          </label>
          <input
            type="text"
            id="website"
            className="w-full px-4 py-2 border rounded-md text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={website}
            onChange={handleWebsiteChange}
            disabled={!hasWebsite}
          />
        </div>
        <div className="flex items-center">
          <input
            type="checkbox"
            id="no-website"
            className="mr-2"
            checked={!hasWebsite}
            onChange={handleNoWebsiteCheck}
          />
          <label htmlFor="no-website" className="text-gray-700 text-sm">
            I do not have a website
          </label>
        </div>
      </div>
      <div className="mb-4">
  <label className="block text-gray-700 text-sm mb-2" htmlFor="social-url">
    Instagram or LinkedIn URL
  </label>
  <div className="flex items-center">
  <input
    type="checkbox"
    id="no-social"
    className="mr-2"
    checked={!hasSocial}
    onChange={handleNoSocialCheck}
  />
  <label htmlFor="no-social" className="text-gray-700 text-sm">
    I do not have Instagram or LinkedIn
  </label>
</div>

  <input
    type="text"
    id="social-url"
    className="w-full px-4 py-2 border rounded-md text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
    value={socialUrl}
    onChange={handleSocialUrlChange}
    placeholder="Enter Instagram or LinkedIn URL"
  />
</div>


      {/* Buttons */}
      <div className="flex justify-between">
          <button
            type="button"
            onClick={() => (window.location.href = "/business")}
            className="bg-gray-500 text-white py-2 px-4 rounded-md hover:bg-gray-600 transition duration-200"
            // This goes back to the previous page
          >
            Back
          </button>
          <button
            type="button"
            onClick={() => (window.location.href = "/bankdetails")}
            className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
          >
            Next
          </button>
        </div>
    </div>
    </div>
  );
};

export default BusinessInfoForm;
