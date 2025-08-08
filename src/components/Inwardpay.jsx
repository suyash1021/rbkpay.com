import React, { useState, useEffect } from "react";
import axios from "axios";
import "animate.css";
import Count from "@/components/Count";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import AOS from "aos";
import "aos/dist/aos.css";
import Alert from "./Alert";

const Inwardpay = () => {
  const [currencies] = useState(["USD", "GBP", "EUR", "CAD"]); // Available currencies
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency] = useState("INR"); // To currency is fixed as INR
  const [amount, setAmount] = useState(1000); // Default value is 1000
  const [convertedAmount, setConvertedAmount] = useState(0);
  const [conversionRate, setConversionRate] = useState(0); // Live conversion rate
  const [txnFee, setTxnFee] = useState(0); // Transaction Fee (1% Flat)
  const [finalAmount, setFinalAmount] = useState(0); // Final amount after fees
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const words = ["seamlessly", "securely", "with lowest FXrate"];
  const [activeButton, setActiveButton] = useState("it_companies");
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

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWordIndex((prevIndex) => (prevIndex + 1) % words.length);
    }, 2500);

    return () => clearInterval(interval);
  }, [words.length]);

  const currencyFlagMap = {
    USD: "us",
    GBP: "gb",
    EUR: "eu",
    CAD: "ca",
  };
  const Counter = ({ targetNumber }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
      let startCount = 0;
      const increment = targetNumber / 100;
      const interval = setInterval(() => {
        startCount += increment;
        setCount(Math.floor(startCount));

        if (startCount >= targetNumber) {
          clearInterval(interval);
          setCount(targetNumber); // Make sure it stops exactly at the target
        }
      }, 20); // Speed of counting animation (milliseconds)

      return () => clearInterval(interval);
    }, [targetNumber]);

    return <span>{count}+</span>;
  };
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    accountType: "",
    message: "",
  });
  const [countryCode, setCountryCode] = useState("+91");
  const [showAlert, setShowAlert] = useState(false);

  const handlePhoneChange = (e) => {
    setFormData({ ...formData, phone: `${countryCode}${e.target.value}` });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("name", formData.name);
    data.append("email", formData.email);
    data.append("phone", formData.phone);
    data.append("accountType", formData.accountType);
    data.append("message", formData.message);

    fetch("https://rbkpay.in/api/submit_popup_form.php", {
      method: "POST",
      body: data,
    })
      .then((response) => response.text())
      .then((result) => {
        console.log(result);
        setShowAlert(true);
        setFormData({
          name: "",
          email: "",
          phone: "",
          accountType: "",
          message: "",
        });

        onClose(true);
      })
      .catch((error) => {
        console.error("Error:", error);
      });
  };
  const closeAlert = () => {
    setShowAlert(false); // Close alert
  };

  useEffect(() => {
    // Function to fetch conversion rate and update state
    const fetchConversionRate = () => {
      if (fromCurrency !== toCurrency) {
        axios
          .get(`https://open.er-api.com/v6/latest/${fromCurrency}`) // Dynamically fetching the currency
          .then((response) => {
            console.log("API Response:", response.data); // Check the API response
            const rate = response.data.rates[toCurrency];
            if (rate) {
              setConversionRate(rate.toFixed(4)); // Format the rate to 4 decimal points
              const converted = (amount * rate).toFixed(2); // Converted amount
              setConvertedAmount(converted);

              // Calculate transaction fee (1% of converted amount)
              const fee = (converted * 0.01).toFixed(2);
              setTxnFee(fee);

              // Final amount received = Converted amount - transaction fee
              const finalAmountReceived = (converted - fee).toFixed(2);
              setFinalAmount(finalAmountReceived);
            } else {
              console.error("Rate not found for the selected currency pair.");
            }
          })
          .catch((error) => console.error("Error converting currency:", error));
      } else {
        setConvertedAmount(amount);
        setTxnFee(0);
        setFinalAmount(amount);
        setConversionRate(1);
      }
    };

    // Initial fetch of conversion rate
    fetchConversionRate();

    // Set an interval to fetch the conversion rate every 10 seconds
    const intervalId = setInterval(fetchConversionRate, 10000);

    // Clear interval on component unmount to prevent memory leaks
    return () => clearInterval(intervalId);
  }, [fromCurrency, toCurrency, amount]);

  const handleAmountChange = (e) => {
    const newAmount = e.target.value;
    setAmount(newAmount);
  };

  const handleFromCurrencyChange = (e) => {
    setFromCurrency(e.target.value);
  };

  const formatNumber = (num) => {
    return parseFloat(num).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  const contentData = {
    it_companies: {
      title: "Faster Payments and Predictable Cash Flow",
      text: "Small businesses and freelancers rely on RBK Pay to collect international payments efficiently. Clients pay for invoices via local bank transfers to the RBK Pay Receiving Account. From there, we work with our global banking partners to securely move funds to your Indian bank account within 1 business day, ensuring fast and reliable cash flow.",
      image: "business-meeting.jpg",
    },
    freelancers: {
      title: "Affordable, Fast and Hassle-Free",
      text: "RBK Pay helps freelancers collect payments from platforms like Upwork, Deel and Toptal while saving up to 50% on payment fees. This allows freelancers to focus on their craft instead of dealing with the complexities of international payments and high fees.",
      image: "Freelancers.jpg",
    },
    startups: {
      title: "Maximize Your Investor’s Capital",
      text: "VC and PE-backed startups often raise funds abroad but need to periodically transfer funds to India to cover expenses like payroll and vendor payments. These startups trust RBK Pay for its guaranteed FX rates and swift 1-business day delivery, ensuring funds arrive in India quickly and efficiently.",
      image: "Funded-startups.jpg",
    },
    Import: {
      title: "Empower Your Business with International Payment Services",
      text: "RBK Pay Import Export is your trusted partner for seamless international trade transactions. We specialize in providing innovative payment solutions tailored for businesses engaged in global import and export activities. Our platform ensures secure, efficient and cost-effective transactions, empowering businesses to thrive in competitive markets.",
      image: "Import-Export.jpg",
    },
    remote_employees: {
      title: "Collect USD Salaries with a Guaranteed FX Rate",
      text: "Remote employees in India working for companies abroad can receive salaries through RBK Pay, benefiting from better exchange rates. Get paid in INR within 1 business day and lock in an FX rate for up to 90 days to reduce currency risk and save more on every dollar earned.",
      image: "Remote-employees.jpg",
    },
  };

  const settingsTwo = {
    dots: true,
    infinite: true,
    speed: 300, // Transition speed between slides
    slidesToShow: 3, // Default to show 3 slides
    slidesToScroll: 1,
    autoplay: true, // Enable auto-slide
    autoplaySpeed: 2000, // 2 seconds auto-slide interval for continuous scrolling
    pauseOnHover: false, // Do not stop on hover
    arrows: false, // Hide next/prev arrows
    responsive: [
      {
        breakpoint: 1024, // lg screens
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 768, // md screens
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 640, // sm and below
        settings: {
          slidesToShow: 1,
        },
      },
    ],
    appendDots: (dots) => (
      <div>
        <span className="flex justify-center mt-4 space-x-1">
          {dots.map((dot, index) => (
            <div
              key={index}
              className={`w-3 h-3 rounded-full ${
                dots[index].props.className.includes("slick-active")
                  ? "bg-blue-600"
                  : "bg-slate-400"
              }`}
            >
              {dot}
            </div>
          ))}
        </span>
      </div>
    ),
    customPaging: (i) => <div className="w-3 h-3 rounded-full"></div>,
  };

  const Card = ({ title, description, imgSrc }) => (
    <div className="relative w-80 h-64 bg-blue-200 border rounded-lg shadow-lg mx-auto mt-40">
      <div className="absolute -top-24 px-5">
        <img
          src={imgSrc}
          alt="FX transaction example"
          className="w-96 h-52 border border-gray-300 rounded"
        />
      </div>
      <div className="mt-32 mb-10 text-center">
        <p className="text-lg font-bold text-blue-600">{title}</p>
        <p className="text-sm text-gray-600">{description}</p>
      </div>
    </div>
  );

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
      <div className="flex xl:flex-row  lg:flex-row flex-col items-center p-6 bg-gradient-to-tr from-[#DFE9FD] via-[#FEFEFF] to-[#FFFFFF]  xl:min-h-screen lg:min-h-screen  xl:space-x-28 xl:px-20 lg:px-20 lg:space-x-28 2xl:justify-evenly 2xl:space-x-96 mt-10">
        <div className="">
          <h1
            data-aos="fade-up"
            className="xl:text-6xl lg:text-6xl md:text-6xl text-center xl:text-start lg:text-start text-3xl font-bold text-gray-900  font-sans space-y-3"
          >
            Receive international <p className="xl:pt-4"> business payment </p>
            <span className="text-blue-500 xl:text-6px    relative inline-block h-[1.5em] overflow-hidden align-bottom">
              <div
                className="transition-transform duration-500 ease-in-out"
                style={{
                  transform: `translateY(-${currentWordIndex * 1.5}em)`,
                }}
              >
                {words.map((word, index) => (
                  <div
                    key={index}
                    className="h-[1.5em] leading-[1.5em]   md:text-center xl:text-start lg:text-start"
                  >
                    {word}
                  </div>
                ))}
              </div>
            </span>
          </h1>
          <div className=" text-center xl:text-start lg:text-start">
            <a href="/contact">
              <button className="mt-6 mb-10  md:px-4 md:py-2.5 px-8 py-2 bg-[#2575FC]  text-white hover:bg-white md:text-xl  hover:text-blue-500 rounded-full border hover:border-blue-500   text-base font-semibold   transition ease-in-out delay-150  hover:-translate-y-1 hover:scale-110  duration-300 ... ">
                Get Started
              </button>
            </a>
          </div>
        </div>

        <div className="xl:w-96 lg:w-96 2xl:w-2/6 md:w-full md:mt-10 xl:mt-0 lg:mt-0 h-full max-w-md bg-white border-dashed border border-slate-300   shadow-2xl p-6 rounded-lg text-[#0A2540] text-2xl font-semibold">
          {/* Invoice Amount Section */}
          <div className=" mb-4  border  border-black rounded-lg py-2">
            <p className=" text-[#576777] text-sm font-semibold px-3 ">
              Invoice Amount
            </p>
            <div className="flex justify-between px-1">
              <input
                type="number"
                value={amount}
                onChange={handleAmountChange}
                className="px-2 w-36"
              />
              <div className="flex items-center  bg-white rounded-md p-2">
                {/* Currency Selector inside the same box */}
                <img
                  src={`https://flagcdn.com/w320/${currencyFlagMap[fromCurrency]}.png`}
                  alt={`${fromCurrency} Flag`}
                  className="w-8 h-6 mr-5 "
                />
                <select
                  value={fromCurrency}
                  onChange={handleFromCurrencyChange}
                  className="text-[#0A2540] bg-white text-base font-bold w-20 outline-none border-none"
                >
                  {currencies.map((currency) => (
                    <option key={currency} value={currency}>
                      {currency}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Conversion Rate */}
          <div className="flex items-center justify-between mb-4">
            <div className="text-lg font-bold">* {conversionRate}</div>
            {/* Display with 4 decimal points */}
            <div className=" bg-green-500 px-2 py-0.5 rounded-xl text-white ">
              {" "}
              <p
                className=" animate__animated animate__fadeIn animate__infinite text-sm"
                style={{ animationDuration: "1.5s" }}
              >
                {" "}
                Live {fromCurrency}/INR Rate{" "}
              </p>
            </div>
          </div>

          <hr className="border-t border-black  my-2" />

          {/* Converted Amount */}
          <div className="flex items-center justify-between mb-4 ">
            <div className="text-lg">= {formatNumber(convertedAmount)}</div>
            <div className="text-lg  text-[#8898AA]">Total</div>
          </div>

          {/* Transaction Fee */}
          <div className="flex items-center justify-between mb-4">
            <div className="text-lg">- {formatNumber(txnFee)}</div>
            <div className="text-lg text-[#8898AA]">(1% Transaction Fee)</div>
          </div>

          <div className="flex items-center justify-between mb-4">
            <div className="text-lg">- 0%</div>
            <div className="text-lg text-[#8898AA]">
              {" "}
              GST (0% of transaction fee)
            </div>
          </div>

          <div className="flex items-center justify-between mb-4">
            <div className="text-lg">- 0%</div>
            <div className="text-lg text-[#8898AA]"> Banks (0% fee)</div>
          </div>

          {/* <hr className="border-t border-black my-1" /> */}

          {/* Final Amount */}
          <div className=" text-2xl font-bold  border py-2 px-2 border-black rounded-lg">
            <div className="text-[#576777] text-sm">You'll Receive</div>
            <div className="flex items-center">
              <span>₹ {formatNumber(finalAmount)}</span>
              <div className="ml-2 flex items-center bg-white rounded-md ">
                <img
                  src={`https://flagcdn.com/w320/in.png`}
                  alt="INR Flag"
                  className="w-6 h-4 mr-1"
                />
                <span className="text-black">INR</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br mb-10 from-[#DFE9FD] via-[#FEFEFF] to-[#FFFFFF]">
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

      <Count />

      <div className="flex flex-col justify-between py-20 xl:px-14 lg:px-14 px-5">
        <p
          data-aos="fade-up"
          className="flex justify-center text-center xl:text-4xl text-2xl font-bold"
        >
          Business Banking Platform For <br /> Global Finance Freedom
        </p>
        <Slider {...settingsTwo} className="xl:space-x-10">
          <Card
            title="Zero FX margin. Flat 1% for some transaction."
            description="No SWIFT fee deduction from invoice amount"
            imgSrc="Slide1.JPG"
          />
          <Card
            title="Get a local US account instantly"
            description="Simple and free local transfer for your US clients"
            imgSrc="Slide2.JPG"
          />
          <Card
            title="Instant FIRA in your inbox"
            description="GST compliance simplified"
            imgSrc="Slide3[1].jpg"
          />
          <Card
            title="Access your dashboard to track payments"
            description="Payment status, historical records - all in one place"
            imgSrc="Slide4.JPG"
          />
        </Slider>
      </div>

      <div className="flex justify-center items-center px-4 lg:px-20 min-h-screen xl:mt-0 lg:mt-0 mt-10">
        <div className="bg-gradient-to-br  from-[#DFE9FD] via-[#FEFEFF] to-[#FFFFFF]  border-blue-300 p-6 lg:p-8 rounded-lg border shadow-lg max-w-screen-xl w-full flex flex-col lg:flex-row">
          <div className="w-full lg:w-1/2 mb-8 lg:mb-0 lg:pr-8">
            <h2 className="text-3xl font-bold font-inter mb-4">Get Started</h2>
            <p className="text-gray-700 mb-6">
              Discover how you can save over 50% on fees with RBK Payment's
              business banking platform compared to traditional banks and other
              FX platforms.
            </p>

            <div className="mb-4 space-y-4">
              <div className="flex items-center">
                <div className="bg-blue-500 text-white p-3 w-12 rounded-full mr-4">
                  0%
                </div>
                <span>Cross border payments with Zero FX rates</span>
              </div>
              <div className="flex items-center">
                <div className="bg-blue-500 text-white p-3 w-12 rounded-full mr-4">
                  TR
                </div>
                <span>Trade Finance Services</span>
              </div>
              <div className="flex items-center">
                <div className="bg-blue-500 text-white p-3 w-12 rounded-full mr-4">
                  FA
                </div>
                <span>Free FIRA</span>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="w-full lg:w-1/2 flex flex-col space-y-4"
          >
            <input
              type="text"
              placeholder="Enter Your Name *"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="border border-gray-300 p-3 rounded-md w-full"
            />
            <input
              type="email"
              placeholder="Enter Your Email Address *"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className="border border-gray-300 p-3 rounded-md w-full"
            />

            <div className="mb-4 relative">
              <div className="flex mt-1">
                <select
                  name="countryCode"
                  className="p-2 border-l border-t border-b  border-gray-300 rounded-l-md"
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                >
                  <option value="+1">🇺🇸 +1 (USA)</option>
                  <option value="+44">🇬🇧 +44 (UK)</option>
                  <option value="+91">🇮🇳 +91 (India)</option>
                  <option value="+971">🇦🇪 +971 (UAE)</option>
                  <option value="+65">🇸🇬 +65 (Singapore)</option>
                  <option value="+61">🇦🇺 +61 (Australia)</option>
                  <option value="+81">🇯🇵 +81 (Japan)</option>
                  <option value="+49">🇩🇪 +49 (Germany)</option>
                  <option value="+33">🇫🇷 +33 (France)</option>
                  <option value="+39">🇮🇹 +39 (Italy)</option>
                  <option value="+86">🇨🇳 +86 (China)</option>
                </select>

                <div className="relative w-full">
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone.replace(countryCode, "")}
                    onChange={handlePhoneChange}
                    className="p-2 w-full  border border-gray-300 rounded-r-md peer"
                    required
                  />
                  <label
                    htmlFor="phone"
                    className="absolute left-2 top-2 transform transition-all duration-200 text-base  text-slate-400 peer-focus:hidden peer-valid:hidden"
                  >
                    Phone
                  </label>
                </div>
              </div>
            </div>

            <select
              className="border border-gray-300 p-3 rounded-md w-full"
              value={formData.accountType}
              onChange={(e) =>
                setFormData({ ...formData, accountType: e.target.value })
              }
            >
              <option value="" disabled selected hidden>
                Please Select Account Type *
              </option>
              <option value="personal">Personal</option>
              <option value="business">Business</option>
            </select>

            <textarea
              placeholder="Note For Us *"
              className="border border-gray-300 p-3 rounded-md w-full"
              rows="4"
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
            ></textarea>
            <button
              type="submit"
              className="bg-blue-500 text-white p-3 rounded-md w-full hover:bg-blue-600 transition-colors"
            >
              Submit
            </button>
          </form>
          {showAlert && (
            <Alert
              message="Thank you for contacting us! Our team will connect with you shortly."
              onClose={closeAlert}
            />
          )}
        </div>
      </div>
    </>
  );
};

export default Inwardpay;


// import React from "react";
// import Slider from "react-slick";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";
// import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

// const testimonials = [
//   {
//     image: "/GFSICON.png",
//     name: "Abraham Khalil",
//     designation: "CEO at Rimasu",
//     description:
//       "Objectively visualize error-free technology for B2B alignment. Monotonectally harness an expanded array of models via effective collaboration.",
//     rating: 5,
//   },
//   {
//     image: "/GFSICON.png",
//     name: "David Farnandes",
//     designation: "CEO at Anaton",
//     description:
//       "Objectively visualize error-free technology for B2B alignment. Monotonectally harness an expanded array of models via effective collaboration.",
//     rating: 5,
//   },
//   {
//     image: "/GFSICON.png",
//     name: "Jessica Gomez",
//     designation: "Founder at Techsy",
//     description:
//       "Dynamically initiate transparent infrastructures. Interactively integrate leading-edge paradigms.",
//     rating: 5,
//   },
//   {
//     image: "/GFSICON.png",
//     name: "Michael Scott",
//     designation: "Manager at Dunder Mifflin",
//     description:
//       "Proactively enable plug-and-play functionalities with goal-oriented strategies.",
//     rating: 5,
//   },
// ];

// const CustomPrevArrow = ({ onClick }) => (
//   <button
//     className="absolute left-[-40px] top-[50%] transform -translate-y-1/2 z-10 bg-blue-400 text-white p-2 rounded-full shadow"
//     onClick={onClick}
//   >
//     <FaArrowLeft />
//   </button>
// );

// const CustomNextArrow = ({ onClick }) => (
//   <button
//     className="absolute right-[-40px] top-[50%] transform -translate-y-1/2 z-10 bg-blue-400 text-white p-2 rounded-full shadow"
//     onClick={onClick}
//   >
//     <FaArrowRight />
//   </button>
// );

// const TestimonialSlider = () => {
//   const settings = {
//     dots: true,
//     infinite: true,
//     speed: 1000,
//     slidesToShow: 2,
//     slidesToScroll: 2,
//     autoplay: true,
//     autoplaySpeed: 4000,
//     arrows: true,
//     prevArrow: <CustomPrevArrow />,
//     nextArrow: <CustomNextArrow />,
//     responsive: [
//       {
//         breakpoint: 768, // For small screens, show only 1 box
//         settings: {
//           slidesToShow: 1,
//           slidesToScroll: 1,
//         },
//       },
//     ],
//   };

//   return (
//     <div className="container mx-auto py-12 px-20 mt-20">
//       <h2 className="text-center text-black text-3xl font-bold mb-10">
//         Success Stories from <span className="text-blue-500">Our</span> Satisfied Customers
//       </h2>

//       <div className="relative">
//         <Slider {...settings}>
//           {testimonials.map((item, index) => (
//             <div key={index} className="p-4">
//               <div className="flex flex-col items-center text-center bg-white border border-gray-200 rounded-2xl p-6 shadow-md">
//                 <img
//                   src={item.image}
//                   alt={item.name}
//                   className="w-20 h-20 object-cover rounded-full shadow-md mb-4"
//                 />
//                 <p className="text-gray-600 text-sm mb-4">{item.description}</p>
//                 <div className="flex justify-center mb-2">
//                   {Array.from({ length: item.rating }).map((_, i) => (
//                     <span key={i} className="text-blue-500 text-lg">
//                       ★
//                     </span>
//                   ))}
//                 </div>
//                 <h3 className="text-lg font-bold text-black">{item.name}</h3>
//                 <p className="text-sm text-gray-500">{item.designation}</p>
//               </div>
//             </div>
//           ))}
//         </Slider>
//       </div>
//     </div>
//   );
// };

// export default TestimonialSlider;
