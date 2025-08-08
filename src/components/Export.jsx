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
        "To open an account, visit https://rbkpay.in sign up and complete the KYC process.",
    },
    {
      question: "What currencies are supported?",
      answer:
        "RBK Pay supports over 30 currencies, including USD, EUR, GBP, JPY, CNY, AED and more.",
    },
    {
      question: "What documents are required to open an account?",
      answer:
        "You'll need basic company and proprietor documents to set up your account.",
    },
    {
      question: "What documents are needed to receive export payments?",
      answer:
        "To process a transaction, you'll need an invoice copy, purpose code and a request letter.",
    },
    {
      question: "Does RBK Pay provide FIRC?",
      answer:
        "Yes, RBK Pay offers same-day FIRC issuance at no additional cost.",
    },
    {
      question: "Are there any transaction limits on the RBK Pay account?",
      answer:
        "There are no limits on remittances.",
    },
  ];

  const handleFaqClick = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };
  return (
    <>
      <div className="md:mt-32 mt-20 xl:flex lg:flex md:flex justify-between xl:px-28 lg:px-20 px-5 md:px-5 2xl:px-40 xl:space-x-20 lg:space-x-20 ">
        <div className="xl:w-1/2 lg:w-1/2  space-y-5 ">
          <h className="xl:text-4xl lg:text-4xl text-2xl font-bold ">
            Empowering Indian Exporters with Digital Export Payments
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
              Lowest FX Margins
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
              Receive your export payments within 24 hours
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
              No SWIFT or hidden bank charges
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
              Get same-day FIRC for hassle-free compliance
            </li>
          </ui>
          <div className="flex space-x-5">
          <a href="/contact" className="inline-block">
            <button className="bg-blue-500 font-semibold hover:bg-white hover:text-blue-500 border hover:border-blue-500  py-2.5 px-4 rounded-full text-white">
              Request Demo
            </button>
            </a>
          </div>
        </div>
        <div className="xl:w-1/2  lg:w-1/2 h-80 ring ring-white ring-offset-0 rounded-xl">
          <img
            src="/IndianExporters.jpg"
            className=" w-full h-full  rounded-xl right-4 bottom-4"
          />
        </div>
      </div>

      <div className="xl:py-16 lg:py-16 2xl:px-40 xl:px-20 lg:px-20 px-5">
        <div className="bg-slate-200  p-10 rounded-xl shadow-lg mt-32 xl:flex xl:justify-between lg:flex lg:justify-between   xl:px-20  lg:px-20 xl:space-x-20 lg:space-x-20 ">
          <div className="xl:w-1/2 lg:w-1/2 space-y-5">
            <h1 className="xl:text-4xl lg:text-4xl text-2xl font-bold">
              Export Payments
            </h1>
            <p className="text-xl">
              Easily receive payments from around the world with just a few
              clicks. Supports more than 30 currencies.
            </p>
            <ul className="list-none space-y-3">
              <li className="mt-5 flex items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="w-6 h-6 text-blue-500 mr-2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                  />
                </svg>
                Sign Up
              </li>
              <li className="mt-5 flex items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="w-6 h-6 text-blue-500 mr-2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                  />
                </svg>
                Global Trade Account
              </li>
              <li className="mt-5 flex items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="w-6 h-6 text-blue-500 mr-2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                  />
                </svg>
                Receive Payments
              </li>
            </ul>
          </div>
          <div className=" xl:w-1/2 lg:w-1/2 w-full xl:h-80 2xl:h-[450px] lg:h-80 ring ring-blue-500 ring-offset-0 rounded-xl">
            <img
              src="/ExportPayments.jpg"
              className="w-full h-full right-4 mt-5 md:mt-10 xl:mt-0 lg:mt-0 rounded-xl"
            />
          </div>
        </div>
      </div>

      <div className=" py-16 2xl:px-40 xl:px-20 lg:px-20 px-5">
        <div className="bg-slate-200  p-10 rounded-xl shadow-lg  xl:flex xl:justify-between lg:flex lg:justify-between   xl:px-20 lg:px-20 xl:space-x-20  lg:space-x-20">
          <div className=" xl:w-1/2 lg:w-1/2 2xl:h-[450px] xl:h-80 lg:h-80 ring ring-blue-500 ring-offset-0 rounded-xl md:mb-10 xl:mb-0 lg:mb-0 mb-5">
            <img
              src="/Compliance.jpg"
              className=" w-full h-full rounded-xl right-4 bottom-4"
            />
          </div>
          <div className="xl:w-1/2 lg:w-1/2 space-y-5">
            <h1 className="xl:text-4xl lg:text-4xl text-2xl font-bold">
              Compliance Made Simple
            </h1>
            <p className="text-xl">
              Digitize your compliance process with minimal paperwork and timely
              submissions.
            </p>
            <ul className="list-none space-y-3">
              <li className="mt-5 flex items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="w-6 h-6 text-blue-500 mr-2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                  />
                </svg>
                Regularize Shipping Bills
              </li>
              <li className="mt-5 flex items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="w-6 h-6 text-blue-500 mr-2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                  />
                </svg>
                Generate e-BRC Effortlessly
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className=" py-16 2xl:px-40 xl:px-20 lg:px-20">
        <div className="bg-slate-200  p-10 rounded-xl shadow-lg  flex justify-between   px-20 space-x-20">
          <div className="xl:w-1/2 lg:w-1/2 space-y-5">
            <h1 className="xl:text-4xl lg:text-4xl text-2xl font-bold">
              Access to Secure and Reliable Credit
            </h1>
            <p className="text-xl">
              Enjoy hassle-free access to a variety of credit products, ensuring
              smooth operations without cash flow or working capital worries.
            </p>
            <ul className="list-none space-y-3">
              <li className="mt-5 flex items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="w-6 h-6 text-blue-500 mr-2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                  />
                </svg>
                Sign Up
              </li>
              <li className="mt-5 flex items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="w-6 h-6 text-blue-500 mr-2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                  />
                </svg>
                Complete KYC
              </li>
              <li className="mt-5 flex items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="w-6 h-6 text-blue-500 mr-2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                  />
                </svg>
                Submit Finance Request
              </li>
              <li className="mt-5 flex items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="w-6 h-6 text-blue-500 mr-2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                  />
                </svg>
                Receive Funding
              </li>
            </ul>
          </div>
          <div className="relative xl:w-1/2 lg:w-1/2 h-80 2xl:h-[450px] ring ring-blue-500 ring-offset-0 rounded-xl">
            <img
              src="/SecureReliable.jpg"
              className="absolute w-full h-full rounded-xl right-4 bottom-4"
            />
          </div>
        </div>
      </div>

      <div className="max-w-4xl 2xl:max-w-full 2xl:px-40  mx-auto mt-5 mb-10 md:px-10 xl:px-0 lg:px-0">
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
