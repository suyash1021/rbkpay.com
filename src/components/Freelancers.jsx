import React, { useState } from "react";

const platformData = {
  Toptal: {
    title: "How to link your RBK Pay account to Toptal",
    loginLink: "https://www.toptal.com/login",
    icon: "/toptal.webp",
    images: [
      "/step1.png",
      "/step2.png",
      "/step3.png",
      "/step4.png",
      "/step5.png",
    ],
    steps: [
      "Login to your account",
      "Select ‘United States’ and ‘USD’",
      "Select “Bank account”Click “Continue”",
      "Enter your Local USD account details Click “Continue”",
      "Get notified as soon as your payment is received in your international account",
    ],
    paymentInfo: (
      <>
        <h2 className="xl:text-2xl lg:text-2xl text-xl font-bold mb-3">Receive payments via Toptal</h2>
        <div className="border border-slate-300 rounded-lg p-4 bg-gray-100">
          <div className="xl:flex lg:flex xl:justify-between lg:justify-between">
            <div>
              <p className="text-xl font-bold">Local USD account</p>
              <div className="flex mt-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                  className="size-6 text-blue-600    "
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                  />
                </svg>
                <p className="ml-1">Linked to your India account</p>
              </div>

              <div className="xl:flex lg:flex">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                  className="size-6 text-blue-600    "
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                  />
                </svg>
                <p className="ml-1">No compliance overhead</p>
              </div>
            </div>

            <div className="bg-white xl:flex space-x-20 px-5 py-5 text-sm">
              <div>
                <div className="mb-4">
                  <h1 className="text-slate-400 font-semibold">
                    Payment method
                  </h1>
                  <p>ACH</p>
                </div>

                <div className="mb-4">
                  <h1 className="text-slate-400 font-semibold">Account type</h1>
                  <p>Business checking account</p>
                </div>

                <div className="mb-4">
                  <h1 className="text-slate-400 font-semibold">
                    Account holder name
                  </h1>
                  <p>RBK PAYMENTS LIMITED</p>
                </div>
              </div>

              <div>
                <div className="mb-4">
                  <h1 className="text-slate-400 font-semibold">
                    Account number
                  </h1>
                  <p className="opacity-10">00000</p>
                </div>

                <div className="mb-4">
                  <h1 className="text-slate-400 font-semibold">Bank name</h1>
                  <p className="opacity-10">abc</p>
                </div>
              </div>
              <div>
                <div className="mb-4">
                  <h1 className="text-slate-400 font-semibold">
                    ACH routing number
                  </h1>
                  <p className="opacity-10">abc</p>
                </div>

                <div className="mb-4">
                  <h1 className="text-slate-400 font-semibold">
                    Beneficiary address
                  </h1>
                  <p className="opacity-10">abc</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </>
    ),
  },
  Freelancer: {
    title: "How to link your RBK Pay account to Freelancer",
    loginLink: "https://www.freelancer.com/login",
    icon: "/freelancer-icon.webp",
    images: [
      "/Freelancerstep1.png",
      "/Freelancerstep2.png",
      "/Freelancerstep3.png",
      "/Freelancerstep4.png",
      "/Freelancerstep5.png",
      "/Freelancerstep6.png",
    ],
    steps: [
      "Login to Freelancer",
      "Go to your profile Click ‘Withdraw funds’",
      " Click ‘Express Withdrawal’",
      "Select ‘United States’ and ‘Withdraw amount’",
      "Enter your Local USD account details Click ‘Withdraw fund’",
      "Get notified as soon as your payment is received in your international account",
    ],
    paymentInfo: (
      <>
        <h2 className="xl:text-2xl lg:text-2xl text-xl font-bold mb-3">
          Receive payments via Freelancer
        </h2>
        <div className="border border-slate-300 rounded-lg p-4 bg-gray-100">
          <div className="xl:flex xl:justify-between lg:flex lg:justify-between">
            <div>
              <p className="text-xl font-bold">Local USD account</p>
              <div className="flex mt-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                  className="size-6 text-blue-600    "
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                  />
                </svg>
                <p className="ml-1">Freelancer.com fee waived</p>
              </div>

              <div className="flex">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                  className="size-6 text-blue-600    "
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                  />
                </svg>
                <p className="ml-1">Linked to your India account</p>
              </div>

              <div className="flex">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                  className="size-6 text-blue-600    "
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                  />
                </svg>
                <p className="ml-1">No compliance overhead</p>
              </div>
            </div>

            <div className="bg-white xl:flex xl:space-x-20 lg:flex lg:space-x-20 px-5 py-5 text-sm">
              <div>
                <div className="mb-4">
                  <h1 className="text-slate-400 font-semibold">
                    Payment method
                  </h1>
                  <p>ACH</p>
                </div>

                <div className="mb-4">
                  <h1 className="text-slate-400 font-semibold">Account type</h1>
                  <p>Business checking account</p>
                </div>

                <div className="mb-4">
                  <h1 className="text-slate-400 font-semibold">
                    Account holder name
                  </h1>
                  <p>RBK PAYMENTS LIMITED</p>
                </div>
              </div>

              <div>
                <div className="mb-4">
                  <h1 className="text-slate-400 font-semibold">
                    Account number
                  </h1>
                  <p className="opacity-10">00000</p>
                </div>

                <div className="mb-4">
                  <h1 className="text-slate-400 font-semibold">Bank name</h1>
                  <p className="opacity-10">abc</p>
                </div>
              </div>
              <div>
                <div className="mb-4">
                  <h1 className="text-slate-400 font-semibold">
                    ACH routing number
                  </h1>
                  <p className="opacity-10">abc</p>
                </div>

                <div className="mb-4">
                  <h1 className="text-slate-400 font-semibold">
                    Beneficiary address
                  </h1>
                  <p className="opacity-10">abc</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </>
    ),
  },
  Upwork: {
    title: "How to link your RBK Pay account to Upwork",
    loginLink: "https://www.upwork.com/ab/account-security/login",
    icon: "/upwork-icon.webp",
    images: [
      "/Upworkstep1.png",
      "/Upworkstep2.png",
      "/Upworkstep3.png",
      "/Upworkstep4.png",
      "/Upworkstep5.png",
      "/Upworkstep6.png",
      "/Upworkstep7.png",
      "/Upworkstep8.png",
    ],
    steps: [
      "Login to Upwork",
      "Go to your profile Click ‘Settings’",
      "In settings go to ‘Get Paid’ tab Click ‘Add a method’",
      "Select ‘Direct to U.S Bank (USD)’",
      "Enter your Local USD account details Click ‘Add bank account’",
      "You will be asked to set up withdrawal schedule.You may skip or fill in the details",
      "Enable ‘checkbox’Click ‘Save changes’",
      "Get notified as soon as your payment is received in your international account",
    ],
    paymentInfo: (
      <>
        <h2 className="xl:text-2xl lg:text-2xl text-xl font-bold mb-3">Receive payments via Upwork</h2>
        <div className="border border-slate-300 rounded-lg p-4 bg-gray-100">
          <div className="xl:flex xl:justify-between lg:flex lg:justify-between">
            <div>
              <p className="text-xl font-bold">Local USD account</p>
              <div className="flex mt-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                  className="size-6 text-blue-600    "
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                  />
                </svg>
                <p className="ml-1"> Upwork fee waived</p>
              </div>

              <div className="flex">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                  className="size-6 text-blue-600    "
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                  />
                </svg>
                <p className="ml-1">Linked to your India account</p>
              </div>
              <div className="flex">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                  className="size-6 text-blue-600    "
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                  />
                </svg>
                <p className="ml-1">No compliance overhead</p>
              </div>
            </div>

            <div className="bg-white xl:flex xl:space-x-20 lg:flex lg:space-x-20 px-5 py-5 text-sm">
              <div>
                <div className="mb-4">
                  <h1 className="text-slate-400 font-semibold">
                    Payment method
                  </h1>
                  <p>ACH</p>
                </div>

                <div className="mb-4">
                  <h1 className="text-slate-400 font-semibold">Account type</h1>
                  <p>Business checking account</p>
                </div>

                <div className="mb-4">
                  <h1 className="text-slate-400 font-semibold">
                    Account holder name
                  </h1>
                  <p>RBK PAYMENTS LIMITED</p>
                </div>
              </div>

              <div>
                <div className="mb-4">
                  <h1 className="text-slate-400 font-semibold">
                    Account number
                  </h1>
                  <p className="opacity-10">00000</p>
                </div>

                <div className="mb-4">
                  <h1 className="text-slate-400 font-semibold">Bank name</h1>
                  <p className="opacity-10">abc</p>
                </div>
              </div>
              <div>
                <div className="mb-4">
                  <h1 className="text-slate-400 font-semibold">
                    ACH routing number
                  </h1>
                  <p className="opacity-10">abc</p>
                </div>

                <div className="mb-4">
                  <h1 className="text-slate-400 font-semibold">
                    Beneficiary address
                  </h1>
                  <p className="opacity-10">abc</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </>
    ),
  },
  Deel: {
    title: "How to link your RBK Pay account to Deel",
    loginLink: "https://www.deel.com/login",
    icon: "/deel.JPG",
    images: [
      "/Deelstep1.png",
      "/Deelstep2.png",
      "/Deelstep3.png",
      "/Deelstep4.png",
      "/Deelstep5.png",
      "/Deelstep6.png",
      "/Deelstep7.png",
      "/Deelstep8.png",
    ],
    steps: [
      "Login to Deel",
      "Click on “Withdrawal Methods”",
      "Click on “Add Method”",
      "Choose “Bank transfer”",
      "In the Business section, enter the relevant account details",
      "Click on ‘Add’",
      "Enter OTP to complete verification",
      "Get notified as soon as your payment is received in your international account",
    ],
    paymentInfo: (
      <>
        <h2 className="xl:text-2xl lg:text-2xl text-xl font-bold mb-3">Receive payments via Deel</h2>
        <div className="border border-slate-300 rounded-lg p-4 bg-gray-100">
          <div className="xl:flex xl:justify-between lg:flex lg:justify-between">
            <div>
              <p className="text-xl font-bold">Local USD account</p>
              <div className="flex mt-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                  className="size-6 text-blue-600    "
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                  />
                </svg>
                <p className="ml-1">Linked to your India account</p>
              </div>

              <div className="flex">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                  className="size-6 text-blue-600    "
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                  />
                </svg>
                <p className="ml-1">No compliance overhead</p>
              </div>
            </div>

            <div className="bg-white xl:flex xl:space-x-20 lg:flex lg:space-x-20 px-5 py-5 text-sm">
              <div>
                <div className="mb-4">
                  <h1 className="text-slate-400 font-semibold">
                    Payment method
                  </h1>
                  <p>ACH</p>
                </div>

                <div className="mb-4">
                  <h1 className="text-slate-400 font-semibold">Account type</h1>
                  <p>Business checking account</p>
                </div>

                <div className="mb-4">
                  <h1 className="text-slate-400 font-semibold">
                    Account holder name
                  </h1>
                  <p>RBK PAYMENTS LIMITED</p>
                </div>
              </div>

              <div>
                <div className="mb-4">
                  <h1 className="text-slate-400 font-semibold">
                    Account number
                  </h1>
                  <p className="opacity-10">00000</p>
                </div>

                <div className="mb-4">
                  <h1 className="text-slate-400 font-semibold">Bank name</h1>
                  <p className="opacity-10">abc</p>
                </div>
              </div>
              <div>
                <div className="mb-4">
                  <h1 className="text-slate-400 font-semibold">
                    ACH routing number
                  </h1>
                  <p className="opacity-10">abc</p>
                </div>

                <div className="mb-4">
                  <h1 className="text-slate-400 font-semibold">
                    Beneficiary address
                  </h1>
                  <p className="opacity-10">abc</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </>
    ),
  },
  OtherPlatforms: {
    title: "How to link your RBK Pay account to Other Platforms",
    loginLink: "",
    icon: "/other.png",
    steps: [
      "Login to your platform",
      "Go to your settings page Choose ‘Withdrawal Methods’",
      "Add a new withdrawal method",
      "Select add local bank account.Add account details based on the withdrawal currency",
      "Fill in the bank account details",
      "Get notified as soon as your payment is received in your international account",
    ],
    paymentInfo: (
      <>
        <h2 className="xl:text-2xl lg:text-2xl text-xl font-bold mb-3">
          Receive payments via Other Platforms
        </h2>
        <div className="border border-slate-300 rounded-lg p-4 bg-gray-100">
          <div className="xl:flex xl:justify-between lg:flex lg:justify-between">
            <div>
              <p className="text-xl font-bold">Local USD account</p>
              <div className="flex mt-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                  className="size-6 text-blue-600    "
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                  />
                </svg>
                <p className="ml-1"> Platform fee waived</p>
              </div>

              <div className="flex">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                  className="size-6 text-blue-600    "
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                  />
                </svg>
                <p className="ml-1">Linked to your India account</p>
              </div>
              <div className="flex">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                  className="size-6 text-blue-600    "
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                  />
                </svg>
                <p className="ml-1">No compliance overhead</p>
              </div>
            </div>

            <div className="bg-white xl:flex xl:space-x-20 lg:flex lg:space-x-20 px-5 py-5 text-sm">
              <div>
                <div className="mb-4">
                  <h1 className="text-slate-400 font-semibold">
                    Payment method
                  </h1>
                  <p>ACH</p>
                </div>

                <div className="mb-4">
                  <h1 className="text-slate-400 font-semibold">Account type</h1>
                  <p>Business checking account</p>
                </div>

                <div className="mb-4">
                  <h1 className="text-slate-400 font-semibold">
                    Account holder name
                  </h1>
                  <p>RBK PAYMENTS LIMITED</p>
                </div>
              </div>

              <div>
                <div className="mb-4">
                  <h1 className="text-slate-400 font-semibold">
                    Account number
                  </h1>
                  <p className="opacity-10">00000</p>
                </div>

                <div className="mb-4">
                  <h1 className="text-slate-400 font-semibold">Bank name</h1>
                  <p className="opacity-10">abc</p>
                </div>
              </div>
              <div>
                <div className="mb-4">
                  <h1 className="text-slate-400 font-semibold">
                    ACH routing number
                  </h1>
                  <p className="opacity-10">abc</p>
                </div>

                <div className="mb-4">
                  <h1 className="text-slate-400 font-semibold">
                    Beneficiary address
                  </h1>
                  <p className="opacity-10">abc</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </>
    ),
  },
};

