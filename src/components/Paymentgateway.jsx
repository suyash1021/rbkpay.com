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
      image: "/payment.png",
      title: " Expertise in Supply Chain Finance Solutions",
      description:
        "Whether you're a small business or a large enterprise, our payment gateway is designed to meet the needs of businesses across various sectors.",
    },
    {
      image: "/payment.png",
      title: "Seamless Integration with Customizable APIs",
      description:
        "Our customizable payment APIs offer a flexible, plug-and-play solution for businesses to integrate the payment gateway into their existing systems effortlessly. ",
    },
    {
      image: "/payment.png",
      title: " Advanced Fraud Prevention and Security Measures",
      description:
        "Security is our top priority. With state-of-the-art fraud detection mechanisms and real-time monitoring, we ensure that your transactions are secure and protected from fraudulent activities.",
    },
    {
      image: "/payment.png",
      title: "Real-Time Reporting and Analytics",
      description:
        "Make informed financial decisions with our comprehensive reporting tools and real-time analytics. Gain actionable insights into transaction patterns, customer behavior and financial performance, empowering you to optimize your payment strategies and improve business outcomes.",
    },
    {
      image: "/payment.png",
      title: "Enhanced Operational Agility",
      description:
        "Rbk Pay is designed to help businesses improve their operational agility. With fast, secure and reliable payment processing, our platform reduces the friction in financial transactions, ensuring that your business runs smoothly and efficiently.",
    },
    {
      image: "/payment.png",
      title: "Tailored Solutions for Diverse Business Needs",
      description:
        "We understand that every business has unique payment requirements. That's why our platform is built to offer tailored solutions, ensuring that our gateway can adapt to various industries and business models with ease.",
    },
    {
      image: "/payment.png",
      title: "Dedicated 24/7 Support",
      description:
        "Our team of payment experts is available around the clock to ensure your business runs without interruption. Whether you need technical assistance or have questions about our services, we are here to support you every step of the way.",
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
      <div className="xl:mt-16 lg:mt-16 mt-20 xl:flex lg:flex justify-between xl:px-20 2xl:px-40 lg:px-20 px-5 lg:space-x-20 xl:space-x-20 ">
        <div className="xl:w-1/2 lg:w-1/2 space-y-5 mt-14 mb-5  xl:mb-0 lg:mb-0">
          <h className="xl:text-4xl lg:text-4xl text-2xl font-bold ">
            Payment gateway
          </h>
          <br></br>
          <h className="xl:text-[16px] lg:text-[20px]  text-[20px]  font-medium">
            By combining advanced technology with a user-friendly design, our
            platform guarantees secure and efficient payment processing.
          </h>
          <p>
            Our solution not only ensures seamless and secure payments but also
            boosts operational efficiency and customer satisfaction. With a
            range of features designed to meet diverse business requirements,
            Payment gateway empowers enterprises to excel in the digital
            economy.
          </p>
          <div className="text-center  md:text-left ">
            <a href="/contact" className="inline-block">
              <button className="w-full xl:w-auto lg:w-auto text-white text-lg md:text-xl   bg-[#2575fc] hover:text-[#2575fc] hover:border-[#2575fc] border border-[#2575fc] hover:bg-white rounded-full font-bold py-3 md:py-4 px-6 md:px-8 focus:outline-none focus:shadow-outline">
                Contact Us
              </button>
            </a>
          </div>
        </div>
        <div className=" relative xl:w-1/2 w-full  lg:w-1/2 xl:mt-20 lg:mt-20 mt-10 xl:h-80 2xl:h-[500px] md:h-80 lg:h-80 h-60 ring ring-blue-500 ring-offset-0 rounded-xl ">
          <img
            src="/payment.jpg"
            className=" absolute  w-full h-full  rounded-xl xl:right-4 xl:bottom-4 lg:right-4 lg:bottom-4"
          />
        </div>
      </div>
      <div className="text-center justify-center ml-86  mb-10 font-bold  xl:text-4xl lg:text-4xl md:text-4xl text-2xl xl:mt-32 lg:mt-32 mt-10">
        Key Features
      </div>
      {/* <div class="grid grid-cols-1 sm:grid-cols-2 gap-8 p-8">
        <div class="flex items-start space-x-4">
          <div class="text-blue-600">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              stroke="currentColor"
              class="w-6 h-6 text-blue-600"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M3 10l9 4 9-4-9-4-9 4zM3 10v6l9 4 9-4v-6M3 16l9 4 9-4"
              ></path>
            </svg>
          </div>
          <div>
            <h3 class="text-lg font-bold">Multi-Currency Support</h3>
            <p class="text-gray-600">
              Streamline international transactions with our multi-currency
              support, allowing for effortless payments across borders and
              enhancing global business operations.
            </p>
          </div>
        </div>

        <div class="flex items-start space-x-4">
          <div class="text-blue-600">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              stroke="currentColor"
              class="w-6 h-6 text-blue-600"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M3 10l9 4 9-4-9-4-9 4zM3 10v6l9 4 9-4v-6M3 16l9 4 9-4"
              ></path>
            </svg>
          </div>
          <div>
            <h3 class="text-lg font-bold">Advanced Fraud Prevention</h3>
            <p class="text-gray-600">
              Safeguard your transactions with cutting-edge fraud detection and
              real-time monitoring, ensuring robust protection against
              fraudulent activities.
            </p>
          </div>
        </div>

        <div class="flex items-start space-x-4">
          <div class="text-blue-600">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              stroke="currentColor"
              class="w-6 h-6 text-blue-600"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M3 10l9 4 9-4-9-4-9 4zM3 10v6l9 4 9-4v-6M3 16l9 4 9-4"
              ></path>
            </svg>
          </div>
          <div>
            <h3 class="text-lg font-bold">Customizable Payment APIs</h3>
            <p class="text-gray-600">
              Our flexible APIs enable seamless integration of the payment
              gateway into existing systems, enhancing operational efficiency
              and allowing businesses to tailor the solution to their unique
              needs.
            </p>
          </div>
        </div>

        <div class="flex items-start space-x-4">
          <div class="text-blue-600">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              stroke="currentColor"
              class="w-6 h-6 text-blue-600"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M3 10l9 4 9-4-9-4-9 4zM3 10v6l9 4 9-4v-6M3 16l9 4 9-4"
              ></path>
            </svg>
          </div>
          <div>
            <h3 class="text-lg font-bold">
              Comprehensive Reporting and Analytics
            </h3>
            <p class="text-gray-600">
              Access detailed transaction reports and powerful analytics,
              providing actionable insights that empower businesses to optimize
              their financial strategies and drive informed decision-making.
            </p>
          </div>
        </div>
      </div> */}
      <div className="xl:px-16 lg:px-16 px-5 2xl:flex 2xl:justify-center 2xl:mt-24">
        <div className="container grid grid-cols-1 mr-5 md:grid-cols-2 mb-10 gap-10">
          <div className="bg-slate-200 h-full w-full py-5 px-5 rounded-lg shadow-lg hover:shadow-2xl transform transition duration-300 hover:scale-105">
            <div className="text-blue-600">
              
            </div>
            <h4 className="text-xl font-semibold text-gray-900 mb-2 text-center">
              Multi-Currency Support
            </h4>
            <p className="text-gray-700 text-center">
              Streamline international transactions with our multi-currency
              support, allowing for effortless payments across borders and
              enhancing global business operations.
            </p>
          </div>
          <div className="bg-slate-200 h-full w-full py-5 px-5 rounded-lg shadow-lg hover:shadow-2xl transform transition duration-300 hover:scale-105">
            <div className="text-blue-600">
              
            </div>
            <h4 className="text-xl font-semibold text-gray-900 mb-2 text-center">
              Advanced Fraud Prevention
            </h4>
            <p className="text-gray-700 text-center">
              Safeguard your transactions with cutting-edge fraud detection and
              real-time monitoring, ensuring robust protection against
              fraudulent activities.
            </p>
          </div>
          <div className="bg-slate-200 h-full w-full py-5 px-5 rounded-lg shadow-lg hover:shadow-2xl transform transition duration-300 hover:scale-105">
            <div className="text-blue-600">
              
            </div>
            <h4 className="text-xl font-semibold text-gray-900 mb-2 text-center">
              Customizable Payment APIs
            </h4>
            <p className="text-gray-700 text-center">
              Our flexible APIs enable seamless integration of the payment
              gateway into existing systems, enhancing operational efficiency
              and allowing businesses to tailor the solution to their unique
              needs.
            </p>
          </div>
          <div className="bg-slate-200 h-full w-full py-5 px-5 rounded-lg shadow-lg hover:shadow-2xl transform transition duration-300 hover:scale-105">
            <div className="text-blue-600">
              
            </div>
            <h4 className="text-xl font-semibold text-gray-900 mb-2 text-center">
              Comprehensive Reporting and Analytics
            </h4>
            <p className="text-gray-700 text-center">
              Access detailed transaction reports and powerful analytics,
              providing actionable insights that empower businesses to optimize
              their financial strategies and drive informed decision-making.
            </p>
          </div>
        </div>
      </div>
      <div className="text-center justify-center ml-86  xl:mb-10 lg:mb-10 font-bold xl:text-4xl lg:text-4xl text-2xl xl:mt-32 lg:mt-32">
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
