import React, { useState } from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import "react-phone-input-2/lib/style.css";
import PhoneInput from "react-phone-input-2";
import Alert from "./Alert";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
const ContactForm = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    companyName: "",
    message: "",
    products: [],
  });
  const [showAlert, setShowAlert] = useState(false);
  const [isChecked, setIsChecked] = useState(false);

  const productsList = [
    "Inward Payments",
    "Outward Payments",
    "Supply Chain Funding",
    "Co-lending Platform",
    "Payment Gateway",
    "Lc discounting ",
    "Trade finance ",
  ];

  const handleSubmit = (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("fullName", formData.fullName);
    data.append("email", formData.email);
    data.append("phone", formData.phone);
    data.append("companyName", formData.companyName);
    data.append("message", formData.message);
    data.append("products", formData.products.join(", "));

    // Send the form data to the PHP file
    fetch("https://rbkpay.in/api/send-email.php", {
      method: "POST",
      body: data,
    })
      .then((response) => response.text())
      .then((result) => {
        console.log(result);
        setShowAlert(true);

        setFormData({
          fullName: "",
          phone: "",
          email: "",
          companyName: "",
          message: "",
          products: [],
        });

        // Reset checkbox state
        setIsChecked(false);
      })
      .catch((error) => {
        console.error("Error:", error);
      });
  };

  const closeAlert = () => {
    setShowAlert(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleProductChange = (e) => {
    const { value, checked } = e.target;
    setFormData({
      ...formData,
      products: checked
        ? [...formData.products, value]
        : formData.products.filter((product) => product !== value),
    });
  };

  const boxContent = [
    { image: "/OSG.png", title: "" },
    { image: "/FINNOVA.jpg", title: "" },
    { image: "/RBKTECH.png ", title: "" },
    { image: "/RUBBEX.png", title: "" },
    { image: "/positive-zone-logo.png", title: "  " },
    { image: "/LUMIVERSE.webp", title: "  " },
  ];


  const settings = {
    dots: false,
    infinite: true,
    speed: 1000,
    slidesToShow: 5,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,
    responsive: [
      {
        breakpoint: 1536, // 2xl
        settings: {
          slidesToShow: 4,
        },
      },
      {
        breakpoint: 1280, // xl
        settings: {
          slidesToShow: 4,
        },
      },
      {
        breakpoint: 1200, // lg
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 768, // md
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 640, // sm
        settings: {
          slidesToShow: 1,
        },
      },
    ],
    appendDots: (dots) => (
      <div>
        <ul style={{ display: "flex", justifyContent: "center" }}>{dots}</ul>
      </div>
    ),
  };


  return (
    <>
      <div className="bg-gradient-to-tr border pb-10 from-[#DFE9FD] via-[#FEFEFF] to-[#FFFFFF]">
        <div className="flex flex-col lg:flex-row items-start justify-center p-8">
          <div className="w-full lg:w-1/2 mt-12 lg:mt-48 text-black lg:pr-16  md:px-8">
            <h1 className="text-3xl lg:text-7xl md:text-4xl font-bold mb-4">
              Contact our sales team
            </h1>
            <p className="mb-4 text-[18px] md:text-[20px] lg:text-[20px] text-gray-600">
              Looking for more information or want to try our products? Leave
              your contact details and our dedicated representative will be in
              touch soon.
            </p>
            <a
              href="faq"
              className="text-[18px] xl:text-[20px] text-gray-600 mt-8"
            >
              Check out our FAQs{" "}
              <span className="font-medium text-blue-700 hover:text-blue-1000 hover:font-bold cursor-pointer">
                here →
              </span>
            </a>
          </div>

          <div className="bg-blue-500 rounded-3xl mt-5 w-full  md:ml-5 xl:mt-20 md:w-auto  lg:w-auto lg:mt-20 md:mt-20">
            <div className="bg-white p-4 lg:p-8 md:p-8 mt-6 rounded-3xl border-4 lg:border-8 md:border-8 border-blue-500 shadow-lg w-full max-w-md mx-auto md:w-auto lg:w-auto lg:max-w-lg md:max-w-full">
              <form onSubmit={handleSubmit}>
                <div className="mb-4 relative">
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    className="mt-1 p-2 w-full border border-gray-300 rounded-md peer"
                    required
                  />
                  <label
                    htmlFor="fullName"
                    className="absolute left-2 top-3 transform transition-all duration-200 text-[16px] text-gray-500 peer-focus:hidden peer-valid:hidden"
                  >
                    Full Name
                  </label>
                </div>

                <div className="flex mt-1 mb-4">
                  <div className="relative w-full">
                    <PhoneInput
                      country={"in"}
                      value={formData.phone}
                      onChange={(value, countryData) => {
                        setFormData({ ...formData, phone: value });
                      }}
                      inputProps={{
                        name: "phone",
                        required: true,
                        autoFocus: true,
                      }}
                      className="peer"
                    />
                  </div>
                </div>

                <div className="mb-4 relative">
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="mt-1 p-2 w-full border border-gray-300 rounded-md peer"
                    required
                  />
                  <label
                    htmlFor="email"
                    className="absolute left-2 top-3 transform transition-all duration-200 text-base text-[16px] text-gray-500 peer-focus:hidden peer-valid:hidden"
                  >
                    Email
                  </label>
                </div>

                <div className="mb-4 relative">
                  <input
                    type="text"
                    id="companyName"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleChange}
                    className="mt-1 p-2 w-full border border-gray-300 rounded-md peer"
                    required
                  />
                  <label
                    htmlFor="companyName"
                    className="absolute left-2 top-3 transform transition-all duration-200 text-base text-[16px] text-gray-500 peer-focus:hidden peer-valid:hidden"
                  >
                    Company
                  </label>
                </div>

                <div className="mb-4 relative">
                  <textarea
                    type="text"
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className="mt-1 p-2 w-full border border-gray-300 rounded-md peer"
                    required
                  />
                  <label
                    htmlFor="message"
                    className="absolute left-2 top-2  transform transition-all duration-200 text-base text-[16px] text-gray-500  peer-focus:hidden peer-valid:hidden"
                  >
                    Note for Us
                  </label>
                </div>

                <h3 className="text-lg mb-2 text-[15px] text-gray-500">
                  Select Products
                </h3>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  {productsList.map((product, index) => (
                    <label
                      key={index}
                      className="flex items-center space-x-2 text-[15px] text-gray-500"
                    >
                      <input
                        type="checkbox"
                        value={product}
                        onChange={handleProductChange}
                        className="form-checkbox h-4 w-4"
                      />
                      <span>{product}</span>
                    </label>
                  ))}
                </div>

                <div className="mb-4">
                  <label className="inline-flex items-start cursor-pointer">
                    <input
                      type="checkbox"
                      className="form-checkbox text-blue-500 mt-1"
                      checked={isChecked}
                      onChange={() => setIsChecked(!isChecked)}
                      required
                    />
                    <span className="ml-2 text-[15px] text-gray-500">
                      I hereby agree to receive promotions regarding products
                      and services from RBK Pay.
                    </span>
                  </label>
                </div>

                <div className="text-center">
                  <button
                    type="submit"
                    className="bg-blue-500 text-white px-4 py-2 rounded-full hover:bg-white hover:text-blue-500 border-2 hover:border-blue-500 transition"
                  >
                    &nbsp;&nbsp;Submit&nbsp;&nbsp;
                  </button>
                </div>
              </form>
            </div>
            {showAlert && (
              <Alert
                message="Thank you for contacting us! Our team will connect with you shortly."
                onClose={closeAlert}
              />
            )}
          </div>
        </div>

        <div className="hidden xl:flex 2xl:ml-32 lg:flex 2xl:flex">
          <div className="flex flex-col lg:flex-row  2xl:flex-row md:flex-row xl:flex-row w-full items-center justify-center p-10 space-y-8 md:space-y-0 xl:space-y-0 2xl:space-y-0 xl:space-x-8 lg:space-x-8 2xl:space-x-8">
            <div className=" to-blue-500r relative pb-6 rounded-lg flex flex-col w-full space-y-6">
              <div className="flex flex-col xl:flex-row  2xl:flex-row lg:flex-row  items-center justify-center  space-y-8 xl:space-y-0 xl:space-x-8 2xl:space-x-8 lg:space-x-8">
                <div className="flex justify-start mr-0 xl:mr-96 lg:mr-96 2xl:w-1/2 absolute -top-24 xl:w-1/2 w-1/2 md:w-1/2 lg:w-1/2">
                  <img
                    src="/contactus.jpg"
                    alt="Support Team"
                    className="rounded-lg 2xl:mr-42  2xl:h-74 2xl:w-2/4 xl:mr-42 w-6  xl:h-74 xl:w-3/4 lg:mr-42 2xl:mr-42 lg:h-74 lg:w-3/4 md:mr-42  md:h-96"
                  />
                </div>
              </div>
              <div className="ml-72 2xl:ml-96 mt-0">
                <div className="xl:w-1/2 2xl:w-1/2 md:w-1/2 lg:w-1/2 pt-0 ml-96 space-y-4">
                  <h2 className="text-5xl mt-20 font-bold">Contact support</h2>
                  <p className="text-[17px] text-gray-500">
                    Start an online conversation with our customer service team
                    to get immediate support.
                  </p>
                  <div className="flex space-x-4">
                    <button
                      className="bg-blue-500 text-white px-2 py-2 rounded-full hover:bg-white hover:text-blue-500 border-2 hover:border-blue-500 transition w-32"
                      onClick={() =>
                        window.open(
                          "https://api.whatsapp.com/send/?phone=918600027909&text=Hi+there!+Visit+https%3A%2F%2Frbkpay.co%2Fabout+for+more+information.",
                          "_blank"
                        )
                      }
                    >
                      WhatsApp Us
                    </button>
                  </div>
                </div>
              </div>
              <div className="flex flex-col xl:flex-row lg:flex-row xl:space-x-60 lg:space-x-60 space-y-8 xl:space-y-0 justify-center items-center">
                <div className="flex items-center mt-10 space-x-4">
                  <svg
                    className="h-12 w-12 bg-white py-2 px-2 border hover:border-blue-500 hover:text-blue-500 rounded-full text-black"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 2v.01L12 11 4 6.01V6h16zM4 18V8l8 5 8-5v10H4z" />
                  </svg>
                  <div>
                    <p className="font-bold">For general inquiries</p>
                    <a
                      href="mailto:info@rbkpay.com"
                      className=" text-[15px] text-gray-500 hover:text-blue-500 hover:underline"
                    >
                      info@rbkpay.in
                    </a>
                  </div>
                </div>

                <div className="flex items-center pt-8 space-x-4">
                  <svg
                    className="h-12 w-12 bg-white py-2 px-2 border hover:border-blue-500 hover:text-blue-500 rounded-full text-black"
                    fill="currentColor"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                  >
                    <path d="M6.62 10.79a15.53 15.53 0 006.93 6.93l2.2-2.2a1 1 0 011.05-.24c1.12.37 2.33.57 3.57.57a1 1 0 011 1v3.51a1 1 0 01-1 1A18 18 0 012 5a1 1 0 011-1h3.52a1 1 0 011 1c0 1.24.2 2.45.57 3.57a1 1 0 01-.24 1.05l-2.2 2.2z" />
                  </svg>
                  <div>
                    <p className="font-bold">Contact local support team</p>
                    <a
                      href="https://api.whatsapp.com/send/?phone=%2B918600027909&text=https://rbkpay.co/about%2F%0A%0A++++++++Hi+there%21++++++++%0A++++&type=phone_number&app_absent=0"
                      className="text-[15px] text-gray-500 hover:text-blue-500 hover:underline"
                    >
                      Call us
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="xl:hidden lg:hidden flex justify-center items-center bg-gray-50 py-6 px-2">
          <div className="bg-blue-50 pb-5 p-4 sm:p-6 rounded-xl shadow-md w-full max-w-full sm:max-w-md md:max-w-full">
            <div className="relative pb-10">
              <img
                src="/contactus.jpg"
                alt="Support Team"
                className="absolute -top-12 right-4 h-28 w-36 sm:h-32 sm:w-40 object-cover  shadow-md  rounded-2xl "
              />
            </div>
            <div className="mt-10 text-left">
              <h2 className="text-xl sm:text-2xl font-bold mb-2">
                Contact support
              </h2>
              <p className="text-gray-500 text-sm sm:text-base mb-6">
                Start an online conversation with our customer service team to
                get immediate support.
              </p>
              <button
                className="bg-white text-blue-500 hover:text-white w-32 py-2 rounded-full hover:bg-blue-500 border ml-20 transition"
                onClick={() =>
                  window.open(
                    "https://api.whatsapp.com/send/?phone=918600027909&text=Hi+there!+Visit+https%3A%2F%2Frbkpay.co%2Fabout+for+more+information.",
                    "_blank"
                  )
                }
              >
                WhatsApp Us
              </button>
            </div>
            <div className="mt-6 md:mt-0  space-y-4">
              <div className="flex items-center space-x-3">
                <svg
                  className="h-6 w-6 border p-0.5 hover:border-blue-500 hover:text-blue-500 rounded-full text-black"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 2v.01L12 11 4 6.01V6h16zM4 18V8l8 5 8-5v10H4z" />
                </svg>
                <div>
                  <p className="font-bold">For general inquiries</p>
                  <a
                    href="mailto:info@rbkpay.com"
                    className="text-sm sm:text-base text-gray-500 hover:text-blue-500 hover:underline"
                  >
                    info@rbkpay.in
                  </a>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <svg
                  className="h-6 w-6 text-gray-700"
                  fill="currentColor"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                >
                  <path d="M6.62 10.79a15.53 15.53 0 006.93 6.93l2.2-2.2a1 1 0 011.05-.24c1.12.37 2.33.57 3.57.57a1 1 0 011 1v3.51a1 1 0 01-1 1A18 18 0 012 5a1 1 0 011-1h3.52a1 1 0 011 1c0 1.24.2 2.45.57 3.57a1 1 0 01-.24 1.05l-2.2 2.2z" />
                </svg>
                <div>
                  <p className="font-bold">Contact local support team</p>
                  <a
                    href="https://api.whatsapp.com/send/?phone=%2B918600027909&text=https://rbkpay.co/about%2F%0A%0A++++++++Hi+there%21++++++++%0A++++&type=phone_number&app_absent=0"
                    className="text-sm sm:text-base text-gray-500 hover:text-blue-500 hover:underline"
                  >
                    Call us
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>



        <div className=" mb-10 bg-[#F4F8FF]">
        <h1
          data-aos="fade-up"
          className="xl:pt-24  lg:pt-24 md:pt-24 flex xl:text-6xl lg:text-6xl md:text-3xl text-xl justify-center text-center xl:px-10  lg:px-10 px-2 font-bold"
        >
          Proudly serving{" "}
          <strong className="px-2 text-blue-500">1,000+ </strong> clients
        </h1>
        <p className="xl:text-2xl lg:text-2xl flex justify-center text-center xl:pt-7 lg:pt-7 xl:px-20 lg:px-20">
          Including freelancers, tech companies, startups, agency owners and
          import-export businesses fueling their success and global growth.
        </p>
        <div className="xl:px-10 lg:px-10 px-7 h-32  mt-14">
          <Slider {...settings}>
            {boxContent.map((content, index) => (
              <div key={index} className="px-2">
                <div className="flex justify-center items-center  cursor-pointer transition-transform duration-300 transform hover:scale-105 ">
                  <img
                    src={content.image}
                    alt={content.title}
                    className="mt-6"
                    style={{ height: "70px", width: "205px" }}
                  />
                  <h1 className="text-lg font-bold text-center">
                    {content.title}
                  </h1>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>


        <div className=" mt-0   pb-5">
          <div className=" mt-0 xl:mt-20 md:mt-0">
            <a className="xl:text-5xl md:text-4xl lg:text-5xl  text-3xl font-bold text-center block xl:mb-10 mb-10 py-4">
              Where to find Us
            </a>
          </div>

          <div className="flex flex-col xl:mb-20 lg:mb-20 justify-center items-center mt-10">
            <div className="w-full sm:w-3/4 lg:w-1/2 h-auto p-6  rounded-lg shadow-md border transform transition-transform duration-500 hover:scale-105 flex flex-col">
              <div className="flex items-start justify-start">
                <img
                  src="https://flagcdn.com/in.svg"
                  alt="India Flag"
                  className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-full object-cover"
                />
              </div>

              <div className="mt-4 space-y-3">
                <p className="text-gray-500 text-xs sm:text-sm md:text-base mt-1 flex items-center">
                  <FaMapMarkerAlt className="mr-2 h-4 w-4 hover:text-blue-500 text-gray-500" />
                  <a
                    href="https://www.google.com/maps/place/RBK+PAYMENTS+LIMITED/@18.56115,73.9097088,17z/data=!4m10!1m2!2m1!1sRBK+PAYMENTS+LIMITED,+615+Platinum+Square,+Opp.+Weikfield+IT+Park,+Viman+Nagar,+Pune,+Maharashtra+411014,+India!3m6!1s0x3bc2c1892ab8c23f:0xed901374b695be71!8m2!3d18.56115!4d73.9122837!15sCm9SQksgUEFZTUVOVFMgTElNSVRFRCwgNjE1IFBsYXRpbnVtIFNxdWFyZSwgT3BwLiBXZWlrZmllbGQgSVQgUGFyaywgVmltYW4gTmFnYXIsIFB1bmUsIE1haGFyYXNodHJhIDQxMTAxNCwgSW5kaWGSARBwYXltZW50X3Rlcm1pbmFs4AEA!16s%2Fg%2F11vzf9nnt8?entry=ttu&g_ep=EgoyMDI0MTAxNi4wIKXMDSoASAFQAw%3D%3D"
                    target="_blank"
                    className="hover:underline hover:text-blue-500"
                  >
                    #615-06, Platinum Square Opp. Weikfield IT Park, Sakore
                    Nagar, Viman Nagar, Pune, Maharashtra 411014.
                  </a>
                </p>
                <p className="text-gray-500 text-xs sm:text-sm md:text-base mt-1 flex items-center">
                  <FaMapMarkerAlt className="mr-2 h-4 w-4 hover:text-blue-500 text-gray-500" />
                  <a
                    href="https://www.google.com/maps?q=Maker+Chambers+3,+Nariman+Point,+Mumbai,+400021,+India"
                    target="_blank"
                    className="hover:underline hover:text-blue-500"
                  >
                    #704-07 Maker Chambers - V, Nariman Point Mumbai 400 021.
                  </a>
                </p>
                <p className="text-gray-600 hover:text-blue-500 text-xs sm:text-sm md:text-base mt-1 flex items-center">
                  <FaPhoneAlt className="mr-2 hover:text-blue-500 text-gray-500" />
                  <a
                    href="tel:+912029527909"
                    className="text-gray-500 hover:text-blue-500 hover:underline"
                  >
               +91 7499416823

                  </a>
                </p>
                <p className="text-gray-500 text-xs sm:text-sm md:text-base mt-1 flex items-center">
                  <FaEnvelope className="mr-2 hover:underline hover:text-blue-500" />
                  <a className="hover:underline hover:text-blue-500">
                    info@rbkpay.in
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className=" ">
          <a className="xl:text-5xl md:text-4xl lg:text-5xl text-3xl font-bold text-center block xl:mb-10 py-4">
            Our Global Presence
          </a>
        </div>
        <div className="xl:flex lg:flex md:flex justify-center space-x-2 px-2 xl:space-x-12 lg:space-x-12 space-y-3">
          <div className="w-full  xl:w-80 lg:w-80 p-8 bg-gray-100 rounded-lg transform transition-transform duration-500 hover:scale-105 shadow-lg flex flex-col">
            <div className="flex items-center">
              <img
                src="https://flagcdn.com/in.svg"
                alt="India Flag"
                className="w-12 h-12 rounded-full object-cover"
              />
              <h2 className="text-xl font-bold ml-5">INDIA</h2>
            </div>
            <div className="mt-4 space-y-3">
              <p className="text-gray-500 text-sm flex ">
                <FaMapMarkerAlt className="mr-2 h-8 w-8 text-gray-500 hover:text-blue-500" />
                <span className="hover:underline hover:text-blue-500">
                  615-06 Platinum Square Opp. Weikfield IT Park, Sakore Nagar,
                  Viman Nagar, Pune, Maharashtra 411014.
                </span>
              </p>
              <p className="text-gray-500 text-sm flex ">
                <FaMapMarkerAlt className="mr-2 h-6 w-6 text-gray-500 hover:text-blue-500" />
                <span className="hover:underline hover:text-blue-500">
                  #704-07 Maker Chambers - V, Nariman Point Mumbai 400 021.
                </span>
              </p>
              <p className="text-gray-600 text-sm flex items-center">
                <FaPhoneAlt className="mr-2 text-gray-500 hover:text-blue-500" />
                <span className="hover:underline text-gray-500 hover:text-blue-500">
                +91 7499416823
                </span>
              </p>
              <p className="text-gray-500 text-sm flex items-center">
                <FaEnvelope className="mr-2 text-gray-500 hover:text-blue-500" />
                <span className="hover:underline hover:text-blue-500">
                  info@rbkpay.in
                </span>
              </p>
            </div>
          </div>

          <div className="w-full  sm:w-80 p-8 bg-gray-100 rounded-lg transform transition-transform duration-500 hover:scale-105 shadow-lg flex flex-col">
            <div className="flex items-center">
              <img
                src="https://flagcdn.com/us.svg"
                alt="US Flag"
                className="w-12 h-12 rounded-full object-cover"
              />
              <h2 className="text-xl font-bold ml-5">US</h2>
            </div>
            <div className="mt-4 space-y-3">
              <p className="text-gray-500 text-sm flex ">
                <FaMapMarkerAlt className="mr-2 h-5 w-7 text-gray-500 hover:text-blue-500" />
                <span className="hover:underline hover:text-blue-500">
                  One World Trade Centre 85th Floor 285 Fulton Street Manhattan
                  New York, NY 10007
                </span>
              </p>
              <p className="text-gray-600 text-sm flex items-center">
                <FaPhoneAlt className="mr-2 text-gray-500 hover:text-blue-500" />
                <span className="hover:underline text-gray-500 hover:text-blue-500">
                  +1 9295636077
                </span>
              </p>
              <p className="text-gray-500 text-sm flex items-center">
                <FaEnvelope className="mr-2 text-gray-500 hover:text-blue-500" />
                <span className="hover:underline hover:text-blue-500">
                  info@rbkpay.com
                </span>
              </p>
            </div>
          </div>

          <div className="w-full sm:w-80 p-10 bg-gray-100 rounded-lg transform transition-transform duration-500 hover:scale-105 shadow-lg flex flex-col">
            <div className="flex items-center">
              <img
                src="https://flagcdn.com/gb.svg"
                alt="UK Flag"
                className="w-12 h-12 rounded-full object-cover"
              />
              <h2 className="text-xl font-bold ml-5">UK</h2>
            </div>
            <div className="mt-4 space-y-3">
              <p className="text-gray-500 text-sm flex ">
                <FaMapMarkerAlt className="mr-2 h-5 w-5 text-gray-500 hover:text-blue-500" />
                <span className="hover:underline hover:text-blue-500">
                  167-169 Great Portland Street, London England W1W 5PF
                </span>
              </p>
              <p className="text-gray-600 text-sm flex items-center">
                <FaPhoneAlt className="mr-2 text-gray-500 hover:text-blue-500" />
                <span className="hover:underline text-gray-500 hover:text-blue-500">
                  +44 2045770737
                </span>
              </p>
              <p className="text-gray-500 text-sm flex items-center">
                <FaEnvelope className="mr-2 text-gray-500 hover:text-blue-500" />
                <span className="hover:underline hover:text-blue-500">
                  info@rbkpay.com
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ContactForm;





