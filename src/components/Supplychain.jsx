// import React, { useState, useEffect } from "react";
// import { FiLogIn, FiSend, FiFileText, FiDollarSign } from "react-icons/fi";
// import {
//   FaHandshake,
//   FaExchangeAlt,
//   FaMoneyBillWave,
//   FaReceipt,
// } from "react-icons/fa";
// import {
//   FaGift,
//   FaHeadset,
//   FaChartLine,
//   FaUsers,
//   FaMoneyCheckAlt,
// } from "react-icons/fa";
// import AOS from "aos";
// import "aos/dist/aos.css"; // Import AOS styles
// const FaqItem = ({ question, answer, isOpen, onClick }) => {
//   useEffect(() => {
//     AOS.init({
//       duration: 800, // Animation duration
//       easing: "ease-in-out", // Easing function
//       offset: 150, // Offset (in px) for triggering animations
//       once: false, // Whether animation should happen only once
//     });
//   }, []);

//   return (
//     <div className="border rounded-lg px-4 border-gray-200">
//       <button
//         className="w-full text-left py-4 text-lg font-semibold focus:outline-none"
//         onClick={onClick}
//       >
//         <div className="flex justify-between items-center text-[21px]">
//           {/* Conditional color based on the isOpen state */}
//           <span className={isOpen ? "text-blue-500" : "text-black"}>
//             {question}
//           </span>
//           <span>{isOpen ? "-" : "+"}</span>
//         </div>
//       </button>
//       {isOpen && <p className="py-2 text-gray-600">{answer}</p>}
//     </div>
//   );
// };
// const Partners = () => {
//   const steps = [
//     {
//       id: 1,
//       number: "01",
//       title: "Sign Up",
//       description: "Sign up and complete the KYC to become a partner.",
//       icon: <FiLogIn className="text-6xl text-blue-500 " />,
//     },
//     {
//       id: 2,
//       number: "02",
//       title: "Refer",
//       description: "Refer and complete the KYC of your customers.",
//       icon: <FiSend className="text-6xl text-blue-500 " />,
//     },
//     {
//       id: 3,
//       number: "03",
//       title: "Account Opening",
//       description: "Open an account for your customers.",
//       icon: <FiFileText className="text-6xl text-blue-500 " />,
//     },
//     {
//       id: 4,
//       number: "04",
//       title: "Earn",
//       description: "Invite others and get rewarded instantly!",
//       icon: <FiDollarSign className="text-6xl text-blue-500 " />,
//     },
//   ];
//   const [openIndex, setOpenIndex] = useState(null);
//   const faqData = [
//     {
//       question: "Who can become an RBK Pay Partner?",
//       answer:
//         "Any individual, proprietary firm, partnership firm (including LLP) or private limited company can register as a partner with RBK Pay.",
//     },
//     {
//       question: "How long does the partner onboarding process take?",
//       answer:
//         "After submitting the contact form, our team will reach out on the same day. The partner code is generated the same day, following KYC submission.",
//     },
//     {
//       question: "What are the criteria for referring customers?",
//       answer:
//         "You can refer any client with a valid Import Export Code (IEC) and a need for international payment solutions.",
//     },
//     {
//       question: "What details are required to refer a customer?",
//       answer:
//         "To refer a customer, simply provide their name, email, phone number, and company name.",
//     },
//     {
//       question:
//         "Can I register as a partner if I'm an existing RBK Pay merchant?",
//       answer:
//         "Yes, existing RBK Pay merchants can also register as partners. You'll manage your merchant account and have access to the Partner Dashboard to add new customers, track their transactions, and earn commissions.",
//     },
//   ];
//   const handleFaqClick = (index) => {
//     setOpenIndex(openIndex === index ? null : index); // Toggle open/close
//   };

//   return (
//     <>
//       <div className="xl:mt-10 lg:mt-32 mt-10 xl:flex justify-between xl:px-28 lg:px-20 px-5 xl:space-x-20 ">
//         <div className="xl:w-1/2 lg:w-1/2 space-y-5 mt-14 mb-5  xl:mb-0 lg:mb-0">
//           <h className="xl:text-3xl lg:text-3xl text-2xl font-bold ">
//             Our Supply Chain Financing (SCF) platform .
//           </h>
//           <br></br>
//           <h className="xl:text-[16px] lg:text-[20px]  text-[20px]  font-medium">
//             offers a streamlined and effective solution for funding within the
//             supply chain ecosystem.
//           </h>
//           <p>
//             It enables smooth cash flow between suppliers, manufacturers, and
//             distributors, ensuring liquidity at every stage. By utilizing SCF,
//             businesses can enhance cash flow, lower working capital demands, and
//             strengthen their financial stability. The platform seamlessly
//             integrates with existing ERP systems, providing real-time
//             transaction visibility and control, making it an essential tool for
//             optimizing supply chain financing.
//           </p>
//           {/* <button className=" py-2.5 px-4 bg-blue-500 hover:bg-white border hover:border-blue-500 hover:text-blue-500 font-semibold  rounded-full text-white">
//             Become a Channel Partner
//           </button> */}
//         </div>
//         <div className=" relative xl:w-1/2 w-full mt-20 lg:w-1/2 h-80 ring ring-blue-500 ring-offset-0 rounded-xl">
//           <img
//             src="/chainfunding.jpg"
//             className=" absolute  w-full h-full  rounded-xl xl:right-4 xl:bottom-4"
//           />
//         </div>
//       </div>
//       <div className="text-center justify-center ml-86 mt-20 mb-10 font-bold text-4xl">
//         Why Choose Our RBK Pay?
//       </div>

