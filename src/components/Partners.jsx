import React, { useState, useEffect } from "react";
import { FiLogIn, FiSend, FiFileText } from "react-icons/fi";
import {
  FaHandshake,
  FaExchangeAlt,
  FaMoneyBillWave,
  FaReceipt,
} from "react-icons/fa";

import AOS from "aos";
import "aos/dist/aos.css";
const FaqItem = ({ question, answer, isOpen, onClick }) => {
  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: "ease-in-out",
      offset: 150,
      once: false,
    });
  }, []);

  return (
    <div className="border rounded-lg px-4 border-gray-200">
      <button
        className="w-full text-left py-4 text-lg font-semibold focus:outline-none"
        onClick={onClick}
      >
        <div className="flex justify-between items-center text-[21px]">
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
const Partners = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const faqData = [
    {
      question: "Who can become an RBK Pay Partner?",
      answer:
        "Any individual, proprietary firm, partnership firm (including LLP) or private limited company can register as a partner with RBK Pay.",
    },
    {
      question: "How long does the partner onboarding process take?",
      answer:
        "After submitting the contact form, our team will reach out on the same day. The partner code is generated the same day, following KYC submission.",
    },
    {
      question: "What are the criteria for referring customers?",
      answer:
        "You can refer any client with a valid Import Export Code (IEC) and a need for international payment solutions.",
    },
    {
      question: "What details are required to refer a customer?",
      answer:
        "To refer a customer, simply provide their name, email, phone number and company name.",
    },
    {
      question:
        "Can I register as a partner if I'm an existing RBK Pay merchant?",
      answer:
        "Yes, existing RBK Pay merchants can also register as partners. You'll manage your merchant account and have access to the Partner Dashboard to add new customers, track their transactions and earn commissions.",
    },
  ];
  const handleFaqClick = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <>
      <div className="xl:mt-36  lg:mt-36 mt-20 xl:flex lg:flex justify-between md:text-center xl:text-start  lg:text-start xl:px-20 lg:px-20 2xl:px-40 px-5 xl:space-x-20  lg:space-x-20">
        <div className="xl:w-1/2 lg:w-1/2 space-y-5 mt-14 mb-10  xl:mb-0 lg:mb-0">
          <h className="xl:text-4xl lg:text-4xl text-2xl font-bold ">
            Join RBK Partner's Program
          </h>
          <p>
            Unlock ongoing earnings by introducing RBK Pay <br></br> products to
            your clients and network.
          </p>
          <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSemLrHZ6cOgYQjRPhtvENhioOpN6bXU6CPcgK8Ez728-p7N4A/viewform"
              target="_blank"
              rel="noopener noreferrer"
            >
          <button   className=" py-2.5 px-4 mt-3 bg-blue-500 hover:bg-white border hover:border-blue-500 hover:text-blue-500 font-semibold  rounded-full text-white">
            Become a Channel Partner
          </button>
          </a>
        </div>
        <div className="xl:relative lg:relative xl:w-1/2 w-full  lg:w-1/2 xl:h-80 lg:h-80 2xl:h-[500px]   ring ring-blue-500 ring-offset-0 rounded-xl">
          <img
            src="/Partners.jpg"
            className=" xl:absolute lg:absolute  w-full h-full  rounded-xl xl:right-4 xl:bottom-4"
          />
        </div>
      </div>
      <h1  data-aos="fade-up" className="flex justify-center xl:text-4xl lg:text-4xl text-2xl font-bold xl:mt-36 lg:mt-36 mt-10">
        Why become our partner?
      </h1>
      <div  className="grid grid-rows-2 xl:grid-flow-col lg:grid-flow-col md:grid-flow-col gap-10 justify-center py-10 xl:px-14 lg:px-14 px-5">
        <div  className="bg-blue-100 w-full xl:h-60    flex xl:flex-row   lg:flex-row flex-col rounded-3xl">
          <img
            className="xl:w-40 xl:h-60  md:h-60 lg:w-40 lg:h-60   xl:rounded-l-3xl lg:rounded-l-3xl rounded-t-3xl"
            src="golden.jpg"
          />
          <div  className="flex-col px-4 py-6">
            <h1 className="text-xl font-semibold text-black">
              Maximize Your Earnings with RBK PAY Referrals!
            </h1>
            <p>
              Earn unlimited commissions for every successful referral—no cap!
              Simply refer a customer and our team will handle the entire
              onboarding process. You’ll enjoy lifetime earnings from client
              transactions without lifting a finger.
            </p>
          </div>
        </div>
        <div className="bg-blue-100 w-full xl:h-60 flex xl:flex-row  lg:flex-row flex-col rounded-3xl">
          <img
            className="xl:w-40 xl:h-60 lg:w-40 lg:h-60 xl:rounded-l-3xl lg:rounded-l-3xl rounded-t-3xl"
            src="logistics.JPG"
          />
          <div className="flex-col px-4 py-6">
            <h1 className="text-xl font-semibold text-black">
              Expand Your Global Reach with RBK PAY
            </h1>
            <p>
              Partner with the world’s leading and India’s No.1 business banking
              platform for local and international payments. RBK PAY offers
              seamless solutions to Empower your global business growth and
              financial freedom.
            </p>
          </div>
        </div>
        <div className="bg-blue-100 w-full xl:h-60 flex xl:flex-row  lg:flex-row flex-col rounded-3xl">
          <img
            className="xl:w-40 xl:h-60 lg:w-40 lg:h-60 xl:rounded-l-3xl lg:rounded-l-3xl rounded-t-3xl"
            src="local.jpg"
          />
          <div className="flex-col px-4 py-6">
            <h1 className="text-xl font-semibold text-black">
              Leverage Your Local Market Expertise with RBK PAY!
            </h1>{" "}
            <p>
              Use your insights into local customer needs to address
              cross-border SME challenges. Partner with us to drive growth in
              local markets through our comprehensive banking platform.
            </p>
          </div>
        </div>

        <div className="bg-blue-100 w-full xl:h-60 flex xl:flex-row  lg:flex-row flex-col rounded-3xl">
          <img
            className="xl:w-40 xl:h-60 lg:w-40 lg:h-60  xl:rounded-l-3xl lg:rounded-l-3xl rounded-t-3xl"
            src="partnership.jpg"
          />
          <div className="flex-col px-4 py-6">
            <h1 className="text-xl font-semibold text-black">
              Flexible Partnership Models with RBK PAY!
            </h1>{" "}
            <p>
              In addition to our proposed models, we welcome discussions to
              explore innovative ways to collaborate and create mutually
              beneficial partnerships.
            </p>
          </div>
        </div>
      </div>

      <div
        data-aos="fade-up"
        className="xl:mt-20 lg:mt-20 xl:flex lg:flex justify-between xl:px-20 lg:px-20 md:px-16 px-5 md:mt-14"
      >
        <div className="xl:w-1/2 lg:w-1/2 md:w-full space-y-5">
          <h className="xl:text-3xl lg:text-3xl  text-2xl font-bold  ">
            Who can join the RBK Pay Partner program?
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
              <p className="ml-3"> Chartered accountants </p>
            </li>
            <li className=" mt-5 flex">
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
              <p className="ml-3"> CA firms </p>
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
              <p className="ml-3"> Ex-Bankers </p>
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
              <p className="ml-3"> International Trade Consultants </p>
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
              <p className="ml-3"> Startup Investors & VC </p>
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
              <p className="ml-3"> Incubators & Co-working spaces </p>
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
              <p className="ml-3"> Professionals in BFSI segment</p>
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
              <p className="ml-3"> Import Export</p>
            </li>
          </ui>
          <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSemLrHZ6cOgYQjRPhtvENhioOpN6bXU6CPcgK8Ez728-p7N4A/viewform"
              target="_blank"
              rel="noopener noreferrer"
            >
          <button className="py-2.5 px-4 mt-3 bg-blue-500 hover:bg-white border hover:border-blue-500 hover:text-blue-500 font-semibold  rounded-full text-white">
            Become a Channel Partner
          </button>
          </a>
        </div>
        <div className="xl:w-1/2 lg:w-1/2 w-full pt-5 xl:pt-0 lg:pt-0">
          <img
            src="/program.jpg"
            className="w-full h-full opacity-80 rounded-xl"
          />
        </div>
      </div>

      <div className="xl:px-32 lg:px-32 py-20 space-y-5  xl:space-y-0  lg:space-y-0">
        <div className="xl:flex xl:flex-col lg:flex lg:flex-col">
          {" "}
          <h2
            data-aos="fade-up"
            className="text-center xl:text-4xl lg:text-4xl   text-2xl font-bold mb-8"
          >
            Getting Onboarded
          </h2>
          <p className="text-center  xl:text-xl xl:px-20 lg:text-xl lg:px-20 mb-14 text-slate-900">
            Sign up and complete the KYC to become a Partner. Refer and Complete
            the KYC of your customers to start earning.
          </p>
        </div>
        <div className="xl:flex xl:items-center lg:flex lg:items-center text-center  xl:w-full xl:px-28  lg:w-full lg:px-28 space-y-5 xl:space-y-0 lg:space-y-0">
          <div className="text-2xl font-bold xl:flex-grow xl:text-left lg:flex-grow lg:text-left">
            Sign Up
          </div>

          <div className="flex justify-center xl:w-1/3 lg:w-1/3">
            <p className="text-2xl bg-blue-500 text-white font-bold  rounded-full px-9 py-6  border-4  border-blue-300 ring-offset ring-4 ring-blue-400">
              1
            </p>
          </div>

          <div className="text-xl  text-center flex-grow  xl:w-24 lg:w-24">
            Sign up and complete the KYC to become a partner.
          </div>
        </div>

        <div className=" xl:flex xl:justify-center xl:items-center lg:flex lg:justify-center lg:items-center">
          <div className="border-l-4 border-blue-500 lg:h-24 xl:h-24 mt-1"></div>
        </div>
        <div className="flex justify-center mr-5">
          <FiLogIn className="text-5xl text-black" />
        </div>

        <div className=" xl:flex lg:flex justify-center items-center">
          <div className="border-l-4 border-blue-500  lg:h-24 xl:h-24 "></div>
        </div>

        <div className="xl:flex xl:items-center lg:flex lg:items-center text-center xl:w-full xl:px-32 lg:w-full lg:px-32 space-y-5 xl:space-y-0 lg:space-y-0">
          <div className="text-2xl font-bold xl:flex-grow xl:text-left lg:flex-grow lg:text-left">
            Refer
          </div>

          <div className="flex justify-center xl:w-1/3 lg:w-1/3">
            <p className="text-2xl bg-blue-500 text-white font-bold rounded-full px-9 py-6  border-4 border-blue-300 ring-offset ring-4 ring-blue-400">
              2
            </p>
          </div>

          <div className="text-xl text-center flex-grow  xl:w-16  lg:w-16">
            Refer and complete the KYC of your customers.
          </div>
        </div>

        <div className=" flex justify-center items-center  mt-1">
          <div className="border-l-4 border-blue-500 lg:h-24 xl:h-24 "></div>
        </div>
        <div className="flex justify-center">
          <FiSend className="text-5xl text-black" />
        </div>
        <div className=" flex justify-center items-center">
          <div className="border-l-4 border-blue-500 lg:h-24 xl:h-32 "></div>
        </div>

        <div className="xl:flex xl:items-center lg:flex lg:items-center text-center w-full xl:px-32 lg:px-32 space-y-5 xl:space-y-0 lg:space-y-0">
          <div className="text-2xl font-bold xl:flex-grow xl:text-left lg:flex-grow lg:text-left">
            Account Opening
          </div>

          <div className="flex justify-center xl:w-1/3 lg:w-1/3">
            <p className="text-2xl bg-blue-500 text-white font-bold rounded-full px-9 py-6 ring-offset ring-4  border-4 border-blue-300 ring-blue-400">
              3
            </p>
          </div>

          <div className="text-xl text-center flex-grow xl:w-48 lg:w-48">
            Open an account for your customers.
          </div>
        </div>

        <div className=" flex justify-center items-center  mt-1">
          <div className="border-l-4 border-blue-500 lg:h-24 xl:h-24 "></div>
        </div>
        <div className="flex justify-center">
          <FiFileText className="text-5xl text-black" />
        </div>
        <div className=" flex justify-center items-center">
          <div className="border-l-4 border-blue-500 lg:h-24 xl:h-24 "></div>
        </div>
        <div className="xl:flex xl:items-center lg:flex lg:items-center text-center w-full xl:px-32 lg:px-32 space-y-5 xl:space-y-0 lg:space-y-0">
          <div className="text-2xl font-bold xl:flex-grow xl:text-left lg:flex-grow lg:text-left">
            Earn
          </div>

          <div className="flex justify-center xl:w-1/3 lg:w-1/3">
            <p className="text-2xl bg-blue-500 text-white font-bold rounded-full px-9 py-6 ring-offset  ring-4 ring-blue-400  border-4 border-blue-300">
              4
            </p>
          </div>

          <div className="text-xl text-center flex-grow xl:w-12 lg:w-12">
            Invite others and get rewarded instantly!
          </div>
        </div>
      </div>

      <div className="flex flex-col  items-center xl:mt-16 lg:mt-16 ">
        <h1
          data-aos="fade-up"
          className="xl:text-4xl lg:text-4xl  text-2xl font-bold"
        >
          Advantages with RBK Pay
        </h1>

        <div className="xl:flex lg:flex flex-col xl:flex-row lg:flex-row md:grid md:grid-cols-2 md:gap-x-8 lg:space-x-8 space-y-5 xl:space-y-0 lg:space-y-0 py-20 px-5 xl:px-5 lg:px-5 justify-center">
          <div
            data-aos="fade-up"
            className="bg-white shadow-2xl xl:w-60 xl:h-64 lg:w-52 lg:h-64 py-10  rounded-lg flex flex-col justify-start items-center duration-700 ease-in-out overflow-hidden transition-transform transform hover:scale-105"
          >
            <FaHandshake className="h-14 w-14 mb-4 text-blue-500 hover:text-black" />
            <div className="px-5 text-center">
              <p className="text-black text-xl font-semibold">
                Global Bank Partners
              </p>
              <span className="text-black text-base">
                Backed by trusted banks JP Morgan Chase.
              </span>
            </div>
          </div>

          <div
            data-aos="fade-up"
            className="bg-white shadow-2xl  xl:w-60 xl:h-64 lg:w-52 lg:h-64 py-10 rounded-lg flex flex-col justify-start items-center duration-700 ease-in-out overflow-hidden transition-transform transform hover:scale-105"
          >
            <FaExchangeAlt className="h-14 w-14 mb-4 text-blue-500 hover:text-black" />
            <div className="px-5 text-center">
              <p className="text-black text-xl font-semibold">Fast Transfers</p>
              <span className="text-black text-base">
                Receive international payments within 1 business day.
              </span>
            </div>
          </div>

          <div
            data-aos="fade-up"
            className="bg-white shadow-2xl  xl:w-60 xl:h-64 lg:w-52 lg:h-64 py-10 rounded-lg flex flex-col justify-start items-center duration-700 ease-in-out overflow-hidden transition-transform transform hover:scale-105"
          >
            <FaMoneyBillWave className="h-14 w-14 mb-4 text-blue-500 hover:text-black" />
            <div className="px-5 text-center">
              <p className="text-black text-xl font-semibold">
                No Transaction Limits
              </p>
              <span className="text-black text-base">
                Accept large payments on a single invoice.
              </span>
            </div>
          </div>

          <div
            data-aos="fade-up"
            className="bg-white shadow-2xl  xl:w-60 xl:h-64 lg:w-52 lg:h-64 py-10 rounded-lg flex flex-col justify-start items-center duration-700 ease-in-out overflow-hidden transition-transform transform hover:scale-105"
          >
            <FaReceipt className="h-14 w-14 mb-4 text-blue-500 hover:text-black" />
            <div className="px-5 text-center">
              <p className="text-black text-xl font-semibold">
                Flexible Fee Structures
              </p>
              <span className="text-black text-base">
                Tailored payment options for businesses of all sizes.
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="xl:max-w-1xl xl:mx-auto lg:max-w-4xl 2xl:max-w-full 2xl:px-40 lg:mx-auto xl:py-12 lg:py-12 py-10 md:mb-20 xl:mb-0 lg:mb-0 px-4 xl:px-0 lg:px-0">
        <h1 className="xl:text-3xl lg:text-3xl  text-2xl font-bold text-center mb-8">
          FAQs
        </h1>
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
};
export default Partners;
