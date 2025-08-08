import React, { useState } from "react";

const Export = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const handleFaqClick = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <>
      <div className="xl:mt-32 lg:mt-32 md:mt-20 mt-16 xl:flex lg:flex md:flex   justify-between xl:px-28 lg:px-20 px-5 xl:space-x-20 lg:space-x-20 ">
        <div className="xl:w-1/2 lg:w-1/2 space-y-5 ">
          <h className="xl:text-xl lg:text-xl text-xl font-bold ">
            Finance Solutions
          </h>
          <br></br>
          <h className="xl:text-4xl lg:text-4xl text-2xl font-bold ">
            Import Export Finance
          </h>
          <a className="list-disc text-black  space-y-3">
            <li className="mt-5"> Trade Finance</li>
            <li className="mt-5"> Invoice Discounting</li>
            <li className="mt-5"> Import Factoring</li>
            <li className="mt-5"> Post- shipment financing</li>
            <li className="mt-5"> Export Factoring</li>
            <li className="mt-5"> Supply chain solution</li>
            <li className="mt-5"> Merchant Cash Advanced Loan</li>
          </a>
          <div className="flex space-x-5">
            <a href="/contact" className="inline-block">
              <button className="bg-white border border-blue-500 text-blue-500 font-semibold hover:bg-blue-500 hover:text-white hover:border-white py-2.5 px-4 rounded-full">
                Register
              </button>
            </a>
          </div>
        </div>
        <div className=" xl:w-1/2 h-full mt-5 lg:w-1/2  ">
          <img
            src="/vecteezy_company.jpg"
            className="   w-full h-full  rounded-xl right-4 bottom-4"
          />
        </div>
      </div>
      <h2 className="text-4xl font-bold mt-28 text-center text-gray-900 mb-6">
        Smart Financing
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-4 sm:p-6 lg:p-8 mx-4 sm:mx-20 lg:mx-40">
        <div className="flex flex-col items-left p-4 shadow-2xl border transform transition-transform duration-500 hover:scale-105 hover:shadow-2xl bg-blue-50 rounded-lg">
          <img
            src="/image copy 13.png"
            alt="Global Logistics Expertise"
            className="w-10 h-10 sm:w-14 sm:h-14 mb-4"
          />
          <h3 className="text-lg sm:text-xl font-semibold text-black">
            Multiple Financiers
          </h3>
          <p className="text-gray-600 text-left text-sm sm:text-base">
            Global financiers offering a choice of financing currencies.
          </p>
        </div>

        <div className="flex flex-col items-left p-4 shadow-2xl border transform transition-transform duration-500 hover:scale-105 hover:shadow-2xl bg-blue-50 rounded-lg">
          <img
            src="/image1.png"
            alt="Sustainable Practices"
            className="w-10 h-10 sm:w-12 sm:h-12 mb-4"
          />
          <h3 className="text-lg sm:text-xl font-semibold text-black">
            Price Discovery
          </h3>
          <p className="text-gray-600 text-left text-sm sm:text-base">
            An auction mechanism from multiple financiers ensures competitive
            pricing and lower costs.
          </p>
        </div>

        <div className="flex flex-col items-left p-4 shadow-2xl border transform transition-transform duration-500 hover:scale-105 hover:shadow-2xl bg-blue-50 rounded-lg">
          <img
            src="/image  14.png"
            alt="Client-Centric Approach"
            className="w-10 h-10 sm:w-12 sm:h-12 mb-4"
          />
          <h3 className="text-lg sm:text-xl font-semibold text-black">
            Faster Processing
          </h3>
          <p className="text-gray-600 text-left text-sm sm:text-base">
            A simple, smart and digital process that ensures quick onboarding
            and fast payments.
          </p>
        </div>
      </div>

      <div className="bg-white mx-4 sm:ml-20 sm:mr-20 mt-10 p-6 sm:p-10">
        <div className="flex flex-col sm:flex-row justify-between">
          {/* Left Side: Heading and Button */}
          <div className="sm:w-1/2 mb-8 sm:mb-0">
            {/* Heading */}
            <h2 className="text-3xl sm:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">
              How It Works
            </h2>
            <p className="text-base sm:text-lg text-gray-600 mb-6 sm:mb-8">
              Our platform enables exporters to receive quick financing by
              simplifying the process through three easy steps.
            </p>

            {/* Button */}
            <button className="bg-blue-500 border  border-white text-white font-semibold hover:bg-white hover:text-blue-500 hover:border-blue-500 py-4 px-4 rounded-full">
              <a href="/contact" className="inline-block">
                Get Started Now
              </a>
            </button>
          </div>

          {/* Right Side: Steps */}
          <div className="sm:w-1/2 space-y-6">
            {/* Step 1 */}
            <div className="flex items-start space-x-4">
              <div className="text-blue-500 text-xl sm:text-2xl font-semibold">
                01
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900">
                  Upload Invoice
                </h3>
                <p className="text-gray-700">
                  Exporters upload their invoices and required documents to
                  create a Trade Factoring Unit.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex items-start space-x-4">
              <div className="text-blue-500 text-xl sm:text-2xl font-semibold">
                02
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900">
                  Buyer Acceptance
                </h3>
                <p className="text-gray-700">
                  The importer accepts the Trade Factoring Unit to confirm the
                  transaction.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex items-start space-x-4">
              <div className="text-blue-500 text-xl sm:text-2xl font-semibold">
                03
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900">
                  Receive Financing
                </h3>
                <p className="text-gray-700">
                  Once the bid is accepted, exporters quickly receive their
                  payment.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        className="relative bg-cover bg-center  h-full text-white"
        style={{
          backgroundImage: `url('/vect.jpg')`, // Replace this path with the correct one
        }}
      >
        <div className="absolute inset-0 bg-black opacity-50"></div>{" "}
        {/* For dark overlay */}
        <div className="relative z-10 p-4 sm:p-6 md:p-10">
          {/* Heading */}
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-center mb-4 sm:mb-6 md:mb-8">
            Wide Range of Products for Exporters
          </h2>
          <p className="text-center mb-6 sm:mb-8 md:mb-12 text-sm sm:text-base md:text-lg">
            For more details, please drop an email at info@rbkpay.in
          </p>

          {/* Product Features */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-10 text-left px-6 sm:px-8 lg:px-24">
            {/* Pre-shipment Financing */}
            <div className="space-y-2 sm:space-y-4">
              <div className="text-lg sm:text-xl md:text-2xl font-semibold">
                01.
              </div>
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold">
                Pre-shipment Financing
              </h3>
              <p className="text-sm sm:text-base md:text-lg">
                Providing exporters with credit to source, manufacture or
                convert raw materials into finished goods.
              </p>
            </div>

            {/* Post-shipment Financing */}
            <div className="space-y-2 sm:space-y-4">
              <div className="text-lg sm:text-xl md:text-2xl font-semibold">
                02.
              </div>
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold">
                Post-shipment Financing
              </h3>
              <p className="text-sm sm:text-base md:text-lg">
                Helping exporters utilize a line of credit to support expanding
                overseas business with ease.
              </p>
            </div>

            {/* Export Factoring */}
            <div className="space-y-2 sm:space-y-4">
              <div className="text-lg sm:text-xl md:text-2xl font-semibold">
                03.
              </div>
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold">
                Export Factoring
              </h3>
              <p className="text-sm sm:text-base md:text-lg">
                A collateral-free financing solution for exporters to
                efficiently manage their cash flow.
              </p>
            </div>

            {/* Import Factoring */}
            <div className="space-y-2 sm:space-y-4">
              <div className="text-lg sm:text-xl md:text-2xl font-semibold">
                04.
              </div>
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold">
                Import Factoring
              </h3>
              <p className="text-sm sm:text-base md:text-lg">
                Securing procurement by covering the default risk of the
                importer through flexible financing options.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl 2xl:max-w-7xl mx-auto mt-24 mb-10 md:px-5 xl:px-0 lg:px-0">
        <h1 className="text-3xl font-bold text-center mb-8">FAQs</h1>
        <div className="space-y-4">
          {/* FAQ Item 1 */}
          <div className="border border-gray-200 px-5 rounded-xl">
            <button
              className="w-full text-left py-4 text-lg font-semibold  focus:outline-none"
              onClick={() => handleFaqClick(0)}
            >
              <div className="flex justify-between items-center">
                <span
                  className={openIndex === 0 ? "text-blue-500" : "text-black"}
                >
                  Process of onboarding on ITFS platform
                </span>
                <span>{openIndex === 0 ? "-" : "+"}</span>
              </div>
            </button>
            {openIndex === 0 && (
              <div>
                <p className="py-2 text-gray-600">
                  Seamless Onboarding Process to Address All Your Trade
                  Financing Needs
                </p>

                <p className="py-2 text-gray-600">
                  <span className="font-medium text-black">
                    1) Application and Master Agreement:{" "}
                  </span>
                  Begin by submitting your application and agreeing to our
                  master agreement terms.
                </p>

                <p className="py-2 text-gray-600">
                  <span className="font-medium text-black">
                    2) Statutory and Financials:{" "}
                  </span>
                  Provide the required statutory documents and financial
                  statements to proceed.
                </p>

                <p className="py-2 text-gray-600">
                  <span className="font-medium text-black">
                    3) KYC and Bank Details:{" "}
                  </span>
                  Complete your KYC (Know Your Customer) formalities and share
                  your bank details for verification.
                </p>

                <p className="py-2 text-gray-600">
                  For more information or to begin your onboarding, kindly send
                  your details to:
                  <a
                    href="mailto:operations@rxilglobal.com"
                    className=" text-blue-500"
                  >
                    rbkpay.com
                  </a>
                </p>
              </div>
            )}
          </div>

          {/* FAQ Item 2 */}
          <div className="border border-gray-200 px-5 rounded-xl">
            <button
              className="w-full text-left py-4 text-lg font-semibold  focus:outline-none"
              onClick={() => handleFaqClick(1)}
            >
              <div className="flex justify-between items-center">
                <span
                  className={openIndex === 1 ? "text-blue-500" : "text-black"}
                >
                  What are the eligibility criteria for an exporter to join the
                  ITFS platform?
                </span>
                <span>{openIndex === 1 ? "-" : "+"}</span>
              </div>
            </button>
            {openIndex === 1 && (
              <p className="py-2 text-gray-600">
                All suppliers are eligible to participate on the ITFS platform.
                <br></br> The platform will adhere to a standard set of rules
                for conducting due diligence, including KYC (Know Your
                Customer), AML (Anti-Money Laundering), CFT (Counter Financing
                of Terrorism) and other necessary requirements during the
                onboarding process.
              </p>
            )}
          </div>

          {/* FAQ Item 3 */}
          <div className="border border-gray-200 px-5 rounded-xl">
            <button
              className="w-full text-left py-4 text-lg font-semibold  focus:outline-none"
              onClick={() => handleFaqClick(2)}
            >
              <div className="flex justify-between items-center">
                <span
                  className={openIndex === 2 ? "text-blue-500" : "text-black"}
                >
                  Is there a registration fee for joining the ITFS platform?
                </span>
                <span>{openIndex === 2 ? "-" : "+"}</span>
              </div>
            </button>
            {openIndex === 2 && (
              <p className="py-2 text-gray-600">
                All participants intending to register on the ITFS platform must
                pay a one-time, non-refundable registration fee at the time of
                registration. RXIL GLOBAL reserves the right to withhold
                transaction privileges for entities that have not paid the
                required fees.
              </p>
            )}
          </div>

          {/* FAQ Item 4 */}
          <div className="border border-gray-200 px-5 rounded-xl">
            <button
              className="w-full text-left py-4 text-lg font-semibold  focus:outline-none"
              onClick={() => handleFaqClick(3)}
            >
              <div className="flex justify-between items-center">
                <span
                  className={openIndex === 3 ? "text-blue-500" : "text-black"}
                >
                  What supporting documents are required to be uploaded when
                  creating a transaction?
                </span>
                <span>{openIndex === 3 ? "-" : "+"}</span>
              </div>
            </button>
            {openIndex === 3 && (
              <div>
                <p className="py-2 text-gray-600">
                  The following documents (as applicable but not limited to the
                  list below) must be uploaded on the platform by the
                  importer/exporter when creating a transaction:
                </p>

                <li>Purchase Order</li>
                <li>Invoice</li>
                <li>
                  Bill of Lading / Airway Bill / Charterparty Bill of Lading,
                  etc.r
                </li>
                <li>Packing List</li>

                <li>Insurance Document</li>
                <li>Certificate of Origin</li>
                <li>Inspection Certificate</li>
              </div>
            )}
          </div>

          {/* FAQ Item 5 */}
          <div className="border border-gray-200 px-5 rounded-xl">
            <button
              className="w-full text-left py-4 text-lg font-semibold  focus:outline-none"
              onClick={() => handleFaqClick(4)}
            >
              <div className="flex justify-between items-center">
                <span
                  className={openIndex === 4 ? "text-blue-500" : "text-black"}
                >
                  Who is responsible for bearing the interest cost?
                </span>
                <span>{openIndex === 4 ? "-" : "+"}</span>
              </div>
            </button>
            {openIndex === 4 && (
              <p className="py-2 text-gray-600">
                The ITFS platform allows flexibility for either the seller or
                the buyer to bear the interest cost. The interest obligation for
                financing trade factoring units is calculated accordingly by the
                ITFS platform.
              </p>
            )}
          </div>

          {/* FAQ Item 6 */}
          <div className="border border-gray-200 px-5 rounded-xl">
            <button
              className="w-full text-left py-4 text-lg font-semibold focus:outline-none"
              onClick={() => handleFaqClick(5)}
            >
              <div className="flex justify-between items-center">
                <span
                  className={openIndex === 5 ? "text-blue-500" : "text-black"}
                >
                  How are complaints and grievances handled?
                </span>
                <span>{openIndex === 5 ? "-" : "+"}</span>
              </div>
            </button>
            {openIndex === 5 && (
              <p className="py-2 text-gray-600">
                OFFICE NO 615, Platinum Square, Opp. Weikfield It Park, Sakore
                Nagar, Viman Nagar, Pune, Maharashtra 411014 <br />
                <a className="text-blue-500" href="mailto:info@rbkpay.com">
                  Email: info@rbkpay.com
                </a>
              </p>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Export;