//       <div className="px-5">
//         <div className="container grid grid-cols-1 mr-5 md:grid-cols-2 mb-10 gap-10">
//           <div className="bg-slate-200 h-full w-full py-5 px-5 rounded-lg shadow-lg hover:shadow-2xl transform transition duration-300 hover:scale-105">
//             <div className="text-blue-600">
//               <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 fill="none"
//                 stroke="currentColor"
//                 className="w-6 h-6 text-blue-600"
//                 viewBox="0 0 24 24"
//               >
//                 <path
//                   stroke-linecap="round"
//                   stroke-linejoin="round"
//                   stroke-width="2"
//                   d="M3 10l9 4 9-4-9-4-9 4zM3 10v6l9 4 9-4v-6M3 16l9 4 9-4"
//                 ></path>
//               </svg>
//             </div>
//             <h4 className="text-xl font-semibold text-gray-900 mb-2 text-center">
//               Dynamic Discounting
//             </h4>
//             <p className="text-gray-700 text-center">
//               Provides suppliers with early payment options in exchange for
//               discounts, helping to optimize cash flow for both suppliers and
//               buyers.
//             </p>
//           </div>
//           <div className="bg-slate-200 h-full w-full py-5 px-5 rounded-lg shadow-lg hover:shadow-2xl transform transition duration-300 hover:scale-105">
//             <div className="text-blue-600">
//               <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 fill="none"
//                 stroke="currentColor"
//                 className="w-6 h-6 text-blue-600"
//                 viewBox="0 0 24 24"
//               >
//                 <path
//                   stroke-linecap="round"
//                   stroke-linejoin="round"
//                   stroke-width="2"
//                   d="M3 10l9 4 9-4-9-4-9 4zM3 10v6l9 4 9-4v-6M3 16l9 4 9-4"
//                 ></path>
//               </svg>
//             </div>
//             <h4 className="text-xl font-semibold text-gray-900 mb-2 text-center">
//               Multi-tier Financing
//             </h4>
//             <p className="text-gray-700 text-center">
//               Enables financing at multiple levels of the supply chain, ensuring
//               consistent liquidity from suppliers to distributors.
//             </p>
//           </div>
//           <div className="bg-slate-200 h-full w-full py-5 px-5 rounded-lg shadow-lg hover:shadow-2xl transform transition duration-300 hover:scale-105">
//             <div className="text-blue-600">
//               <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 fill="none"
//                 stroke="currentColor"
//                 className="w-6 h-6 text-blue-600"
//                 viewBox="0 0 24 24"
//               >
//                 <path
//                   stroke-linecap="round"
//                   stroke-linejoin="round"
//                   stroke-width="2"
//                   d="M3 10l9 4 9-4-9-4-9 4zM3 10v6l9 4 9-4v-6M3 16l9 4 9-4"
//                 ></path>
//               </svg>
//             </div>
//             <h4 className="text-xl font-semibold text-gray-900 mb-2 text-center">
//               Automated Invoice Processing
//             </h4>
//             <p className="text-gray-700 text-center">
//               Simplifies and automates invoice management, minimizing manual
//               tasks and speeding up payment cycles.
//             </p>
//           </div>
//           <div className="bg-slate-200 h-full w-full py-5 px-5 rounded-lg shadow-lg hover:shadow-2xl transform transition duration-300 hover:scale-105">
//             <div className="text-blue-600">
//               <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 fill="none"
//                 stroke="currentColor"
//                 className="w-6 h-6 text-blue-600"
//                 viewBox="0 0 24 24"
//               >
//                 <path
//                   stroke-linecap="round"
//                   stroke-linejoin="round"
//                   stroke-width="2"
//                   d="M3 10l9 4 9-4-9-4-9 4zM3 10v6l9 4 9-4v-6M3 16l9 4 9-4"
//                 ></path>
//               </svg>
//             </div>
//             <h4 className="text-xl font-semibold text-gray-900 mb-2 text-center">
//               Real-time Analytics and Reporting
//             </h4>
//             <p className="text-gray-700 text-center">
//               Delivers immediate insights into financial transactions,
//               empowering proactive decision-making and effective risk
//               management.
//             </p>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };
// export default Partners;
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import AOS from "aos"; // Import AOS once
import "aos/dist/aos.css"; // Import AOS styles
import {
  FaHandshake,
  FaExchangeAlt,
  FaMoneyBillWave,
  FaReceipt,
  FaGift,
  FaHeadset,
  FaChartLine,
  FaUsers,
  FaMoneyCheckAlt,
} from "react-icons/fa";
import { FiLogIn, FiSend, FiFileText, FiDollarSign } from "react-icons/fi";
import { useEffect, useState } from "react";

