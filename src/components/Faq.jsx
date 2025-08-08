import React, { useState, useEffect, useRef } from "react";
import { Transition } from "@headlessui/react";

const sections = [
  {
    title: "Is rbkpay.in a wallet?",
    content: (
      <p>
        No, rbkpay.in is not a wallet. It provides a virtual bank account in
        foreign currencies.
      </p>
    ),
  },
  {
    title:
      "Does RBK Payments Ltd. restrict services to any specific businesses or industries?",
    content: (
      <p>
        RBK Payments Ltd. does not support businesses or industries that are
        classified as prohibited or high-risk under our policies. For detailed
        information on these restrictions, please refer to our
        policy documentation <a className="text-blue-500" href="/prohibited">here</a> 
      </p>
    ),
  },
  {
    title: "Does my client need to create an account on rbkpay.in to pay me?",
    content: (
      <ul>
        <li>
          No, your client does not need to create an account on rbkpay.in. You
          will be provided with virtual bank account details and your client can
          directly transfer money to your rbkpay.in account from their own bank
          application.
        </li>
      </ul>
    ),
  },
  {
    title:
      "What is the difference between Local and SWIFT (or Wire) transactions?",
    content: (
      <p>
        Local transfers are transactions made between accounts within the same
        country, similar to IMPS or NEFT in India. SWIFT (or Wire) transfers are
        used to send money between different countries.
      </p>
    ),
  },
  {
    title:
      "What are virtual accounts and how are they different from bank accounts?",
    content: (
      <p>
        Virtual accounts provide bank details for receiving payments in foreign
        currencies. However, they do not offer the full features of a
        traditional bank account.
      </p>
    ),
  },
  {
    title: "Can an Indian have a USD Virtual Account?",
    content: (
      <p>
        Yes, it is legal for Indians to have a USD virtual account for receiving
        foreign payments. The Reserve Bank of India (RBI) allows the opening of
        virtual accounts for this purpose, though there are restrictions on
        opening full-fledged bank accounts in foreign countries.
      </p>
    ),
  },
];

const FAQComponent = () => {
  const [openSectionIndex, setOpenSectionIndex] = useState(null);
  const sectionRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleSection = (index) => {
    setOpenSectionIndex(openSectionIndex === index ? null : index);
  };

  useEffect(() => {
    sectionRefs.current = sectionRefs.current.slice(0, sections.length);

    const observerOptions = {
      root: null,
      rootMargin: "0px",
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const index = sectionRefs.current.indexOf(entry.target);
          setActiveIndex(index);
        }
      });
    }, observerOptions);

    sectionRefs.current.forEach((section) => {
      if (section) {
        observer.observe(section);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div className="flex justify-center items-center  bg-gradient-to-tr from-[#DFE9FD] via-[#FEFEFF] to-[#FFFFFF] mt-20 py-12">
      <div className="bg-gradient-to-r from-gray-100 to-gray-200 p-8 rounded-lg shadow-lg w-full max-w-4xl mx-4 sm:mx-6 md:mx-8 lg:mx-10 xl:mx-12 my-10">
        <h2 className="text-4xl font-bold text-center text-blue-500 mb-8">
          General FAQ
        </h2>
        {sections.map((item, index) => (
          <div key={index} className="mb-4">
            <div
              className={`flex justify-between items-center cursor-pointer p-4 rounded-md transition-all ${
                openSectionIndex === index ? "bg-blue-200" : "bg-white"
              } shadow-md hover:shadow-lg`}
              onClick={() => toggleSection(index)}
            >
              <h3 className="text-xl font-medium text-blue-500">
                {item.title}
              </h3>
              <span className="text-3xl text-blue-500">
                {openSectionIndex === index ? "-" : "+"}
              </span>
            </div>
            <Transition
              show={openSectionIndex === index}
              enter="transition-opacity duration-300"
              enterFrom="opacity-0"
              enterTo="opacity-100"
              leave="transition-opacity duration-300"
              leaveFrom="opacity-100"
              leaveTo="opacity-0"
            >
              <div className="p-4 bg-white rounded-md mt-2 shadow-inner">
                <span className="text-gray-700 text-lg">{item.content}</span>
              </div>
            </Transition>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQComponent;