export const Freelancers = () => {
  const [selectedPlatform, setSelectedPlatform] = useState("Toptal");

  const handlePlatformChange = (platform) => {
    setSelectedPlatform(platform);
  };

  return (
    <div className="xl:flex lg:flex xl:flex-row lg:flex-row flex-col mt-20 xl:px-10  lg:px-10  px-2">
      {/* Left Side Navigation */}
      <div className="xl:w-1/5 lg:w-1/5 xl:h-screen lg:h-screen sticky top-0 bg-[#e4edf7] p-4 border border-slate-400">
        <ul className="xl:space-y-4 lg:space-y-4 space-y-2 pt-14">
          {/* Main platform buttons */}
          {["Toptal", "Freelancer", "Upwork", "Deel"].map((platform) => (
            <li
              key={platform}
              className={`cursor-pointer text-base font-normal border border-slate-400 px-2 py-2 flex items-center ${
                selectedPlatform === platform
                  ? "bg-blue-500 text-white"
                  : "hover:bg-blue-400"
              }`}
              onClick={() => handlePlatformChange(platform)}
            >
              <img
                src={platformData[platform].icon}
                alt={`${platform} icon`}
                className="w-6 h-6 mr-2"
              />
              {platform}
            </li>
          ))}

          {/* Separation line */}
          <hr className="my-4 border-gray-500" />

          {/* Other Platforms button */}
          <li
            key="OtherPlatforms"
            className={`cursor-pointer text-base font-normal border border-slate-400 px-2 py-2 flex items-center ${
              selectedPlatform === "OtherPlatforms"
                ? "bg-blue-500 text-white"
                : "hover:bg-blue-400"
            }`}
            onClick={() => handlePlatformChange("OtherPlatforms")}
          >
            <img
              src={platformData["OtherPlatforms"].icon}
              alt="Other Platforms icon"
              className="w-6 h-6 mr-2"
            />
            Other Platforms
          </li>
        </ul>
      </div>

      {/* Right Side Content */}
      <div className="xl:w-4/5 lg:w-4/5 p-8">
        {/* Payment Info */}
        {platformData[selectedPlatform].paymentInfo}

        {/* Platform Title */}
        <h1 className="xl:text-2xl lg:text-2xl text-xl font-bold  mb-7 mt-7 border-l-4 border-blue-500">
          {platformData[selectedPlatform].title}
        </h1>

        {/* Steps and Images */}
        <div className="border border-slate-300 rounded-lg p-6 bg-white shadow-md mt-6">
          {platformData[selectedPlatform].steps.map((step, index) => (
            <div key={index} className="mb-6 xl:flex lg:flex">
              {/* Image (Left Side, 50% Width) */}
              {platformData[selectedPlatform].images &&
                platformData[selectedPlatform].images[index] && (
                  <div className="xl:w-full lg:w-full h-full xl:flex lg:flex justify-center items-center mb-4">
                    <img
                      src={platformData[selectedPlatform].images[index]}
                      alt={`${selectedPlatform} step ${index + 1}`}
                      className="xl:max-h-full xl:max-w-full lg:max-h-full lg:max-w-full h-64 border-2 border-slate-500 rounded-lg"
                    />
                  </div>
                )}

              {/* Divider Line */}
              {/* <div className="border-l border-2 border-blue-500 mx-4"></div> */}


              <div className="border-l border-2 border-blue-500 mx-4 "></div>
              <div className='bg-blue-500 w-5 h-3'> </div>

              {/* Step description (Right Side, 50% Width) */}
              <div className="xl:w-1/2 lg:w-1/2 w-full pl-4">
                <h2 className="text-lg font-semibold">Step {index + 1}</h2>
                <p>
                  {index === 0 ? (
                    <a
                      href={platformData[selectedPlatform].loginLink}
                      className="text-blue-500 underline"
                      target="_blank" rel="noopener noreferrer"
                    >
                      {step}
                    </a>
                  ) : (
                    step
                  )}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