const Colandingplatform = () => {
  const boxContent = [
    {
      image: "/funding.png",
      title: " Expertise in Supply Chain Finance Solutions",
      description:
        "We specialize in delivering cutting-edge SCF solutions tailored to meet the unique needs of businesses across various industries. Our platform is designed to facilitate efficient funding for all supply chain participants, from suppliers to distributors.",
    },
    {
      image: "/funding.png",
      title: "Seamless ERP Integration",
      description:
        "Our platform integrates effortlessly with your existing ERP systems, providing real-time visibility and control over your financial transactions. No need for disruptive system changes—our SCF platform works within your existing infrastructure, ensuring a smooth and efficient transition.",
    },
    {
      image: "/funding.png",
      title: " End-to-End Financial Optimization",
      description:
        "We provide a comprehensive solution that covers every aspect of supply chain financing, from dynamic discounting to multi-tier financing. Our platform helps optimize cash flow, reduce working capital requirements and increase overall financial stability.",
    },
    {
      image: "/funding.png",
      title: "Real-Time Visibility & Control",
      description:
        "Gain full control over your supply chain finances with our real-time analytics and reporting tools. Monitor cash flows, track invoices and manage payment cycles with instant data and insights that empower proactive decision-making.",
    },
    {
      image: "/funding.png",
      title: "Automation for Efficiency",
      description:
        "Our automated invoice processing significantly reduces manual workload and human error. By streamlining operations, we accelerate payment cycles and improve operational efficiency, allowing businesses to focus on growth rather than administrative tasks.",
    },
    {
      image: "/funding.png",
      title: "Multi-Tier Financing Support",
      description:
        "Our SCF platform supports financing at every level of the supply chain. Whether it's suppliers, manufacturers or distributors, we ensure that liquidity is available at each stage, enabling a smoother and more resilient supply chain.",
    },
    {
      image: "/funding.png",
      title: "Dedicated 24/7 Support",
      description:
        "Our expert support team is available around the clock to assist with any technical or operational issues. We are committed to ensuring that your supply chain financing runs smoothly at all times.",
    },
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 5,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    responsive: [
      {
        breakpoint: 1536,
        settings: {
          slidesToShow: 4,
        },
      },
      {
        breakpoint: 1280,
        settings: {
          slidesToShow: 4,
        },
      },
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 3,
        },
      },

      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
    appendDots: (dots) => (
      <div>
        <ul className="slick-dots flex justify-center mt-4">{dots}</ul>
      </div>
    ),
    customPaging: (i) => (
      <div className="dot bg-blue-500 hover:bg-white border border-blue-500 w-4 h-4 rounded-full"></div>
    ),
  };

  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: "ease-in-out",
      offset: 150,
      once: false,
    });
  }, []);

  return (
    <>
      <div className="xl:mt-16 lg:mt-16 mt-20 xl:flex lg:flex justify-between xl:px-20 lg:px-20 2xl:px-40 px-5 lg:space-x-20 xl:space-x-20 ">
        <div className="xl:w-1/2 lg:w-1/2 space-y-5 mt-14 mb-5  xl:mb-0 lg:mb-0">
          <h className="xl:text-4xl lg:text-4xl text-2xl font-bold ">
            Supply chain funding
          </h>
          <br></br>
          <h className="xl:text-[16px] lg:text-[20px]  text-[20px]  font-medium">
            offers a streamlined and effective solution for funding within the
            supply chain ecosystem.{" "}
          </h>
          <p>
            It enables smooth cash flow between suppliers, manufacturers and
            distributors, ensuring liquidity at every stage. By utilizing SCF,
            businesses can enhance cash flow, lower working capital demands and
            strengthen their financial stability. The platform seamlessly
            integrates with existing ERP systems, providing real-time
            transaction visibility and control, making it an essential tool for
            optimizing supply chain financing.{" "}
          </p>
          <div className="text-center  md:text-left ">
            <a href="/contact" className="inline-block">
              <button className="w-full xl:w-auto lg:w-auto text-white text-lg md:text-xl   bg-[#2575fc] hover:text-[#2575fc] hover:border-[#2575fc] border border-[#2575fc] hover:bg-white rounded-full font-bold py-3 md:py-4 px-6 md:px-8 focus:outline-none focus:shadow-outline">
                Contact Us
              </button>
            </a>
          </div>
        </div>
        <div className=" relative xl:w-1/2 w-full xl:mt-20 lg:mt-20 mt-10 xl:h-80 md:h-80 lg:h-80 2xl:h-[500px] h-60 lg:w-1/2  ring ring-blue-500 ring-offset-0 rounded-xl">
          <img
            src="/chain.jpg"
            className=" absolute  w-full h-full  rounded-xl xl:right-4 xl:bottom-4 lg:right-4 lg:bottom-4"
          />
        </div>{" "}
      </div>

      <div className="text-center justify-center ml-86 xl:mt-32 lg:mt-32 mt-10 mb-10 font-bold xl:text-4xl lg:text-4xl md:text-4xl text-2xl">
        Key Features
      </div>
      <div className="xl:px-16 lg:px-16 px-5 2xl:flex 2xl:justify-center 2xl:mt-24">
        <div className="container grid grid-cols-1 mr-5 md:grid-cols-2 mb-10 gap-10">
          <div className="bg-slate-200 h-full w-full py-5 px-5 rounded-lg shadow-lg hover:shadow-2xl transform transition duration-300 hover:scale-105">
            <div className="text-blue-600">
              
            </div>
            <h4 className="text-xl font-semibold text-gray-900 mb-2 text-center">
              Dynamic Discounting
            </h4>
            <p className="text-gray-700 text-center">
              Provides suppliers with early payment options in exchange for
              discounts, helping to optimize cash flow for both suppliers and
              buyers.
            </p>
          </div>
          <div className="bg-slate-200 h-full w-full py-5 px-5 rounded-lg shadow-lg hover:shadow-2xl transform transition duration-300 hover:scale-105">
            <div className="text-blue-600">
              
            </div>
            <h4 className="text-xl font-semibold text-gray-900 mb-2 text-center">
              Multi-tier Financing
            </h4>
            <p className="text-gray-700 text-center">
              Enables financing at multiple levels of the supply chain, ensuring
              consistent liquidity from suppliers to distributors.
            </p>
          </div>
          <div className="bg-slate-200 h-full w-full py-5 px-5 rounded-lg shadow-lg hover:shadow-2xl transform transition duration-300 hover:scale-105">
            <div className="text-blue-600">
             
            </div>
            <h4 className="text-xl font-semibold text-gray-900 mb-2 text-center">
              Automated Invoice Processing
            </h4>
            <p className="text-gray-700 text-center">
              Simplifies and automates invoice management, minimizing manual
              tasks and speeding up payment cycles.
            </p>
          </div>
          <div className="bg-slate-200 h-full w-full py-5 px-5 rounded-lg shadow-lg hover:shadow-2xl transform transition duration-300 hover:scale-105">
            <div className="text-blue-600">
             
            </div>
            <h4 className="text-xl font-semibold text-gray-900 mb-2 text-center">
              {" "}
              Real-time Analytics and Reporting
            </h4>
            <p className="text-gray-700 text-center">
              Delivers immediate insights into financial transactions,
              empowering proactive decision-making and effective risk
              management.{" "}
            </p>
          </div>
        </div>
      </div>
      <div className="text-center justify-center ml-86   xl:mb-10 lg:mb-10 font-bold  xl:text-4xl lg:text-4xl text-2xl xl:mt-32 lg:mt-32">
        Why Choose Our RBK Pay?
      </div>
      <div className="container mx-auto px-4 mb-20 pt-10">
        <div className="xl:px-10 lg:px-10 px-7">
          <Slider {...settings}>
            {boxContent.map((content, index) => (
              <div key={index} className="px-2">
                <div className="bg-white mb-8 h-80 cursor-pointer transition-transform duration-300 transform hover:scale-105 shadow-lg border text-blue-500 mx-auto p-4 text-center">
                  <img
                    src={content.image}
                    alt={content.title}
                    className="mb-2 mx-auto"
                    style={{ height: "40px", width: "40px" }} // Adjusted size
                  />
                  <h1 className="text-lg font-bold mb-1">{content.title}</h1>
                  <p className="text-sm text-black">{content.description}</p>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </>
  );
};

export default Colandingplatform;
