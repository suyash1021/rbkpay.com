import React from "react";
import {
  FaFacebookF,
  FaYoutube,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";
import { IoLocationSharp } from "react-icons/io5";
import { CgMail } from "react-icons/cg";

function Footer() {
  return (
    <footer className="text-black bg-gradient-to-br from-[#DFE9FD] via-[#e2e2e6] to-[#edeaea]  pt-10 ">
      <div className="xl:flex 2xl:flex 2xl:justify-center 2xl:space-x-40  xl:px-5  lg:px-5 lg:flex">
        <div className="md:grid md:grid-rows-1   md:grid-cols-3 2xl:grid-cols-3 grid px-5 2xl:space-x-40    grid-cols-2 md:space-x-32  xl:space-x-24  lg:space-x-24 md:px-10">
          <div className="">
            <h4 className="text-[#2575FC] xl:text-[25px] lg:text-[25px]   font-sans font-bold mb-2">
              Product and Services
            </h4>
            <ul className="text-[16px]  font-sans space-y-2 flex-grow">
              <li>
                <a
                  href="/contact"
                  className="hover:text-blue-500 hover:underline"
                >
                  Inward Payments
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  className="hover:text-blue-500 hover:underline"
                >
                  Outward Payments
                </a>
              </li>
              <li>
                <a
                  href="/colandingplatform"
                  className="hover:text-blue-500 hover:underline"
                >
                  Co-Lending Platform
                </a>
              </li>
              <li>
                <a
                  href="/supplychain"
                  className="hover:text-blue-500 hover:underline"
                >
                  Supply Chain Funding
                </a>
              </li>
              <li>
                <a
                  href="/paymentgateway"
                  className="hover:text-blue-500 hover:underline"
                >
                  Payment Gateway
                </a>
              </li>
            </ul>
          </div>

          <div className="pl-16 xl:pl-0 lg:pl-0 md:pl-0">
            <h4 className="text-[#2575FC]  xl:text-[25px] 2xl:text-[25px] lg:text-[25px]  font-sans font-bold mb-2">
              Company
            </h4>
            <ul className="text-[16px] font-sans space-y-2 flex-grow">
              <li>
                <a
                  href="/about"
                  className="hover:text-blue-500 hover:underline"
                >
                  Who we are
                </a>
              </li>
              <li>
                <a
                  href="/partners"
                  className="hover:text-blue-500 hover:underline"
                >
                  Partner's
                </a>
              </li>
              <li>
                <a
                  href="/career"
                  className="hover:text-blue-500 hover:underline"
                >
                  Career
                </a>
              </li>
            </ul>
          </div>

          <div className="pt-5 xl:pt-0 lg:pt-0 md:pt-0">
            <h4 className="text-[#2575FC] xl:text-[25px] 2xl:text-[25px] lg:text-[25px]  font-sans font-bold mb-2">
              Support
            </h4>
            <ul className="text-[16px] font-sans space-y-2 flex-grow">
              <li>
                <a
                  href="/blogs"
                  className="hover:text-blue-500 hover:underline"
                >
                  Blog
                </a>
              </li>
              <li>
                <a
                  href="/use-case"
                  className="hover:text-blue-500 hover:underline"
                >
                  Use Case
                </a>
              </li>
              <li>
                <a href="/faq" className="hover:text-blue-500 hover:underline">
                  FAQ
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  className="hover:text-blue-500 hover:underline"
                >
                  Contact Us
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  className="hover:text-blue-500 hover:underline"
                >
                  Compliance
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className=" flex flex-col items-center xl:items-start lg:items-start px-2">
          <a
            href="/"
            className="flex justify-center items-center text-black mb-3 mt-5 xl:mt-0 lg:mt-0 md:mt-0"
          >
            <img src="/logo.jpg" alt="RBK GFS Logo" className="h-12" />
          </a>
          <div className=" space-y-5 ">
            <div className="flex items-center">
              <IoLocationSharp className="w-8 h-8 text-[#2575FC] mr-2 " />
              <a
                href="https://www.google.com/maps/search/?api=1&query=RBK+Global+Finance+Services+Ltd,+704-07+Maker+Chambers+V,+Nariman+Point,+Mumbai+400021,+India"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#2575FC] hover:underline"
              >
                #704-07 Maker Chambers - V, Nariman Point, <br />
                Mumbai 400 021.
              </a>
            </div>

            <div className="flex">
              <IoLocationSharp className="w-8 h-8 text-blue-500 mr-2" />
              <a
                href="https://www.google.com/maps/place/RBK+PAYMENTS+LIMITED/@18.56115,73.9081638,17z/data=!4m10!1m2!2m1!1sOFFICE+NO+615,+Platinum+Square,+opp+Weikfield+IT+Citi+Info+Park,+Sakore+Nagar,+Viman+Nagar,+Pune,+Maharashtra+411014!3m6!1s0x3bc2c1892ab8c23f:0xed901374b695be71!8m2!3d18.56115!4d73.9122837!15sCnRPRkZJQ0UgTk8gNjE1LCBQbGF0aW51bSBTcXVhcmUsIG9wcCBXZWlrZmllbGQgSVQgQ2l0aSBJbmZvIFBhcmssIFNha29yZSBOYWdhciwgVmltYW4gTmFnYXIsIFB1bmUsIE1haGFyYXNodHJhIDQxMTAxNJIBEHBheW1lbnRfdGVybWluYWzgAQA!16s%2Fg%2F11vzf9nnt8?entry=ttu&g_ep=EgoyMDI0MTAxNi4wIKXMDSoASAFQAw%3D%3D"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#2575FC] hover:underline"
              >
                #615-06 Platinum Square,
                <br />
                Opp. Weikfield It Park, Sakore Nagar,
                <br /> Viman Nagar, Pune, Maharashtra 411014.
              </a>
            </div>

            <a
              href="mailto:info@rbkpay.in"
              className="flex items-center font-semibold text-[#2575FC] hover:text-black  underline space-x-4"
            >
              <CgMail className="w-8 h-8 " />
              <span>info@rbkpay.in</span>
            </a>

            <div className="inline-flex sm:ml-auto   justify-center sm:justify-start pl-7">
              <a
                href="https://www.facebook.com/RBKPay/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1877F2]  bg-white rounded-full px-2 py-2 hover:text-black  mx-2"
              >
                <FaFacebookF className="w-5 h-5" />
              </a>
              <a
                href="https://www.youtube.com/@RBKpay"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#FF0000]   hover:text-black mx-2 bg-white rounded-full px-2 py-2"
              >
                <FaYoutube className="w-5 h-5" />
              </a>
              <a
                href="https://www.instagram.com/rbk_pay/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#FE0F76]   hover:text-black mx-2 bg-white rounded-full px-2 py-2"
              >
                <FaInstagram className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/company/rbk-payments-limited/mycompany/verification/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0A66C2]   hover:text-black mx-2 bg-white rounded-full px-2 py-2"
              >
                <FaLinkedinIn className="w-5 h-5" />
              </a>
              <a
                href="https://x.com/RbkPay"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#000000]   hover:text-black mx-2 bg-white rounded-full px-2 py-2"
              >
                <BsTwitterX className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-[#2575FC] to-[#2575FC]  w-full xl:px-20 lg:px-20 px-2">
        <div className="mx-auto py-5 w-full flex flex-wrap sm:flex-row justify-between">
          <p className="text-white text-sm text-left">
          © {new Date().getFullYear()}. RBK Payments Ltd. All Rights Reserved.
          </p>
          <div className="flex text-white text-sm">
            <a href="/privacypolicy" className="hover:underline mr-4">
              Privacy Policy
            </a>
            <div className="mr-5">|</div>
            <a href="/termservices" className="hover:underline">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
