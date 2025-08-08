import { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import "slick-carousel/slick/slick.css";
import Slider from "react-slick";
import AOS from "aos";
import "aos/dist/aos.css";
import { ArrowDownUp, ArrowUpRight } from "lucide-react";
import "animate.css";

const API_URL = "https://open.er-api.com/v6/latest/";
const DEFAULT_CURRENCY = "USD";

const countryFlags = {
  SGD: "https://flagcdn.com/w40/sg.png",
  CHF: "https://flagcdn.com/w40/ch.png",
  USD: "https://flagcdn.com/w40/us.png",
  EUR: "https://flagcdn.com/w40/eu.png",
  GBP: "https://flagcdn.com/w40/gb.png",
  CAD: "https://flagcdn.com/w40/ca.png",
  AUD: "https://flagcdn.com/w40/au.png",
  NZD: "https://flagcdn.com/w40/nz.png",
  SAR: "https://flagcdn.com/w40/sa.png",
  AED: "https://flagcdn.com/w40/ae.png",
  HKD: "https://flagcdn.com/w40/hk.png",
  SEK: "https://flagcdn.com/w40/se.png",
  JPY: "https://flagcdn.com/w40/jp.png",
  ZAR: "https://flagcdn.com/w40/za.png",
  INR: "https://flagcdn.com/w40/in.png",
};

const currencyFees = {
  SGD: 0.01,
  CHF: 0.01,
  USD: 0.01,
  EUR: 0.01,
  GBP: 0.01,
  CAD: 0.01,
  AUD: 0.01,
  NZD: 0.01,
  SAR: 0.0225,
  AED: 0.025,
  HKD: 0.025,
  SEK: 0.03,
  JPY: 0.037,
  ZAR: 0.0375,
};

export default function OutwardRemittance() {
  const [activeIndex, setActiveIndex] = useState(0);

  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % 3);
      setStepIndex((prevIndex) => (prevIndex + 1) % 5);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const [selectedCurrency, setSelectedCurrency] = useState(DEFAULT_CURRENCY);
  const [amount, setAmount] = useState(1000);
  const [exchangeRate, setExchangeRate] = useState(1);
  const [youPay, setYouPay] = useState(0);

  useEffect(() => {
    fetchExchangeRate(DEFAULT_CURRENCY);
  }, []);

  const fetchExchangeRate = async (currency) => {
    try {
      const response = await axios.get(`${API_URL}${currency}`);
      const rate = response.data.rates.INR;
      if (rate) {
        setExchangeRate(rate);
        updateFinalAmount(amount, rate, currency);
      }
    } catch (error) {
      console.error("Error fetching exchange rate:", error);
    }
  };

  const updateFinalAmount = (value, rate, currency) => {
    const initialAmount = value * rate;
    const fee = currencyFees[currency] || 0;
    const finalAmount = initialAmount - initialAmount * fee;
    setYouPay(finalAmount.toFixed(2));
  };

  const handleCurrencyChange = (e) => {
    const currency = e.target.value;
    setSelectedCurrency(currency);
    fetchExchangeRate(currency);
  };

  const handleAmountChange = (e) => {
    const value = parseFloat(e.target.value) || 0;
    setAmount(value);
    updateFinalAmount(value, exchangeRate, selectedCurrency);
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
      <div className="xl:flex lg:flex items-center justify-between xl:min-h-screen lg:min-h-screen xl:p-6 lg:p-6 mt-14 xl:mt-8 lg:mt-8 xl:px-20 lg:px-20 p-5">
        <div data-aos="fade-up" className="xl:flex lg:flex flex-col">
          <div className="xl:text-4xl lg:text-4xl text-2xl  font-inter  text-gray-800 ">
            <h1 className="font-bold">
              <strong className="text-blue-500 font-semibold mr-4">
                Global
              </strong>
              {""}
              Payments
            </h1>

            <div className="flex xl:mt-2 lg:mt-2">
              <p className="xl:text-4xl lg:text-4xl  text-2xl font-semibold">
                Made Easy for
                <strong className="text-blue-500 font-semibold ml-3 mr-2">
                  Students
                </strong>
              </p>
              <img
                src="/outward-remittance-student.png"
                className="w-12 hidden xl:block lg:block animate__animated animate__shakeY animate__infinite"
                style={{ animationDuration: "20s" }}
              />{" "}
            </div>
            <p className="xl:text-4xl lg:text-4xl  text-2xl font-semibold">
              and
              <strong className="text-blue-500 font-semibold ml-4">
                Professionals!
              </strong>{" "}
            </p>
          </div>

          <div className="md:grid grid-cols-2 xl:gap-6 space-y-4 xl:space-y-0 lg:space-y-0 lg:gap-6 gap-4 mt-5  text-base font-inter">
            <div data-aos="fade-up" className="flex  space-x-2 items-center">
              <img
                src="/education.png"
                alt="/outward-remittance-Global Payments For Education and Exam fees"
                className="w-9"
              />
              <h1>Education & Exam fees</h1>
            </div>
            <div data-aos="fade-up" className="flex  space-x-2 items-center">
              <img
                src="/Global-Payments-For-Travel.png"
                alt="/outward-remittance Global Payments For Travel"
                className="w-9"
              />
              <h1>Travel</h1>
            </div>
            <div data-aos="fade-up" className="flex  space-x-2 items-center">
              <img
                src="/Global-Payments-For-Medical.png"
                alt="/outward-remittance-Global Payments For Medical"
                className="w-9"
              />
              <h1>Medical</h1>
            </div>
            <div data-aos="fade-up" className="flex  space-x-2 items-center">
              <img
                src="/Global-Payments-For-Gift.png"
                alt="/outward-remittance-Global Payments For Gift"
                className="w-9"
              />
              <h1>Gift</h1>
            </div>
            <div data-aos="fade-down" className="flex  space-x-2 items-center">
              <img
                src="/Global-Payments-For-Family-maintenance.png"
                alt="/outward-remittance-Global Payments For Family maintenance"
                className="w-9"
              />
              <h1>Family maintenance</h1>
            </div>
            <div data-aos="fade-down" className="flex  space-x-2 items-center">
              <img
                src="/Global-Payments-For-Visa-Fees.png"
                alt="/outward-remittance-Global Payments For Visa Fees"
                className="w-9"
              />
              <h1>Visa Fees</h1>
            </div>
            <div className="flex  space-x-2 items-center">
              <img
                src="/Global-Payments-For-Emigration-Fees.png"
                alt="/outward-remittance-Global Payments For Emigration and Emigration Fees"
                className="w-9"
              />
              <h1>Emigration & Emigration Fees</h1>
            </div>
            <div className="flex  space-x-2 items-center">
              <img
                src="/Global-Payments-For-Employment.png"
                alt="/outward-remittance-Global Payments-For-Employment"
                className="w-9"
              />
              <h1>Employment</h1>
            </div>
          </div>
        </div>

        <div className=" mt-6 bg-gradient-to-br  from-[#e7ecf5] via-[#dee9ff] to-[#dfe8f9] p-6 rounded-lg shadow-2xl shadow-blue-100 max-w-md w-full">
          <div className="flex items-center border border-black p-2 rounded-md relative w-full">
            <div className="flex space-x-10">
              <div className="flex xl:w-60 lg:w-60">
                <img
                  src={countryFlags[selectedCurrency]}
                  alt={selectedCurrency}
                  className="w-8 h-5 mt-4"
                />
                <select
                  className="w-full p-2 rounded-md bg-transparent"
                  value={selectedCurrency}
                  onChange={handleCurrencyChange}
                >
                  {Object.keys(countryFlags).map((currency) => (
                    <option key={currency} value={currency}>
                      {currency}
                    </option>
                  ))}
                </select>
              </div>
              <input
                type="number"
                className="w-full p-2 border rounded-md text-lg"
                value={amount}
                onChange={handleAmountChange}
              />
            </div>
          </div>
          <div className="text-gray-600 text-sm mt-4">
            Live FX Rate: 1 {selectedCurrency} = {exchangeRate.toFixed(2)} INR
          </div>
          <div className="flex justify-center my-4">
            <ArrowDownUp className="text-blue-500" size={24} />
          </div>
          <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-2">
              <img src={countryFlags.INR} alt="INR" className="w-6 h-4" />
              <span className="text-lg font-medium">INR</span>
            </div>
            <div className="text-blue-500 font-semibold text-sm">
              Your Currency
            </div>
          </div>
          <input
            type="text"
            className="w-full mt-2 p-2 border rounded-md text-lg bg-gray-100"
            value={`₹${youPay}`}
            readOnly
          />
          <button
            onClick={() =>
              window.open(
                "https://rbkpay.fairexpay.com",
                "_blank",
                "noopener,noreferrer"
              )
            }
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold p-3 rounded-lg mt-4"
          >
            Remit Now
          </button>
        </div>
      </div>

      <div>
        <div className="text-center py-10 space-y-6 font-inter">
          <h1
            data-aos="fade-up"
            className="xl:text-5xl lg:text-5xl text-2xl font-bold"
          >
            <strong className="text-blue-500 font-semibold"> Why </strong>{" "}
            choose{" "}
            <strong className="text-blue-500 font-semibold"> RBKPAY? </strong>
          </h1>
          <p className="text-xl">
            RBKpay offers best FX rates, quicker TAT and smooth remittance
            management system.
          </p>
        </div>
        <div
          data-aos="fade-up"
          className="xl:flex lg:flex justify-center xl:space-x-20 lg:space-x-20 xl:space-y-0 lg:space-y-0 space-y-4 py-5 px-10 xl:px-0 lg:px-0"
        >
          {[
            {
              title: "100%",
              details: ["✅ Safe and secure", "✅ RBI complied"],
            },
            {
              title: "24 Hrs",
              details: ["✅ Average processing time", "✅ Quicker TAT"],
            },
            {
              title: "30+",
              details: ["✅ Currencies available", "✅ Global payment network"],
            },
          ].map((box, index) => (
            <motion.div
              key={index}
              className={`border-2 xl:w-80 xl:h-52 lg:w-80 lg:h-52 rounded-lg p-10 space-y-3 text-blue-500 
        ${
          activeIndex === index
            ? "bg-blue-500 text-white"
            : "hover:bg-blue-500 hover:text-white"
        }`}
              initial={{ opacity: 0.5 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-center text-4xl font-semibold">
                {box.title}
              </h1>
              {box.details.map((text, i) => (
                <span key={i} className="flex items-center gap-1 text-black">
                  {text}
                </span>
              ))}
            </motion.div>
          ))}
        </div>
      </div>

      <div className=" xl:flex  lg:flex  justify-between xl:px-20  lg:px-20 px-4  xl:py-20 lg:py-20 py-4 xl:space-x-10 lg:space-x-10 ">
        <div className="xl:flex lg:flex flex-col space-y-6 text-slate-700">
          <h1 className="xl:text-5xl lg:text-5xl text-2xl font-inter font-bold text-black ">
            {" "}
            <strong className="text-blue-500 font-semibold">
              Faster{" "}
            </strong>{" "}
            Remittances
          </h1>
          <p className="font-semibold text-lg">
            At RBKpay, we aim to deliver funds to the beneficiary's account
            within 48 hours, with most transfers successfully completed in under
            24 hours.
          </p>
          <p className="font-semibold text-lg">
            We're dedicated to transforming the payment experience for students
            pursuing education abroad. Powered by our advanced payment
            technology, including a proprietary global payments network and
            industry-specific solutions, RBKpay makes international money
            transfers seamless, reliable and stress-free.
          </p>
          <button
            onClick={() =>
              window.open(
                "https://rbkpay.fairexpay.com",
                "_blank",
                "noopener,noreferrer"
              )
            }
            className=" hover:border-white hover:bg-blue-500  font-inter  border border-blue-500 rounded-full px-4 py-1.5 w-40 text-xl bg-blue-500 text-white hover:text-black"
          >
            Send Money
          </button>
        </div>
        <img src="/Faster-Remittances.png" className="xl:h-72 lg:h-72 h-60" />
      </div>

      <div className="py-20" data-aos="fade-down">
        <div className="text-center pb-7">
          <h2 className="xl:text-5xl lg:text-5xl text-2xl  font-bold font-inter text-gray-900">
            <strong className="text-blue-500 font-semibold"> How </strong> it{" "}
            <strong className="text-blue-500 font-semibold"> works </strong>
          </h2>
        </div>
        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 max-w-6xl mx-auto mt-10 sm:mt-16">
          {[
            "Register",
            "Complete Your KYC",
            "Choose the Destination Country",
            "Enter Sender Details",
            "Click to transfer the money",
          ].map((step, index) => (
            <motion.div
              key={index}
              className="text-center relative"
              initial={{ opacity: 0.5 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <div
                className={`w-20 h-20 mx-auto flex items-center justify-center border-2 border-gray-300 rounded-full text-gray-600 text-xl font-semibold cursor-pointer 
          ${stepIndex === index ? "bg-blue-500 text-white" : ""}`}
              >
                0{index + 1}
              </div>
              <h3 className="mt-4 text-lg font-semibold text-blue-500">
                {step}
              </h3>
              {index < 4 && (
                <svg
                  className="absolute hidden xl:block left-[10%] top-6 w-96 h-10"
                  viewBox="0 0 100 40"
                  fill="none"
                >
                  <defs>
                    <marker
                      id="arrow"
                      markerWidth="6"
                      markerHeight="6"
                      refX="5"
                      refY="3"
                      orient="auto"
                    >
                      <path d="M0,0 L6,3 L0,6" fill="#2575FC" />
                    </marker>
                  </defs>
                  <path
                    d="M0 ,20 Q25,40 50, 20 T120,10"
                    stroke="black"
                    strokeWidth="2"
                    strokeDasharray="5,5"
                    fill="transparent"
                    markerEnd="url(#arrow)"
                  />
                </svg>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      <div className="xl:flex lg:flex  justify-between xl:px-20 lg:px-20  px-4  xl:py-20 lg:py-20  py-4 xl:space-x-10 lg:space-x-10 ">
        <div className="flex flex-col space-y-8 text-slate-700">
          <h1 className="xl:text-5xl lg:text-5xl text-2xl font-inter font-bold text-black ">
            Saving Thousands for{" "}
            <strong className="text-blue-500 font-semibold"> Students</strong>{" "}
            Transparent and Cost-Effective{" "}
          </h1>
          <p className="font-semibold text-lg">
            Enjoy a fully digital international payment experience-from
            completing A2 forms and submitting KYC details to declaring LRS-all
            done online with no physical paperwork required.
          </p>
          <button
            onClick={() =>
              window.open(
                "https://rbkpay.fairexpay.com",
                "_blank",
                "noopener,noreferrer"
              )
            }
            className=" hover:border-white hover:bg-blue-500  font-inter  border border-blue-500 rounded-full px-4 py-1.5 w-40 text-xl bg-blue-500 text-white hover:text-black"
          >
            Send Money
          </button>
        </div>
        <img src="/bank.jpg" className="xl:h-96 xl:w-80 lg:h-96 lg:w-80" />
      </div>

      <div className="xl:py-10 lg:py-10">
        <div className="xl:px-10 lg:px-10 px-4 space-y-4">
          <h1 className="xl:text-2xl lg:text-2xl text-xl font-semibold font-inter">
            News <strong className="text-blue-500">blogs</strong>
          </h1>
          <h2 className="xl:text-5xl lg:text-5xl text-2xl font-bold font-inter">
            Our Latest Trending <br></br>Blogs & News
          </h2>

          <div className="xl:flex lg:flex xl:space-x-10 space-y-4 xl:space-y-0 lg:space-y-0 lg:space-x-10 xl:pt-14 lg:pt-14">
            <a
              data-aos="fade-up"
              href="/which-bank-is-best-for-education-loan-for-abroad"
              className="group bg-[#E6EEFF] xl:w-[900px] lg:w-[900px] xl:p-10 lg:p-10 p-4 space-y-6 rounded-lg block transition-transform duration-500 hover:scale-105"
            >
              <p className="xl:text-3xl lg:text-3xl text-xl font-arimo font-semibold">
                Which{" "}
                <strong className="font-semibold text-blue-500">Bank</strong> is
                Best for Education Loan for
                <strong className="font-semibold text-blue-500">
                  {" "}
                  Abroad?
                </strong>
              </p>

              <div className="font-inter flex items-center text-blue-600 hover:text-blue-800 font-medium">
                Learn More
                <ArrowUpRight className="ml-1 w-4 h-4 transition-transform duration-300 group-hover:translate-x-2" />
              </div>

              <img
                src="/Education-Loan-for-Abroad.jpg"
                className="xl:w-full lg:w-full  h-auto object-cover rounded-lg"
              />
            </a>

            <div className="xl:flex lg:flex flex-col space-y-4">
              <a
                data-aos="fade-up"
                href="/rbi-guidelines-for-outward-remittance"
                className="group bg-[#E6EEFF] xl:flex lg:flex xl:p-10 lg:p-10 p-3 space-x-6 rounded-lg block transition-transform duration-500 hover:scale-105"
              >
                <img
                  src="/RBI-Guidelines.png"
                  className="xl:w-40 xl:h-44 lg:w-40 lg:h-44 h-40 object-cover rounded-lg"
                />
                <div className="flex flex-col xl:space-y-6 lg:space-y-6 space-y-2 mt-4 xl:mt-0 lg:mt-0">
                  <p className="xl:text-2xl lg:text-2xl text-xl font-arimo font-semibold">
                    Overview of{" "}
                    <strong className="font-semibold text-blue-500">
                      RBI Guidelines
                    </strong>{" "}
                    for Outward Remittance
                  </p>
                  <div className="font-inter flex items-center text-blue-600 hover:text-blue-800 font-medium">
                    Learn More
                    <ArrowUpRight className="ml-1 w-4 h-4 transition-transform duration-300 group-hover:translate-x-2" />
                  </div>
                </div>
              </a>

              <a
                href="/inward-remittance-limit-in-india-for-foreign-transactions"
                className="group bg-[#E6EEFF] xl:flex lg:flex xl:p-10 lg:p-10 p-3 space-x-6 rounded-lg block transition-transform duration-500 hover:scale-105"
              >
                <img
                  src="/Foreign-Transactions.jpg"
                  className="xl:w-40 xl:h-44 lg:w-40 lg:h-44 h-40 object-cover rounded-lg"
                />
                <div className="flex flex-col xl:space-y-6 lg:space-y-6 space-y-2 mt-4 xl:mt-0 lg:mt-0">
                  <p className="xl:text-2xl lg:text-2xl text-xl font-arimo font-semibold">
                    What is the{" "}
                    <strong className="font-semibold text-blue-500">
                      Inward
                    </strong>{" "}
                    Remittance{" "}
                    <strong className="font-semibold text-blue-500">
                      Limit
                    </strong>{" "}
                    in India for{" "}
                    <strong className="font-semibold text-blue-500">
                      Foreign Transactions?
                    </strong>
                  </p>
                  <div className="font-inter flex items-center text-blue-600 hover:text-blue-800 font-medium">
                    Learn More
                    <ArrowUpRight className="ml-1 w-4 h-4 transition-transform duration-300 group-hover:translate-x-2" />
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
