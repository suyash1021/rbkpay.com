// Import React and necessary hooks
import React, { useState } from "react";

const BusinessDocumentsForm = () => {
  
    const [hasDocuments, setHasDocuments] = useState(null);
  const [selectedOption, setSelectedOption] = useState("GSTIN");
  const [gstin, setGstin] = useState("");
  const [panNumber, setPanNumber] = useState("");
  const [panName, setPanName] = useState("");
  const [file, setFile] = useState(null);
  const [address, setAddress] = useState({
    line1: '',
    line2: '',
    city: '',
    state: '',
    zipcode: ''
  });

  const handleAddressChange = (e) => {
    const { name, value } = e.target;
    setAddress({
      ...address,
      [name]: value
    });
  };

  const handleFileUpload = (e) => {
    setFile(e.target.files[0]);
  };

  return (
    <div className="p-8 max-w-lg mx-auto bg-white shadow-md rounded-lg">
     <div>
      {/* Business Documents Section */}
      <h2 className="text-xl font-bold mb-4">Business Documents</h2>

      {/* Radio Buttons for GSTIN/IEC/No GSTIN or IEC */}
      <div className="mb-6">
        <label className="mr-4">
          <input
            type="radio"
            value="GSTIN"
            checked={selectedOption === "GSTIN"}
            onChange={() => setSelectedOption("GSTIN")}
            className="mr-2"
          />
          GSTIN
        </label>
        <label className="mr-4">
          <input
            type="radio"
            value="IEC"
            checked={selectedOption === "IEC"}
            onChange={() => setSelectedOption("IEC")}
            className="mr-2"
          />
          IEC
        </label>
        <label>
          <input
            type="radio"
            value="No GSTIN or IEC"
            checked={selectedOption === "No GSTIN or IEC"}
            onChange={() => setSelectedOption("No GSTIN or IEC")}
            className="mr-2"
          />
          I don't have GSTIN or IEC
        </label>
      </div>

      {/* Additional Document Requirements */}
      {selectedOption === "No GSTIN or IEC" && (
        <div className="mb-6">
          <h3 className="text-lg font-semibold">
            Do you have 3 of the 4 documents mentioned below?
          </h3>
          <ul className="list-disc ml-6 mb-4">
            <li>
              Certificate/license issued by the municipal authorities under the
              Shop and Establishment Act
            </li>
            <li>Udyam Certificate (all pages)</li>
            <li>
              Certificate/registration document issued by Sales Tax/Service
              Tax/Professional Tax authorities (within the last 12 months)
            </li>
            <li>
              Utility bills such as electricity, water, landline telephone bills, etc., 
              in the trade name of the business (within the last three months)
            </li>
          </ul>
          <div className="flex items-center mb-6">
            <label className="mr-4">
              <input
                type="radio"
                value="Yes"
                checked={hasDocuments === "Yes"}
                onChange={() => setHasDocuments("Yes")}
                className="mr-2"
              />
              Yes
            </label>
            <label>
              <input
                type="radio"
                value="No"
                checked={hasDocuments === "No"}
                onChange={() => setHasDocuments("No")}
                className="mr-2"
              />
              No
            </label>
          </div>

          {/* Permanent Address Section */}
          <h3 className="text-lg font-semibold">Permanent Address</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-sm font-medium mb-2">Line 1</label>
              <input
                type="text"
                name="line1"
                value={address.line1}
                onChange={handleAddressChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                placeholder="Enter address line 1"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Line 2</label>
              <input
                type="text"
                name="line2"
                value={address.line2}
                onChange={handleAddressChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                placeholder="Enter address line 2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">City</label>
              <input
                type="text"
                name="city"
                value={address.city}
                onChange={handleAddressChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                placeholder="Enter city"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">State/Province/Region</label>
              <input
                type="text"
                name="state"
                value={address.state}
                onChange={handleAddressChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                placeholder="Enter state"
              />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium mb-2">Zipcode</label>
              <input
                type="text"
                name="zipcode"
                value={address.zipcode}
                onChange={handleAddressChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                placeholder="Enter zipcode"
              />
            </div>
          </div>
        </div>
      )}

      {/* GSTIN Input */}
      {selectedOption === "GSTIN" && (
        <div className="mb-6">
          <label className="block text-sm font-medium mb-2">GSTIN</label>
          <input
            type="text"
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
            placeholder="Enter your GSTIN"
          />
        </div>
      )}
    </div>
      <div>
        {/* PAN Document Section */}
        <h2 className="text-xl font-bold mb-4 mt-8">PAN Document</h2>

        {/* PAN Number and Name on PAN Fields */}
        <div className="mb-6">
          <label className="block text-sm font-medium mb-2">PAN Number</label>
          <input
            type="text"
            value={panNumber}
            onChange={(e) => setPanNumber(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
            placeholder="Enter your PAN Number"
          />
        </div>
        <div className="mb-6">
          <label className="block text-sm font-medium mb-2">Name on PAN</label>
          <input
            type="text"
            value={panName}
            onChange={(e) => setPanName(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
            placeholder="Enter Name on PAN"
          />
        </div>

        {/* PAN File Upload */}
        <div className="mb-6">
          <label className="block text-sm font-medium mb-2">
            Upload Individual PAN
          </label>
          <div className="border-dashed border-2 border-gray-400 py-6 px-4 text-center rounded-md">
            <input
              type="file"
              onChange={handleFileUpload}
              className="hidden"
              id="panFileUpload"
            />
            <label
              htmlFor="panFileUpload"
              className="cursor-pointer text-blue-500 hover:underline"
            >
              Drag and drop here or click to upload the files
            </label>
            <p className="mt-2 text-sm">
              We accept files less than 10MB. Please ensure the file is in one
              of the following formats: PDF, JPG, JPEG, PNG.
            </p>
          </div>
        </div>

        {/* Back and Next Buttons */}
        <div className="flex justify-between">
          <button
            type="button"
            onClick={() => (window.location.href = "/contact")}
            className="bg-gray-500 text-white py-2 px-4 rounded-md hover:bg-gray-600 transition duration-200"
            // This goes back to the previous page
          >
            Back
          </button>
          <button
            type="button"
            onClick={() => (window.location.href = "/aboutbusiness")}
            className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default BusinessDocumentsForm;
