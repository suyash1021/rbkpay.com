import React, { useState } from "react";
const FaqItem = ({ question, answer, isOpen, onClick }) => {
  return (
    <div className="border border-gray-200 px-5 rounded-xl">
      <button
        className="w-full text-left py-4 text-lg font-semibold  focus:outline-none"
        onClick={onClick}
      >
        <div className="flex justify-between items-center">
          <span className={isOpen ? "text-blue-500" : "text-black"}>
            {question}
          </span>
          <span>{isOpen ? "-" : "+"}</span>
        </div>
      </button>
      {isOpen && <p className="py-2 text-gray-600">{answer}</p>}
    </div>
  );
};
function Export() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqData = [
    {
      question: "How do I open an RBK Pay Global Trade Account?",
      answer:
        "You can sign up for an RBK Pay account by visiting https://rbkpay.in and completing the KYC process to open your account.",
    },
    {
      question: "What currencies are supported?",
      answer:
        "RBK Pay supports 30+ currencies, including USD, EUR, GBP, JPY, CNY, AED and more.",
    },
    {
      question: "What documents are required to open an account?",
      answer:
        "Basic company and proprietor documents are required to open an RBK Pay account.",
    },
    {
      question: "What documents are needed to send import payments?",
      answer:
        "To initiate an import payment, you ll need an invoice copy, purpose code and request letter.",
    },
    {
      question: "Does the RBK Pay platform provide BOE regularization?",
      answer:
        "Yes, RBK Pay offers online BOE regularization at no additional cost.",
    },
    {
      question: "  Is there any transaction limit on the RBK Pay account?",
      answer:
        "There are no limits on remittances.",
    },
  ];

  const handleFaqClick = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };
  return (
    <>
      <div className="xl:mt-32 lg:mt-32 2xl:px-32 md:mt-20 mt-16 xl:flex lg:flex md:flex   justify-between xl:px-28 lg:px-20 px-5 xl:space-x-20 lg:space-x-20 ">
        <div className="xl:w-1/2 lg:w-1/2 space-y-5 ">
          <h className="xl:text-4xl lg:text-4xl text-2xl font-bold">
            Empowering Indian Importers with Digital Import Payments
          </h>
          <ui className="list-none space-y-3">
            <li className=" mt-5 flex">
              {" "}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                class="size-6 text-blue-600    "
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                />
              </svg>
              competitive FX rates
            </li>
            <li className=" mt-5 flex">
              {" "}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                class="size-6 text-blue-600    "
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                />
              </svg>{" "}
              Send trade payments within 24 hours
            </li>
            <li className=" mt-5 flex">
              {" "}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                class="size-6 text-blue-600    "
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                />
              </svg>
              No SWIFT or correspondent bank fees
            </li>
            <li className=" mt-5 flex">
              {" "}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                class="size-6 text-blue-600    "
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                />
              </svg>
              Free online BOE regularization
            </li>
          </ui> 
          <div className="flex space-x-5">
          <a href="/contact" className="inline-block">
            <button className="bg-blue-500 py-2 px-2 rounded-lg text-white">
              Request Demo
            </button></a>
          </div>
        </div>
        <div className=" xl:w-1/2 h-full lg:w-1/2  ">
          <img
            src="/world-map.png"
            className="   w-full h-full  rounded-xl right-4 bottom-4"
          />
        </div>
      </div>

      <div className="xl:mt-44 lg:mt-44 md:mt-20 px-8 2xl:px-32">
        <div className="flex justify-center items-center  mb-16 flex-col space-y-2 ">
          <h className="xl:text-4xl lg:text-4xl text-2xl  font-bold mb-3">
            Sign Up for RBK Pay
          </h>
          <p className="text-xl">
            Make global payments with just a few clicks, supporting a wide range
            of currencies.
          </p>
        </div>
        <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:px-10 ">
          <div className="bg-slate-200 rounded-lg shadow-md overflow-hidden">
            <div className="p-6">
              <h2 className="text-xl font-bold mb-2">Sign Up to RBK Pay</h2>
              <p>Sign up using your mobile number</p>
              <br></br>
            </div>
            <img
              src="/mobile.jpg"
              alt="Sign Up to RBK Pay"
              className="w-full h-60   2xl:h-96 object-cover  overflow-hidden transition-transform transform hover:scale-105"
            />
          </div>
          <div className="bg-slate-200 rounded-lg shadow-md overflow-hidden ">
            <div className="p-6">
              <h2 className="text-xl font-bold mb-2">
                Open a Global Trade Account
              </h2>
              <p> Enjoy current accounts backed by leading Indian banks.</p>
            </div>
            <img
              src="/2.jpg"
              alt=" Open a Global Trade Account"
              className="w-full xl:h-60  2xl:h-full object-cover  overflow-hidden transition-transform transform hover:scale-105"
            />
          </div>

          <div className="bg-slate-200 rounded-lg shadow-md overflow-hidden ">
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2"> Make Payments</h3>
              <p> Effortlessly send payments globally.</p>
              <br></br>
            </div>
            <img
              src="/3.jpg"
              alt="Operational Efficiency"
              className="w-full h-60   2xl:h-96 object-cover overflow-hidden transition-transform transform hover:scale-105"
            />
          </div>
        </div>
      </div>

      <div className="xl:mt-32 lg:mt-32 2xl:py-40 mt-10 flex justify-between xl:flex-row lg:flex-row flex-col xl:px-20 lg:px-20 px-4 xl:space-x-20 lg:space-x-20 space-y-5 xl:space-y-0 lg:space-y-0 2xl:px-40">
        <div className="xl:w-1/2 lg:w-1/2 space-y-5 ">
          <h className="xl:text-4xl lg:text-4xl text-2xl font-bold ">
            Simplifying Compliance for Indian Importers
          </h>
          <ui className="list-none space-y-3">
            <li className=" mt-5 flex">
              {" "}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                class="size-6 text-blue-600    "
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                />
              </svg>
              Fully digitalized compliance, reducing paperwork and ensuring
              timely submissions
            </li>
            <li className=" mt-5 flex">
              {" "}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                class="size-6 text-blue-600    "
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                />
              </svg>{" "}
              Get reminders to regularize payments without the hassle of
              visiting the bank
            </li>
            <li className=" mt-5 flex">
              {" "}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                class="size-6 text-blue-600    "
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                />
              </svg>
              Submit all documents online, eliminating the need for physical
              paperwork
            </li>
            <li className=" mt-5 flex">
              {" "}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                class="size-6 text-blue-600    "
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                />
              </svg>
              Easily knock off BOEs online via IDPMS with zero hassle
            </li>
          </ui>
          <div className="flex space-x-5">
          <a href="/contact" className="inline-block">
            <button className="bg-blue-500 py-2 px-2 rounded-lg text-white">
              Request Demo
            </button>
            </a>
          </div>
        </div>
        <div className="relative xl:w-1/2 lg:w-1/2 xl:h-80  lg:h-80 2xl:h-96  h-56 ring ring-blue-500 ring-offset-0 rounded-xl">
          <img
            src="/consulting.jpg"
            className="absolute w-full  rounded-xl xl:right-4 xl:bottom-4 lg:right-4 lg:bottom-4"
          />
        </div>
      </div>

      <div className=" xl:py-20 lg:py-20 md:mt-64 xl:mt-0 lg:mt-0 py-12 xl:px-8 lg:px-8 px-4 2xl:px-40">
        <div className="flex justify-center items-center  mb-16 flex-col space-y-2">
          <h className="md:text-4xl text-2xl  font-bold">
            Easy Access to Secure and Reliable Credit
          </h>
          <p className="text-xl">
            Effortlessly access a range of credit products designed to ensure
            seamless operations, free from working capital or cash flow worries.
          </p>
        </div>
        <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:px-10">
          <div className="bg-white rounded-lg shadow-md overflow-hidden transition-transform transform hover:scale-105">
            <img
              src="/4.jpg"
              alt="Risk Mitigation"
              className="w-full h-60 object-cover px-2 py-2"
            />
            <div className="p-6">
              <h1 className="text-xl font-bold mb-2">
                {" "}
                Sign Up & Complete KYC
              </h1>
              <p>
                {" "}
                Register with your mobile number and complete the simple KYC
                process.
              </p>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-md overflow-hidden transition-transform transform hover:scale-105">
            <img
              src="/5.jpg"
              alt="Working Capital Optimization"
              className="w-full h-60 object-cover px-2 py-2"
            />

            <div className="p-6">
              <h2 className="text-xl font-bold mb-2">Submit Finance Request</h2>
              <p>
                {" "}
                Select from a variety of credit options, including Buyer’s
                Credit and Supplier’s Credit.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md overflow-hidden transition-transform transform hover:scale-105">
            <img
              src="/6.jpg"
              alt="Operational Efficiency"
              className="w-full h-60 object-cover px-2 py-2"
            />
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2">Quick Funding</h3>
              <p>
                {" "}
                Receive funding at competitive interest rates with fast
                approval.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl 2xl:max-w-full 2xl:px-40 mx-auto mt-5 mb-10 md:px-5 xl:px-0 lg:px-0">
        <h1 className="text-3xl font-bold text-center mb-8">FAQs</h1>
        <div className="space-y-4">
          {faqData.map((faq, index) => (
            <FaqItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              onClick={() => handleFaqClick(index)}
            />
          ))}
        </div>
      </div>
    </>
  );
}

export default Export;
