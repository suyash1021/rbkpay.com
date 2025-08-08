import React, { useState } from "react";

// ProgressBar Component using Tailwind CSS
const ProgressBar = ({ formType, setFormType }) => {
  const steps = [
    { id: "basic", label: "Basic Information" },
    { id: "documents", label: "Business Identifiers" },
    { id: "info", label: "About Your Business" },
    { id: "bank", label: "Bank Details" },
    { id: "declaration", label: "Summary and Declaration" },
  ];

  const getCurrentStepIndex = () =>
    steps.findIndex((step) => step.id === formType);

  return (
    <div className="flex justify-between items-center mt-24 w-full relative">
      {/* Add a continuous line behind all steps */}
      <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gray-300"></div>

      {steps.map((step, index) => (
        <div key={step.id} className="relative flex-1">
          <div className="flex flex-col items-center">
            {/* Step circle */}
            <div
              onClick={() => setFormType(step.id)} // Added onClick handler
              className={`cursor-pointer w-8 h-8 z-10 flex items-center justify-center rounded-full border-2 
              ${
                getCurrentStepIndex() >= index
                  ? "border-blue-500 bg-blue-500 text-white"
                  : "border-gray-300 bg-white text-gray-500"
              } transition duration-500 ease-in-out`}
            >
              {index + 1}
            </div>
            {/* Step label */}
            <span
              className={`text-xs mt-2 ${
                getCurrentStepIndex() >= index
                  ? "text-blue-500"
                  : "text-gray-500"
              }`}
            >
              {step.label}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

// Main Form Container Component
const FormContainer = () => {
  const [formType, setFormType] = useState("basic");
  const [formData, setFormData] = useState({
    email: "",
    businessType: "Individual / Freelancer",
    legalName: "",
    brandName: "",
    dba: "",
    isSameAsLegalName: false,
    selectedOption: "GSTIN",
    gstin: "",
    panNumber: "",
    panName: "",
    file: null,
    hasDocuments: null,
    address: {
      line1: "",
      line2: "",
      city: "",
      state: "",
      zipcode: "",
    },
    website: "www.prefill.com",
    socialUrl: "",
    hasSocial: true,
    hasWebsite: true,
    bankAccount: {
      accountNumber: "",
      ifsc: "",
      currency: "INR",
    },
  });

  const updateFormData = (newData) => {
    setFormData((prevData) => ({
      ...prevData,
      ...newData,
    }));
  };

  const renderForm = () => {
    switch (formType) {
      case "basic":
        return (
          <BusinessForm
            formData={formData}
            updateFormData={updateFormData}
            setFormType={setFormType}
          />
        );
      case "documents":
        return (
          <BusinessDocumentsForm
            formData={formData}
            updateFormData={updateFormData}
            setFormType={setFormType}
          />
        );
      case "info":
        return (
          <BusinessInfoForm
            formData={formData}
            updateFormData={updateFormData}
            setFormType={setFormType}
          />
        );
      case "bank":
        return (
          <BankAccountForm
            formData={formData}
            updateFormData={updateFormData}
            setFormType={setFormType}
          />
        );
      case "declaration":
        return (
          <DeclarationForm
            formData={formData}
            updateFormData={updateFormData}
            setFormType={setFormType}
          />
        );
      default:
        return <BusinessForm setFormType={setFormType} />;
    }
  };

  return (
    <div>
      {/* Progress Bar */}
      <ProgressBar formType={formType} setFormType={setFormType} />

      {/* Render the current form */}
      <div>{renderForm()}</div>
    </div>
  );
};
export default FormContainer;

// First Form Component: BusinessForm
const BusinessForm = ({ formData, updateFormData, setFormType }) => {
  const handleEmailChange = (e) => {
    updateFormData({ email: e.target.value });
  };

  const handleBusinessTypeChange = (e) => {
    updateFormData({ businessType: e.target.value });
  };

  const handleLegalNameChange = (e) => {
    updateFormData({ legalName: e.target.value });
  };

  const handleBrandNameChange = (e) => {
    updateFormData({ brandName: e.target.value });
  };

  const handleDbaChange = (e) => {
    updateFormData({ dba: e.target.value });
  };

  const handleIsSameAsLegalNameChange = (e) => {
    updateFormData({ isSameAsLegalName: e.target.checked });
    if (e.target.checked) {
      updateFormData({ brandName: formData.legalName });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormType("documents");
  };

  return (
    <div className="max-w-lg mx-auto bg-white mb-10 p-12 mt-20 border rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-4">Let's start with basics!</h2>
      <form onSubmit={handleSubmit}>
        {/* Email Input */}
        <div className="mb-4">
          <label htmlFor="email" className="block font-medium text-black">
            Email
          </label>
          <input
            type="email"
            id="email"
            className={`mt-1 p-2 w-full border rounded ${
              !formData.email.includes("@") ? "border-red-500" : ""
            }`}
            value={formData.email}
            onChange={handleEmailChange}
            placeholder="Enter your email"
            required
          />
          {!formData.email.includes("@") && (
            <p className="text-red-500 text-sm">Email ID is invalid</p>
          )}
        </div>

        {/* Business Type */}
        <div className="mb-4">
          <label
            htmlFor="businessType"
            className="block font-medium text-black"
          >
            Business Type
          </label>
          <select
            id="businessType"
            className="mt-1 p-2 w-full border rounded"
            value={formData.businessType}
            onChange={handleBusinessTypeChange}
          >
            <option>Individual / Freelancer</option>
            <option>Company / Organization</option>
            <option>Limited Liability Partnership</option>
            <option>Partnership</option>
            <option>Sole Proprietorship</option>
          </select>
        </div>

        {/* Business Legal Name */}
        <div className="mb-4">
          <label htmlFor="legalName" className="block font-medium text-black">
            Business Legal Name
          </label>
          <input
            type="text"
            id="legalName"
            className="mt-1 p-2 w-full border rounded"
            value={formData.legalName}
            onChange={handleLegalNameChange}
            placeholder="Enter full legal name"
            required
          />
          {!formData.legalName && (
            <p className="text-red-500 text-sm">
              Business Legal Name is mandatory
            </p>
          )}
        </div>

        {/* Brand Name */}
        <div className="mb-4">
          <label htmlFor="brandName" className="block font-medium text-black">
            Brand Name (Optional)
          </label>
          <div className="flex items-center">
            <input
              type="checkbox"
              id="sameAsLegalName"
              className="mr-2"
              checked={formData.isSameAsLegalName}
              onChange={handleIsSameAsLegalNameChange}
            />
            <label htmlFor="sameAsLegalName" className="text-gray-700">
              Same as above
            </label>
          </div>
          <input
            type="text"
            id="brandName"
            className="mt-1 p-2 w-full border rounded"
            value={
              formData.isSameAsLegalName
                ? formData.legalName
                : formData.brandName
            }
            onChange={handleBrandNameChange}
            disabled={formData.isSameAsLegalName}
            placeholder="Enter brand name"
          />
        </div>

        {/* DBA (Doing Business As) */}
        <div className="mb-4">
          <label htmlFor="dba" className="block font-medium text-black">
            DBA (Doing Business As)
          </label>
          <input
            type="text"
            id="dba"
            className="mt-1 p-2 w-full border rounded"
            value={formData.dba}
            onChange={handleDbaChange}
            placeholder="Enter DBA"
          />
        </div>

        {/* Buttons */}
        <div className="flex justify-between">
          <button
            type="button"
            className="px-4 py-2 bg-gray-300 rounded-md hover:bg-gray-400"
          >
            Back
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
          >
            Next
          </button>
        </div>
      </form>
    </div>
  );
};
const BusinessDocumentsForm = ({ formData, updateFormData, setFormType }) => {
  const handleSelectedOptionChange = (e) => {
    updateFormData({ selectedOption: e.target.value });
  };

  const handleGstinChange = (e) => {
    updateFormData({ gstin: e.target.value });
  };

  const handleIecChange = (e) => {
    updateFormData({ iecNumber: e.target.value });
  };

  const handlePanNumberChange = (e) => {
    updateFormData({ panNumber: e.target.value });
  };

  const handlePanNameChange = (e) => {
    updateFormData({ panName: e.target.value });
  };

  const handleAddressChange = (e) => {
    const { name, value } = e.target;
    updateFormData({
      address: {
        ...formData.address,
        [name]: value,
      },
    });
  };

  const handleHasDocumentsChange = (value) => {
    updateFormData({ hasDocuments: value });
  };

  const handleGstinFileUpload = (e) => {
    const file = e.target.files[0];
    updateFormData({ gstinFile: file });
  };

  const [selectedFile, setSelectedFile] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setSelectedFile(file);
  };

  const handleIecFileUpload = (e) => {
    const file = e.target.files[0];
    updateFormData({ iecFile: file });
  };

  return (
    <div className="p-8 max-w-lg mx-auto mt-20 mb-10 border bg-white shadow-md rounded-lg">
      <h2 className="text-xl font-bold mb-4">Business Documents</h2>
      <div className="mb-6">
        <label className="mr-4 font-medium text-black">
          <input
            type="radio"
            value="GSTIN"
            checked={formData.selectedOption === "GSTIN"}
            onChange={handleSelectedOptionChange}
            className="mr-2 "
          />
          GSTIN
        </label>
        <label className="mr-4 font-medium text-black">
          <input
            type="radio"
            value="IEC"
            checked={formData.selectedOption === "IEC"}
            onChange={handleSelectedOptionChange}
            className="mr-2"
          />
          IEC
        </label>
        <label className="font-medium text-black">
          <input
            type="radio"
            value="No GSTIN or IEC"
            checked={formData.selectedOption === "No GSTIN or IEC"}
            onChange={handleSelectedOptionChange}
            className="mr-2 "
          />
          I don't have GSTIN or IEC
        </label>
      </div>

      {formData.selectedOption === "GSTIN" && (
        <div className="mb-6">
          <label className="block font-medium text-black mb-2">GSTIN</label>
          <input
            type="text"
            value={formData.gstin}
            onChange={handleGstinChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
            placeholder="Enter your GSTIN"
          />
          {/* Upload GSTIN Certificate */}
          <div className="mt-4">
            <label className="block font-medium text-black mb-2">
              Upload GSTIN Certificate
            </label>

            <div className="border-2 border-dashed border-gray-300 rounded-md p-6 text-center">
              <input
                type="file"
                id="gstin-upload"
                onChange={handleGstinFileUpload}
                className="hidden"
              />
              <label
                htmlFor="gstin-upload"
                className="cursor-pointer inline-flex items-center justify-center px-4 py-2 border-blue-500 hover:border-blue-50 rounded-md shadow-sm text-sm font-medium text-blue-500 hover:text-white bg-white border hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 mr-2"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a1 1 0 01-1-1V4.414L4.293 9.707a1 1 0 01-1.414-1.414l6-6a1 1 0 011.414 0l6 6a1 1 0 01-1.414 1.414L11 4.414V17a1 1 0 01-1 1z"
                    clipRule="evenodd"
                  />
                </svg>
                Upload
              </label>
              <p className="text-sm text-gray-500 mt-2">
                Drag and drop here or click to upload the files
              </p>
              <p className="text-sm text-gray-500">
                We accept files less than 10MB. Please ensure the file is in one
                of the following formats: <strong>PDF, JPG, JPEG, PNG.</strong>
              </p>
            </div>

            {formData.gstinFile && (
              <p className="text-sm text-gray-600 mt-2">
                Uploaded file: {formData.gstinFile.name}
              </p>
            )}
          </div>
        </div>
      )}

      {formData.selectedOption === "IEC" && (
        <div className="mb-6">
          <label className="block font-medium text-black mb-2">
            IEC Number
          </label>
          <input
            type="text"
            value={formData.iecNumber}
            onChange={handleIecChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
            placeholder="Enter your IEC Number"
          />
          {/* Upload IEC Certificate */}
          <div className="mt-4">
            <label className="block font-medium text-black mb-2">
              Upload IEC Certificate
            </label>

            <div className="border-2 border-dashed border-gray-300 rounded-md p-6 text-center">
              <input
                type="file"
                id="iec-upload"
                onChange={handleIecFileUpload}
                className="hidden"
              />
              <label
                htmlFor="iec-upload"
                className="cursor-pointer inline-flex items-center justify-center px-4 py-2 border-blue-500 hover:border-blue-50 rounded-md shadow-sm text-sm font-medium text-blue-500 hover:text-white bg-white border hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 mr-2"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a1 1 0 01-1-1V4.414L4.293 9.707a1 1 0 01-1.414-1.414l6-6a1 1 0 011.414 0l6 6a1 1 0 01-1.414 1.414L11 4.414V17a1 1 0 01-1 1z"
                    clipRule="evenodd"
                  />
                </svg>
                Upload
              </label>
              <p className="text-sm text-gray-500 mt-2">
                Drag and drop here or click to upload the files
              </p>
              <p className="text-sm text-gray-500">
                We accept files less than 10MB. Please ensure the file is in one
                of the following formats: <strong>PDF, JPG, JPEG, PNG.</strong>
              </p>
            </div>

            {formData.iecFile && (
              <p className="text-sm text-gray-600 mt-2">
                Uploaded file: {formData.iecFile.name}
              </p>
            )}
          </div>
        </div>
      )}

      {formData.selectedOption === "No GSTIN or IEC" && (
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
              Utility bills such as electricity, water, landline telephone
              bills, etc.
            </li>
          </ul>
          <div className="flex items-center mb-6">
            <label className="mr-4 font-medium text-black">
              <input
                type="radio"
                value="Yes"
                checked={formData.hasDocuments === "Yes"}
                onChange={() => handleHasDocumentsChange("Yes")}
                className="mr-2"
              />
              Yes
            </label>
            <label className="font-medium text-black">
              <input
                type="radio"
                value="No"
                checked={formData.hasDocuments === "No"}
                onChange={() => handleHasDocumentsChange("No")}
                className="mr-2"
              />
              No
            </label>
          </div>

          {formData.hasDocuments === "No" && (
            <>
              <h3 className="text-xl font-medium">Permanent Address</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="block font-medium text-black mb-2">
                    Line 1
                  </label>
                  <input
                    type="text"
                    name="line1"
                    value={formData.address.line1}
                    onChange={handleAddressChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    placeholder="Enter address line 1"
                  />
                </div>
                <div>
                  <label className="block font-medium text-black mb-2">
                    Line 2
                  </label>
                  <input
                    type="text"
                    name="line2"
                    value={formData.address.line2}
                    onChange={handleAddressChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    placeholder="Enter address line 2"
                  />
                </div>
                <div>
                  <label className="block font-medium text-black mb-2">
                    City
                  </label>
                  <input
                    type="text"
                    name="city"
                    value={formData.address.city}
                    onChange={handleAddressChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    placeholder="Enter city"
                  />
                </div>
                <div>
                  <label className="block font-medium text-black mb-2">
                    State/Province/Region
                  </label>
                  <input
                    type="text"
                    name="state"
                    value={formData.address.state}
                    onChange={handleAddressChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    placeholder="Enter state"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block font-medium text-black mb-2">
                    Zipcode
                  </label>
                  <input
                    type="text"
                    name="zipcode"
                    value={formData.address.zipcode}
                    onChange={handleAddressChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    placeholder="Enter zipcode"
                  />
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {/* PAN Document Section */}
      <div className="border-gray-300 rounded border p-4 ">
        <h2 className="text-xl font-bold mb-4 mt-2">PAN Document</h2>
        <div className="mb-6">
          <label className="block font-medium text-black mb-2">
            PAN Number
          </label>
          <input
            type="text"
            value={formData.panNumber}
            onChange={handlePanNumberChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
            placeholder="Enter your PAN Number"
          />
        </div>
        <div className="mb-6">
          <label className="block font-medium text-black mb-2">
            Name on PAN
          </label>
          <input
            type="text"
            value={formData.panName}
            onChange={handlePanNameChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
            placeholder="Enter Name on PAN"
          />
        </div>
        {/* Upload PAN Document */}
        <div className="mt-4">
          <label className="block font-medium text-black mb-2">
            Upload Individual PAN
          </label>

          <div className="border-2 border-dashed border-gray-300 rounded-md p-6 text-center">
            <input
              type="file"
              id="file-upload"
              onChange={handleFileChange}
              className="hidden"
            />
            <label
              htmlFor="file-upload"
              className="cursor-pointer inline-flex items-center justify-center px-4 py-2 border-blue-500 hover:border-blue-50 rounded-md shadow-sm text-sm font-medium text-blue-500 hover:text-white bg-white border hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 mr-2"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a1 1 0 01-1-1V4.414L4.293 9.707a1 1 0 01-1.414-1.414l6-6a1 1 0 011.414 0l6 6a1 1 0 01-1.414 1.414L11 4.414V17a1 1 0 01-1 1z"
                  clipRule="evenodd"
                />
              </svg>
              Upload
            </label>
            <p className="text-sm text-gray-500 mt-2">
              Drag and drop here or click to upload the files
            </p>
            <p className="text-sm text-gray-500">
              We accept files less than 10MB. Please ensure the file is in one
              of the following formats: <strong>PDF, JPG, JPEG, PNG.</strong>
            </p>
          </div>

          {selectedFile && (
            <p className="text-sm text-gray-600 mt-2">
              Uploaded file: {selectedFile.name}
            </p>
          )}
        </div>
      </div>
      {/* Buttons */}
      <div className="flex mt-10 justify-between">
        <button
          type="button"
          onClick={() => setFormType("basic")}
          className="bg-gray-500 text-white py-2 px-4 rounded-md hover:bg-gray-600 transition duration-200"
        >
          Back
        </button>
        <button
          type="button"
          onClick={() => setFormType("info")}
          className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
        >
          Next
        </button>
      </div>
    </div>
  );
};
const BusinessInfoForm = ({ formData, updateFormData, setFormType }) => {
  const handleWebsiteChange = (e) => {
    updateFormData({ website: e.target.value });
  };

  const handleSocialUrlChange = (e) => {
    updateFormData({ socialUrl: e.target.value });
  };

  const handleNoSocialCheck = () => {
    updateFormData({ hasSocial: !formData.hasSocial, socialUrl: "" });
  };

  const handleNoWebsiteCheck = () => {
    updateFormData({ hasWebsite: !formData.hasWebsite, website: "" });
  };

  const handleProductLinkChange = (e) => {
    updateFormData({ productLink: e.target.value });
  };

  const handleNoProductLinkCheck = () => {
    updateFormData({
      hasProductLink: !formData.hasProductLink,
      productLink: "",
    });
  };

  return (
    <div className="max-w-lg mx-auto p-6 mt-20 mb-10 border bg-white shadow-lg rounded-lg">
      <div className="mb-6">
        <label
          className="block text-xl font-bold text-black mb-2"
          htmlFor="connected-user"
        >
          Connected User Name
        </label>
        <div className="bg-blue-100 p-3 rounded-md text-gray-700">Trading</div>
      </div>

      <div className="mb-6">
        <label className="block font-medium text-black mb-2">
          Tell us more about the business
        </label>
        <p className="text-sm text-gray-600 mb-4">
          Describe the business offerings and share your online profile.
        </p>
      </div>

      <div className="mb-6">
        <label className="block font-medium text-black mb-2" htmlFor="website">
          Website URL
        </label>
        <input
          type="text"
          id="website"
          className="w-full px-4 py-2 border rounded-md text-gray-700 focus:outline-none focus:ring-2 focus:ring-black"
          value={formData.website}
          onChange={handleWebsiteChange}
          disabled={!formData.hasWebsite}
        />
        <div className="flex items-center">
          <input
            type="checkbox"
            id="no-website"
            className="mr-2"
            checked={!formData.hasWebsite}
            onChange={handleNoWebsiteCheck}
          />
          <label htmlFor="no-website" className="text-gray-700 text-sm">
            I do not have a website
          </label>
        </div>
      </div>

      <div className="mb-6">
        <label
          className="block font-medium text-black mb-2"
          htmlFor="social-url"
        >
          Instagram or LinkedIn URL
        </label>
        <input
          type="text"
          id="social-url"
          className="w-full px-4 py-2 border rounded-md text-gray-700 focus:outline-none focus:ring-2 focus:ring-black"
          value={formData.socialUrl}
          onChange={handleSocialUrlChange}
          placeholder="Enter Instagram or LinkedIn URL"
        />
        <div className="flex items-center">
          <input
            type="checkbox"
            id="no-social"
            className="mr-2"
            checked={!formData.hasSocial}
            onChange={handleNoSocialCheck}
          />
          <label htmlFor="no-social" className="text-gray-700 text-sm">
            I do not have Instagram or LinkedIn
          </label>
        </div>
      </div>

      {/* New Product Purchase Link Section */}
      <div className="mb-6">
        <label
          className="block font-medium text-black mb-2"
          htmlFor="product-link"
        >
          Product Purchase Link
        </label>
        <input
          type="text"
          id="product-link"
          className="w-full px-4 py-2 border rounded-md text-gray-700 focus:outline-none focus:ring-2 focus:ring-black"
          value={formData.productLink}
          onChange={handleProductLinkChange}
          placeholder="Enter Product Purchase Link"
          disabled={!formData.hasProductLink}
        />
        <div className="flex items-center">
          <input
            type="checkbox"
            id="no-product-link"
            className="mr-2"
            checked={!formData.hasProductLink}
            onChange={handleNoProductLinkCheck}
          />
          <label htmlFor="no-product-link" className="text-gray-700 text-sm">
            I do not have a product purchase link
          </label>
        </div>
      </div>

      {/* Back and Next Buttons */}
      <div className="flex justify-between">
        <button
          type="button"
          onClick={() => setFormType("documents")}
          className="bg-gray-500 text-white py-2 px-4 rounded-md hover:bg-gray-600 transition duration-200"
        >
          Back
        </button>
        <button
          type="button"
          onClick={() => setFormType("bank")}
          className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
        >
          Next
        </button>
      </div>
    </div>
  );
};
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
    if (
      formData.bankAccount.accountNumber !==
      formData.bankAccount.reenterAccountNumber
    ) {
      newErrors.reenterAccountNumber = "Account numbers do not match";
    }
    if (formData.bankAccount.currency === "INR" && !formData.bankAccount.ifsc) {
      newErrors.ifsc = "IFSC code is required";
    }
    if (formData.bankAccount.currency === "USD" && !formData.bankAccount.bic) {
      newErrors.bic = "BIC code is required";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const handleBankStatementUpload = (e) => {
    const file = e.target.files[0];
    updateFormData({
      ...formData,
      bankStatementFile: file,
    });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      console.log("Bank Account Details:", formData.bankAccount);
    }
  };

  return (
    <div className="w-full flex items-center justify-center mt-20 mb-10 bg-gray-50">
      <div className="w-full max-w-md p-6 space-y-4 bg-white border shadow-md rounded-lg">
        <h2 className="text-xl font-bold text-black">Add Bank Account</h2>
        <p className="text-sm text-gray-500">
          Add the bank account to receive payouts.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Currency Selection */}
          <div>
            <label className="block text-md font-medium text-black">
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
                <span className="ml-2 font-medium text-black">INR</span>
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
                <span className="ml-2 font-medium text-black">USD (EEFC)</span>
              </label>
            </div>
          </div>

          {/* Common Fields for INR and USD */}
          <div>
            <label
              htmlFor="holderName"
              className="block text-md font-medium text-black"
            >
              Bank Account Holder Name
            </label>
            <input
              type="text"
              name="holderName"
              value={formData.bankAccount.holderName}
              onChange={handleBankAccountChange}
              placeholder="Enter Name"
              className="mt-1 p-2 w-full border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
            />
            {errors.holderName && (
              <p className="text-red-500 text-sm mt-1">{errors.holderName}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="accountNumber"
              className="block text-md font-medium text-black"
            >
              Bank Account Number
            </label>
            <input
              type="text"
              name="accountNumber"
              value={formData.bankAccount.accountNumber}
              onChange={handleBankAccountChange}
              placeholder="Enter Bank Account Number"
              className="mt-1 p-2 w-full border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
            />
            {errors.accountNumber && (
              <p className="text-red-500 text-sm mt-1">
                {errors.accountNumber}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="reenterAccountNumber"
              className="block text-md font-medium text-black"
            >
              Re-enter Account Number
            </label>
            <input
              type="text"
              name="reenterAccountNumber"
              value={formData.bankAccount.reenterAccountNumber}
              onChange={handleBankAccountChange}
              placeholder="Re-enter Bank Account Number"
              className="mt-1 p-2 w-full border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
            />
            {errors.reenterAccountNumber && (
              <p className="text-red-500 text-sm mt-1">
                {errors.reenterAccountNumber}
              </p>
            )}
          </div>

          {/* Conditional Fields for INR */}
          {formData.bankAccount.currency === "INR" && (
            <div>
              <label
                htmlFor="ifsc"
                className="block text-sm font-medium text-gray-700"
              >
                IFSC Code
              </label>
              <input
                type="text"
                name="ifsc"
                value={formData.bankAccount.ifsc}
                onChange={handleBankAccountChange}
                placeholder="Enter IFSC code"
                className="mt-1 p-2 w-full border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
              />
              {errors.ifsc && (
                <p className="text-red-500 text-sm mt-1">{errors.ifsc}</p>
              )}
            </div>
          )}

          {/* Conditional Fields for USD */}
          {formData.bankAccount.currency === "USD" && (
            <>
              <div>
                <label
                  htmlFor="bic"
                  className="block text-md font-medium text-black"
                >
                  BIC Code
                </label>
                <input
                  type="text"
                  name="bic"
                  value={formData.bankAccount.bic}
                  onChange={handleBankAccountChange}
                  placeholder="Enter BIC code"
                  className="mt-1 p-2 w-full border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                />
                {errors.bic && (
                  <p className="text-red-500 text-sm mt-1">{errors.bic}</p>
                )}
              </div>

              <div className="mt-4">
                <label className="block text-md font-medium text-black mb-2">
                  Upload Bank Statement
                </label>

                <div className="border-2 border-dashed border-gray-300 rounded-md p-6 text-center">
                  <input
                    type="file"
                    id="bank-statement-upload"
                    onChange={handleBankStatementUpload}
                    className="hidden"
                  />
                  <label
                    htmlFor="bank-statement-upload"
                    className="cursor-pointer inline-flex items-center justify-center px-4 py-2 border-blue-500 hover:border-blue-50 rounded-md shadow-sm text-sm font-medium text-blue-500 hover:text-white bg-white border hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 mr-2"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a1 1 0 01-1-1V4.414L4.293 9.707a1 1 0 01-1.414-1.414l6-6a1 1 0 011.414 0l6 6a1 1 0 01-1.414 1.414L11 4.414V17a1 1 0 01-1 1z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Upload
                  </label>
                  <p className="text-sm text-gray-500 mt-2">
                    Drag and drop here or click to upload the files
                  </p>
                  <p className="text-sm text-gray-500">
                    We accept files less than 10MB. Please ensure the file is in
                    one of the following formats:{" "}
                    <strong>PDF, JPG, JPEG, PNG.</strong>
                  </p>
                </div>

                {formData.bankStatementFile && (
                  <p className="text-sm text-gray-600 mt-2">
                    Uploaded file: {formData.bankStatementFile.name}
                  </p>
                )}
              </div>
            </>
          )}

          {/* Submit Section */}
          <div className="flex justify-between">
            <button
              type="button"
              onClick={() => setFormType("info")}
              className="bg-gray-500 text-white py-2 px-4 rounded-md hover:bg-gray-600 transition duration-200"
            >
              Back
            </button>
            <button
              type="button"
              onClick={() => setFormType("declaration")}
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
const DeclarationForm = ({ formData, updateFormData, setFormType }) => {
  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;
    updateFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.declarationAccepted) {
      alert("Declaration form submitted");
    } else {
      alert("Please accept the declaration to proceed.");
    }
  };

  return (
    <div className="p-6 max-w-md mx-auto border bg-white mt-20 mb-10 shadow-md rounded-lg">
      <h1 className="text-xl font-bold mb-4">Business Declaration Form</h1>

      {/* GSTIN Field */}
      <div className="mb-4">
        <label className="block text-md font-medium text-black mb-1">
          GSTIN
        </label>
        <input
          type="text"
          name="gstin"
          value={formData.gstin}
          onChange={handleChange}
          className="w-full p-2 border border-gray-300 rounded-md"
          placeholder="Enter your GST number"
        />
      </div>

      {/* PAN Document Field */}
      <div className="mb-4">
        <label className="block text-md font-medium text-black mb-1">
          PAN Document
        </label>
        <input
          type="text"
          name="panName"
          value={formData.panName}
          onChange={handleChange}
          className="w-full p-2 border border-gray-300 rounded-md"
          placeholder="Enter PAN Holder Name"
        />
        <input
          type="text"
          name="panNumber"
          value={formData.panNumber}
          onChange={handleChange}
          className="w-full p-2 border border-gray-300 rounded-md mt-2"
          placeholder="Enter PAN Number"
        />
      </div>

      {/* About Your Business Field */}
      <div className="mb-4">
        <label className="block text-md font-medium text-black mb-1">
          About Your Business
        </label>
        <textarea
          name="businessInfo"
          value={formData.businessInfo}
          onChange={handleChange}
          className="w-full p-2 border border-gray-300 rounded-md"
          placeholder="Describe what the business does"
        />
      </div>

      {/* Bank Details Section */}
      <div className="mb-4">
        <label className="block text-md font-medium text-black mb-1">
          INR Bank Account
        </label>
        <input
          type="text"
          name="bankAccountName"
          value={formData.bankAccountName}
          onChange={handleChange}
          className="w-full p-2 border border-gray-300 rounded-md"
          placeholder="Prefilled Name"
        />
        <input
          type="text"
          name="bankAccountNumber"
          value={formData.bankAccountNumber}
          onChange={handleChange}
          className="w-full p-2 border border-gray-300 rounded-md mt-2"
          placeholder="Bank Account Number"
        />
        <input
          type="text"
          name="ifscCode"
          value={formData.ifscCode}
          onChange={handleChange}
          className="w-full p-2 border border-gray-300 rounded-md mt-2"
          placeholder="IFSC Code"
        />
        <input
          type="text"
          name="currency"
          value={formData.currency}
          onChange={handleChange}
          className="w-full p-2 border border-gray-300 rounded-md mt-2"
          placeholder="Currency (e.g. INR)"
        />
      </div>

      {/* Fees Section */}
      <div className="mb-4">
        <label className="block text-md font-medium text-black mb-1">
          Fees
        </label>
        <p className="text-gray-600">
          You can view and edit Payout and FX in the Currency and Fees tab.
        </p>
      </div>

      {/* Declaration Section */}
      <div className="mb-4">
        <label className="block text-md font-medium text-black mb-1">
          Declaration
        </label>
        <p className="text-gray-600 mb-2">
          By submitting this form, you certify that the information provided is
          complete and correct. You also confirm that the connected user has
          agreed to the{" "}
          <a href="#" className="text-blue-600 underline">
            Connected User Terms of Use
          </a>
          .
        </p>
        <input
          type="checkbox"
          name="declarationAccepted"
          checked={formData.declarationAccepted}
          onChange={handleChange}
          className="mr-2"
        />
        <span className="text-md font-medium text-black">
          I accept the declaration.
        </span>
      </div>

      {/* Buttons */}
      <div className="flex justify-between">
        <button
          type="button"
          onClick={() => setFormType("bank")}
          className="bg-gray-500 text-white py-2 px-4 rounded-md hover:bg-gray-600 transition duration-200"
        >
          Back
        </button>
        <button
          type="submit"
          onClick={handleSubmit}
          className="bg-blue-500 text-white px-4 py-2 rounded-md"
          disabled={!formData.declarationAccepted}
        >
          Activate Account
        </button>
      </div>
    </div>
  );
};
