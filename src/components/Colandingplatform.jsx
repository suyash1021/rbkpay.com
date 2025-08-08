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
      image: "/colanding.png",
      title: " Expertise in Co-Lending Solutions",
      description:
        "Our platform is built on years of expertise in the financial and technology sectors. We understand the complexities of co-lending and have developed a tailored solution that addresses the unique challenges faced by lenders and co-lenders.",
    },
    {
      image: "/colanding.png",
      title: "Seamless Integration with Existing Systems",
      description:
        "Avoid the hassle of complicated integrations. Our platform is designed to work seamlessly with your existing banking partners through API connections, ensuring a smooth transition without disrupting your current workflows.",
    },
    {
      image: "/colanding.png",
      title: "Scalable for Businesses of All Sizes",
      description:
        "Whether you're a startup or an established financial institution, our platform is designed to grow with you. Scale effortlessly, accommodate increasing transaction volumes and add new lending partners as your business expands.",
    },
    {
      image: "/colanding.png",
      title: "Cost-Effective & Time-Saving",
      description:
        "By leveraging our platform's existing multi-bank integration, you'll save valuable time and reduce costs associated with separate system integrations. Our ready-to-use tools and features cut down on operational overhead and increase efficiency.",
    },
    {
      image: "/colanding.png",
      title: "Customization to Fit Your Needs",
      description:
        "We recognize that no two businesses are the same. Our platform offers flexibility and customization, allowing you to tailor workflows, dashboards and transaction processes to suit your specific business requirements.",
    },
    {
      image: "/colanding.png",
      title: "24/7 Dedicated Support",
      description:
        "We are committed to your success. Our expert support team is available around the clock to assist you with any technical issues, questions or platform needs, ensuring your business runs smoothly at all times.",
    },
    {
      image: "/colanding.png",
      title: "Customization to Fit Your Needs",
      description:
        "We recognize that no two businesses are the same. Our platform offers flexibility and customization, allowing you to tailor workflows, dashboards and transaction processes to suit your specific business requirements.",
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
      <div className="xl:mt-16 lg:mt-16 mt-20 xl:flex lg:flex justify-between xl:px-20 lg:px-20 2xl:px-40 px-5 xl:space-x-20 lg:space-x-20 ">
        <div className="xl:w-1/2 lg:w-1/2 space-y-5 mt-14 mb-5 xl:mb-0 lg:mb-0">
          <h className="xl:text-4xl lg:text-4xl text-2xl font-bold">
            Co-lending platform
          </h>
          <br></br>
          <h className="xl:text-[16px] lg:text-[20px] text-[20px] font-medium">
            Starting from Escrow opening to Transaction management through
            co-lending Escrow accounts.
          </h>
          <p>
            Unlock the potential of collaborative lending with our innovative
            platform, connecting lenders and co-lenders for mutual financial
            success. Existing API Integration through existing multi-bank model.
            No separate integration requirement for bank separately (Offering
            through existing partner banks).
          </p>
          <div className="text-center  md:text-left ">
            <a href="/contact" className="inline-block">
              <button className="w-full xl:w-auto lg:w-auto text-white text-lg md:text-xl   bg-[#2575fc] hover:text-[#2575fc] hover:border-[#2575fc] border border-[#2575fc] hover:bg-white rounded-full font-bold py-3 md:py-4 px-6 md:px-8 focus:outline-none focus:shadow-outline">
                Contact Us
              </button>
            </a>
          </div>
        </div>

        <div className="relative xl:w-1/2 w-full xl:mt-20 lg:mt-20 mt-10 lg:w-1/2 xl:h-80 md:h-80 2xl:h-[500px] lg:h-80 h-60 ring ring-blue-500 ring-offset-0 rounded-xl">
          <img
            src="/colendins.jpg"
            className="absolute w-full h-full rounded-xl xl:right-4 xl:bottom-4 lg:right-4 lg:bottom-4"
          />
        </div>
      </div>

      <div className="text-center justify-center ml-86 xl:mt-32 lg:mt-32 mt-10 mb-10 font-bold xl:text-4xl lg:text-4xl md:text-4xl text-2xl">
        Key Features
      </div>

      <div className="xl:px-16 lg:px-16 px-5 2xl:flex 2xl:justify-center 2xl:mt-24">
        <div className="container grid grid-cols-1 mr-5 md:grid-cols-2 mb-10 gap-10">
          <div className="bg-slate-200 h-full w-full py-5 px-5 rounded-lg shadow-lg hover:shadow-2xl transform transition duration-300 hover:scale-105">
            <h4 className="text-xl font-semibold text-gray-900 mb-2 text-center">
              User-Friendly Interface
            </h4>
            <p className="text-gray-700 text-center">
              Benefit from an intuitive interface that simplifies navigation and
              delivers a smooth, seamless experience for monitoring and managing
              tasks efficiently.
            </p>
          </div>
          <div className="bg-slate-200 h-full w-full py-5 px-5 rounded-lg shadow-lg hover:shadow-2xl transform transition duration-300 hover:scale-105">
            <h4 className="text-xl font-semibold text-gray-900 mb-2 text-center">
              Collaborative Platform
            </h4>
            <p className="text-gray-700 text-center">
              A seamless platform designed for lenders and co-lenders, offering
              easy reconciliation and streamlined financial collaboration.
            </p>
          </div>
          <div className="bg-slate-200 h-full w-full py-5 px-5 rounded-lg shadow-lg hover:shadow-2xl transform transition duration-300 hover:scale-105">
            <h4 className="text-xl font-semibold text-gray-900 mb-2 text-center">
              Plug & Play Transaction Banking Services
            </h4>
            <p className="text-gray-700 text-center">
              Effortlessly access transaction banking services such as UPI
              AutoPay, NACH/eNACH, digital ledgers and payout services, all
              with a plug-and-play integration for streamlined financial
              operations.
            </p>
          </div>
          <div className="bg-slate-200 h-full w-full py-5 px-5 rounded-lg shadow-lg hover:shadow-2xl transform transition duration-300 hover:scale-105">
            <h4 className="text-xl font-semibold text-gray-900 mb-2 text-center">
              Detailed Transaction Reports
            </h4>
            <p className="text-gray-700 text-center">
              Gain access to in-depth transaction reports, providing valuable
              insights and enhanced control for more effective analysis and
              decision-making.
            </p>
          </div>
        </div>
      </div>
      <div
        data-aos="fade-up"
        className="flex justify-center xl:text-4xl lg:text-4xl text-2xl xl:mt-32 lg:mt-32 font-bold xl:mb-5 lg:mb-5  xl:pt-0 md:pt-0 lg:pt-0 2xl:pt-0"
      >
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
