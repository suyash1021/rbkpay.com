import React, { useState } from "react";
import { Disclosure } from "@headlessui/react";
import {
  MenuIcon,
  XIcon,
  ChevronDownIcon,
  ChevronUpIcon,
} from "@heroicons/react/outline";

function Header() {
  const [showCompanyDropdown, setShowCompanyDropdown] = useState(false);
  const [isCompanyDropdownOpen, setCompanyDropdownOpen] = useState(false);
  const toggleCompanyDropdown = () =>
    setCompanyDropdownOpen(!isCompanyDropdownOpen);

  const [showSubNav, setShowSubNav] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState(null);
  const [isDropdownOpen2, setIsDropdownOpen2] = useState(false);
  let timer;

  const handleSubNavMouseEnter = () => {
    clearTimeout(timer);
    setShowSubNav(true);
  };

  const handleSubNavMouseLeave = () => {
    timer = setTimeout(() => {
      setShowSubNav(false);
    }, 200);
  };

  const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen);

  const toggleSubmenu = (submenu) => {
    if (openSubmenu === submenu) {
      setOpenSubmenu(null);
    } else {
      setOpenSubmenu(submenu);
    }
  };
  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-50 ">
        <header className=" p-4 bg-white  border-b shadow-sm hidden lg:block xl:block 2xl:block ">
          <div className="container mx-auto flex justify-between px-10">
            <a href="/" className="flex items-center text-[#01012f] ">
              <img src="/logo.jpg" alt="Logo" className="h-12" />
            </a>
            <div className="flex justify-center items-center space-x-9">
              <div
                className="transition-opacity duration-150 ease-in-out opacity-100"
                onMouseEnter={handleSubNavMouseEnter}
                onMouseLeave={handleSubNavMouseLeave}
              >
                <a
                  className="font-inter   text-[15px] hover:text-blue-500 flex items-center"
                 
                >
                  Services
                  <ChevronDownIcon
                    className={`h-5 w-5 ml-1 transform transition-transform duration-300 ${
                      showSubNav ? "rotate-180" : ""
                    }`}
                  />
                </a>
                {showSubNav && (
                  <div
                    className="absolute top-full right-0 xl:w-[1263px] lg:w-[1263px] bg-white border py-8 px-10 rounded-b-lg  transition-opacity duration-150 ease-in-out opacity-100"
                    onMouseEnter={handleSubNavMouseEnter}
                    onMouseLeave={handleSubNavMouseLeave}
                  >
                    <div className="container mx-auto font-inter mt-0">
                      <div className="flex jus">
                        <div className="flex flex-col p-4">
                          <div className="mb-4 flex items-center space-x-4">
                            <img
                              src="/inward.png"
                              alt="/Blog Icon"
                              className="w-10 h-10"
                            />
                            <div>
                              <a href="/inward-payments">
                                <p className="text-black font-inter font-semibold text-base   hover:text-blue-500">
                                  Inward Payments
                                </p>
                                <p className="text-gray-600 text-sm hover:text-blue-500">
                                  Receive international payments within a 24 h
                                  with lowest FX rate.
                                </p>
                              </a>
                            </div>
                          </div>

                          <div className="mb-4 flex items-center space-x-4">
                            <img
                              src="/outward.png"
                              alt="/outward"
                              className="w-10 h-10"
                            />
                            <div>
                              <a href="/outward-remittance">
                                <p className="text-black font-inter font-semibold text-base   hover:text-blue-500">
                                  Outward Payments
                                </p>
                                <p className="text-gray-600 text-sm hover:text-blue-500">
                                  For students and professionals Pay University
                                  Fees, Cover Living Expenses and Manage More,
                                  All in One Smooth Transfer.
                                </p>
                              </a>
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-col p-4">
                          <div className="mb-4 flex items-center space-x-3">
                            <img
                              src="/colanding.png"
                              alt="Colanding Icon"
                              className="w-10 h-10"
                            />
                            <div>
                              <a href="/colandingplatform">
                                <p className="text-black font-inter font-semibold text-base   hover:text-blue-500">
                                  Co-lending Platform
                                </p>
                                <p className="text-gray-600 text-sm hover:text-blue-500">
                                  Explore RBK Payments Ltd's comprehensive
                                  Colanding Platform for collaborative financial
                                  growth.
                                </p>
                              </a>
                            </div>
                          </div>

                          <div className="mb-4 flex items-center space-x-3">
                            <img
                              src="/funding.png"
                              alt="Supply Chain Icon"
                              className="w-10 h-10"
                            />
                            <div>
                              <a href="/supplychain">
                                <p className="text-black font-inter font-semibold text-base   hover:text-blue-500">
                                  Supply Chain Funding
                                </p>
                                <p className="text-gray-600 text-sm hover:text-blue-500">
                                  Optimize your business operations with Supply
                                  Chain Funding solutions from RBK Payments Ltd.
                                </p>
                              </a>
                            </div>
                          </div>

                          <div className="mb-4 flex items-center space-x-3">
                            <img
                              src="/payment.png"
                              alt="Payment Gateway Icon"
                              className="w-10 h-10"
                            />
                            <div>
                              <a href="/paymentgateway">
                                <p className="text-black font-inter font-semibold text-base   hover:text-blue-500">
                                  Payment Gateway
                                </p>
                                <p className="text-gray-600 text-sm hover:text-blue-500">
                                  Seamless transactions with RBK Payments Ltd’s
                                  advanced Payment Gateway services for secure
                                  payments.
                                </p>
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div
                className="relative "
                onMouseEnter={() => setShowCompanyDropdown(true)}
                onMouseLeave={() => setShowCompanyDropdown(false)}
              >
                <a
                  className="  font-inter   text-[15px] hover:text-blue-500 flex items-center"
                >
                  Company
                  <ChevronDownIcon
                    className={`h-5 w-5 ml-1 transform transition-transform duration-300 ${
                      showCompanyDropdown ? "rotate-180" : ""
                    }`}
                  />
                </a>
                {showCompanyDropdown && (
                  <div className="absolute pt-7  xl:left-16 lg:left-24  transform -translate-x-1/2  transition-opacity duration-150 ease-in-out opacity-100">
                    <div className="flex flex-col xl:w-[1263px]  lg:w-[1263px]  pt-5 pb-5 bg-white border shadow-md space-y-2  rounded-b-lg ">
                      <div className="container">
                        <div className="flex space-x-20  h-full px-10">
                          <div className="flex flex-col">
                            <div className="flex items-center space-x-0 mb-1">
                              <p className="text-blue-500 font-mono font-bold text-xl hover:blue-500 cursor-pointer capitalize">
                                About RBK Pay
                              </p>
                            </div>
                            <div className="mt-1 mb-2 text-gray-600  text-sm">
                              <ul className="list-inside text-gray-600  text-sm">
                                <li className="hover:animate w-full text-sm hover:text-blue-500">
                                  Learn more about the company.
                                </li>
                              </ul>
                            </div>
                            <div className="pt-3 text-gray-600  text-sm">
                              <ul className="list-custom list-inside text-gray-600  text-sm space-y-2">
                                <a href="/about">
                                  <li className="flex items-center space-x-3 hover-animate cursor-pointer hover:text-blue-500">
                                    <img
                                      src="/weare.png"
                                      alt="Who We Are Icon"
                                      className="w-7 h-7"
                                    />
                                    <div className="font-semibold hover:text-[#2575fc]  text-black">
                                      Who we are
                                    </div>
                                  </li>
                                </a>
                              </ul>
                            </div>
                          </div>

                          <div className="flex flex-col">
                            <div className="flex items-center space-x-0 mb-1">
                              <p className="text-blue-500 ont-mono font-bold text-xl hover:blue-500 cursor-pointer capitalize">
                                Join Us
                              </p>
                            </div>
                            <div className="mt-1 mb-2 text-gray-600  text-sm">
                              <ul className="list-inside text-gray-600  text-sm">
                                <li className="hover:animate w-full text-sm hover:text-blue-500">
                                  Explore the opportunities to work together.
                                </li>
                              </ul>
                            </div>
                            <div className="pt-3 text-gray-600  text-sm">
                              <ul className="list-custom list-inside text-gray-600  text-sm">
                                <a href="/partners">
                                  <li className="flex items-center space-x-3   hover-animate cursor-pointer hover:text-blue-500">
                                    <img
                                      src="/partners.png"
                                      alt="Blog Icon"
                                      className="w-7 h-7"
                                    />
                                    <div className="font-semibold hover:text-[#2575fc]  text-black">
                                      Partner's
                                    </div>
                                  </li>
                                </a>
                                <li className=" text-gray-600  text-sm">
                                  Stay updated with the latest insights and
                                  trends in our industry.
                                </li>
                                <a href="/career">
                                  <li className="flex items-center pt-4 space-x-3 hover-animate cursor-pointer hover:text-blue-500">
                                    <img
                                      src="/career.png"
                                      alt="Support Icon"
                                      className="w-7 h-7"
                                    />
                                    <div className="font-semibold hover:text-[#2575fc]  text-black">
                                      Career
                                    </div>
                                  </li>
                                </a>
                                <li className=" text-gray-600  text-sm">
                                  Find the guidance you need through our
                                  dedicated career support resources.
                                </li>
                              </ul>
                            </div>
                          </div>

                          <div className="flex flex-col">
                            <div className="flex items-center  space-x-4 mb-1">
                              <p className="text-blue-500 ont-mono font-bold text-xl hover:blue-500 cursor-pointer capitalize">
                                Support
                              </p>
                            </div>
                            <div className="mt-1 mb-2 text-gray-600  text-sm">
                              <ul className="list-inside text-gray-600  text-sm">
                                <li className="hover:animate w-full text-sm hover:text-blue-500">
                                  Access more information and tools.
                                </li>
                              </ul>
                            </div>
                            <div className=" text-gray-600  text-sm">
                              <ul className="list-custom list-inside text-gray-600  text-sm">
                                <li className="flex items-center space-x-3   hover-animate cursor-pointer hover:text-blue-500">
                                  <img
                                    src="/blogblue.png"
                                    alt="Blog Icon"
                                    className="w-7 h-7"
                                  />
                                  <a href="/blogs">
                                    <div className="font-semibold hover:text-[#2575fc]  text-black">
                                      Blog
                                    </div>
                                  </a>
                                </li>
                                <li className=" text-gray-600 w-full  text-sm">
                                  Stay updated with latest insights and trends
                                  in our industry.
                                </li>

                                <a href="/use-case">
                                  <li className="flex items-center pt-2 space-x-3 hover-animate cursor-pointer hover:text-blue-500">
                                    <img
                                      src="/usecase.png"
                                      alt="Support Icon"
                                      className="w-7 h-7"
                                    />
                                    <div className="font-semibold hover:text-[#2575fc]  text-black">
                                      Use Case
                                    </div>
                                  </li>
                                </a>

                                <li className=" text-gray-600 w-full text-sm">
                                  Get the help you need with our dedicated
                                  support resources.
                                </li>
                                <a href="/faq">
                                  <li className="flex items-center pt-2 space-x-3 hover-animate cursor-pointer hover:text-blue-500">
                                    <img
                                      src="/Faq.png"
                                      alt="FAQ Icon"
                                      className="w-7 h-7"
                                    />
                                    <div className="font-semibold hover:text-[#2575fc]  text-black">
                                      FAQ
                                    </div>
                                  </li>

                                  <li className=" text-gray-600 w-full  text-sm">
                                    Find answers to the questions about our
                                    services.
                                  </li>
                                </a>
                                <a href="/contact">
                                  <li className="flex items-center pt-2 space-x-3 hover-animate cursor-pointer hover:text-blue-500">
                                    <img
                                      src="/Support.png"
                                      alt="FAQ Icon"
                                      className="w-7 h-7"
                                    />
                                    <div className="font-semibold hover:text-[#2575fc]  text-black">
                                      Contact Us
                                    </div>
                                  </li>
                                  <li className=" text-gray-600 w-full  text-sm">
                                    Get in touch with us for personalized
                                    solutions tailored to your needs.
                                  </li>
                                </a>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <button
                onClick={() =>
                  window.open(
                    "https://rbkpayments.com/login",
                    "_blank",
                    "noopener,noreferrer"
                  )
                }
                className=" hover:border-black hover:bg-blue-500 hover:text-white  text-sm  font-inter   border  border-blue-500  rounded-full px-4 py-1.5"
              >
                Sign-In For Inward Remittance
              </button>

              <button
                onClick={() =>
                  window.open(
                    "https://rbkpay.fairexpay.com",
                    "_blank",
                    "noopener,noreferrer"
                  )
                }
                className=" hover:border-black hover:bg-blue-500 hover:text-white text-sm  font-inter  border border-blue-500 rounded-full px-4 py-1.5"
              >
                Sign-In For Outward Remittance
              </button>
            </div>
          </div>
        </header>
      </div>

      <header className="block text-white font-sans fixed w-screen z-50 lg:hidden xl:hidden 2xl:hidden">
        <Disclosure
          as="nav"
          className="bg-white fixed top-0 left-0 right-0 z-50 shadow-lg"
        >
          {({ open }) => (
            <>
              <div className="uppercase max-w-7xl mx-auto px-2 sm:px-6 lg:px-8">
                <div className="relative flex items-center justify-between h-14">
                  <div className="absolute inset-y-0 right-0 flex items-center lg:hidden">
                    <Disclosure.Button className="inline-flex items-center justify-center p-2 rounded-md text-gray-800 hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white">
                      <span className="sr-only">Open main menu</span>
                      {open ? (
                        <XIcon className="block h-6 w-6" aria-hidden="true" />
                      ) : (
                        <MenuIcon
                          className="block h-6 w-6"
                          aria-hidden="true"
                        />
                      )}
                    </Disclosure.Button>
                  </div>
                  <div className="flex-shrink-0 flex items-center">
                    <a href="/" className="flex flex-row">
                      <img src="/logo.jpg" alt="Logo" className="h-12" />
                    </a>
                  </div>
                </div>
              </div>
              <Disclosure.Panel className="lg:hidden bg-white">
                <div>
                  <Disclosure.Button
                    key={"HOME"}
                    as="a"
                    href={"/"}
                    className="text-black hover:text-blue-500 transition duration-300 ease-in-out font-Sans hover:font-bold block px-3 py-2 rounded-md text-base font-medium"
                    aria-current={undefined}
                  >
                    Home
                  </Disclosure.Button>
                  <Disclosure.Button
                    key={"about"}
                    as="a"
                    href={"/about"}
                    className="hover:underline text-black hover:text-blue-500 transition duration-300 ease-in-out font-Sans hover:font-bold block px-3 py-2  rounded-md text-base font-medium"
                    aria-current={undefined}
                  >
                    Who we are
                  </Disclosure.Button>
                  <div className="relative">
                    <div className="flex items-center justify-between">
                      <Disclosure.Button
                        key={"Services"}
                        as="a"
                        className="hover:underline text-black hover:text-blue-500 transition duration-300 ease-in-out font-Sans hover:font-bold block px-3 py-2 rounded-md text-base font-medium"
                        aria-current={undefined}
                      >
                        Product and Services
                      </Disclosure.Button>
                      <button
                        onClick={toggleDropdown}
                        className="flex items-center text-blue-500 w-12 hover:text-blue-700 transition duration-300 ease-in-out"
                      >
                        {isDropdownOpen ? (
                          <ChevronUpIcon
                            className="h-12 w-12 mr-4"
                            aria-hidden="true"
                          />
                        ) : (
                          <ChevronDownIcon
                            className="h-12 w-12 mr-4"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    </div>
                    {isDropdownOpen && (
                      <div className="absolute left-0 right-0 mx-auto mt-2 bg-white rounded-md shadow-lg py-1 z-10 w-full">
                        <div className="relative">
                          <button
                            onClick={() => toggleSubmenu("customDevelopment")}
                            className="text-blue-500 flex justify-between px-3  rounded-md text-base font-medium w-full text-left"
                          >
                            <a href="/inward-payments">Inward Payments</a>
                          </button>
                        </div>
                        <div className="relative">
                          <button
                            onClick={() => toggleSubmenu("dataScience")}
                            className="text-blue-500 flex justify-between px-3 py-2 rounded-md text-base font-medium w-full text-left"
                          >
                            <a href="/outward-remittance"> Outward Payments</a>
                          </button>
                        </div>
                        <div className="relative">
                          <button
                            onClick={() => toggleSubmenu("dataScience")}
                            className="text-blue-500 flex justify-between px-3 py-2 rounded-md text-base font-medium w-full text-left"
                          >
                            <a href="/colandingplatform">
                              {" "}
                              Co-lending Platform
                            </a>
                          </button>
                        </div>
                        <div className="relative">
                          <button
                            onClick={() => toggleSubmenu("dataScience")}
                            className="text-blue-500 flex justify-between px-3 py-2 rounded-md text-base font-medium w-full text-left"
                          >
                            <a href="/supplychain"> Supply Chain Funding</a>
                          </button>
                        </div>
                        <div className="relative">
                          <button
                            onClick={() => toggleSubmenu("dataScience")}
                            className="text-blue-500 flex justify-between px-3 py-2 rounded-md text-base font-medium w-full text-left"
                          >
                            <a href="/paymentgateway"> Payment Gateway</a>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="relative">
                    <div className="flex items-center justify-between">
                      <Disclosure.Button
                        key={"company"}
                        as="a"
                        className="hover:underline text-black hover:text-blue-500 transition duration-300 ease-in-out font-Sans hover:font-bold block px-3 py-2 rounded-md text-base font-medium"
                      >
                        <span className="text-black">Company</span>
                      </Disclosure.Button>
                      <button
                        onClick={toggleCompanyDropdown}
                        className="flex items-center text-blue-500 w-12 hover:text-blue-700 transition duration-300 ease-in-out"
                      >
                        {isCompanyDropdownOpen ? (
                          <ChevronUpIcon
                            className="h-12 w-12 mr-4"
                            aria-hidden="true"
                          />
                        ) : (
                          <ChevronDownIcon
                            className="h-12 w-12 mr-4"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    </div>
                    {isCompanyDropdownOpen && (
                      <div className="absolute left-0 right-0 mx-auto  bg-white rounded-md shadow-lg  z-10 w-full">
                        <div className="relative">
                          <Disclosure.Button
                            as="a"
                            href="/partners"
                            className="text-blue-500  hover:text-blue-500 transition duration-300 ease-in-out block px-3 py-2 rounded-md text-base font-medium"
                          >
                            Partners
                          </Disclosure.Button>
                        </div>
                        <div className="relative">
                          <Disclosure.Button
                            as="a"
                            href="/career"
                            className="text-blue-500 hover:text-blue-500 transition duration-300 ease-in-out block px-3 py-2 rounded-md text-base font-medium"
                          >
                            Careers
                          </Disclosure.Button>
                        </div>
                        <div className="relative">
                          <Disclosure.Button
                            as="a"
                            href="/blogs"
                            className="text-blue-500 hover:text-blue-500 transition duration-300 ease-in-out block px-3 py-2 rounded-md text-base font-medium"
                          >
                            Blog
                          </Disclosure.Button>
                        </div>
                        <div className="relative">
                          <Disclosure.Button
                            as="a"
                            href="/use-case"
                            className="text-blue-500 hover:text-blue-500 transition duration-300 ease-in-out block px-3 py-2 rounded-md text-base font-medium"
                          >
                            Use Case
                          </Disclosure.Button>
                        </div>
                        <div className="relative">
                          <Disclosure.Button
                            as="a"
                            href="/faq"
                            className="text-blue-500 hover:text-blue-500 transition duration-300 ease-in-out block px-3 py-2 rounded-md text-base font-medium"
                          >
                            FAQ
                          </Disclosure.Button>
                        </div>
                        <div className="relative">
                          <Disclosure.Button
                            as="a"
                            href="/contact"
                            className="text-blue-500 hover:text-blue-500 transition duration-300 ease-in-out block px-3 py-2 rounded-md text-base font-medium"
                          >
                            Contact Us
                          </Disclosure.Button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-2 py-2 px-2">
                  <button
                    onClick={() =>
                      window.open(
                        "https://rbkpayments.com/login",
                        "_blank",
                        "noopener,noreferrer"
                      )
                    }
                    className=" hover:border-black hover:bg-blue-500 text-black  hover:text-white  text-sm  font-inter   border  border-blue-500  rounded-full px-4 py-1.5"
                  >
                    Sign-In For Inward Remittance
                  </button>

                  <button
                    onClick={() =>
                      window.open(
                        "https://rbkpay.fairexpay.com",
                        "_blank",
                        "noopener,noreferrer"
                      )
                    }
                    className=" hover:border-black hover:bg-blue-500 text-black  hover:text-white text-sm  font-inter  border border-blue-500 rounded-full px-4 py-1.5"
                  >
                    Sign-In For Outward Remittance
                  </button>
                </div>
              </Disclosure.Panel>
            </>
          )}
        </Disclosure>
      </header>
    </>
  );
}
export default Header;
