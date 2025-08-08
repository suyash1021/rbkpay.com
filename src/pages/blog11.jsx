import React, { useState, useEffect, useRef } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Transition } from "@headlessui/react";
// import SingaporeContactForm from "./contactForms/SingaporeContactForm";
// // import ContactForm2 from "./contact-form2";
// import Sub_Service_Title_Component from "./Sub_Service_Title_Component";

export default function India() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRefs = useRef([]);
  const contentRef = useRef(null);
  const titleRef = useRef(null);

  const [openQuestionIndex, setOpenQuestionIndex] = useState(null);

  const questions = [
    {
      question:
        "What services do you offer for international business registration?",
      answer:
        "We offer a variety of services including company formation, banking setup and ongoing business support.",
    },
    {
      question: "How should I start the procedure of registering my business?",
      answer:
        "You can get started by utilizing the contact form available on our website. We will schedule a consultation with our business formation experts to understand your needs and guide you through the entire process step-by-step.",
    },
    {
      question: "How much time will it take to register a company?",
      answer:
        "The time required for registration depends on the type of company and jurisdiction. Generally, it takes between 2 to 4 weeks.",
    },
    {
      question: "How much time will it take to resolve my query?",
      answer: "We aim to resolve all queries within 24 to 48 hours.",
    },
    {
      question: "Where should I submit my details for company formation?",
      answer:
        "You can submit your details through our online form or contact our support team directly.",
    },
    {
      question:
        "Do you provide ongoing assistance after the company is registered?",
      answer:
        "Yes, we offer ongoing support to ensure your business operates smoothly, including compliance, accounting and legal services.",
    },
  ];

  const toggleQuestion = (index) => {
    setOpenQuestionIndex(openQuestionIndex === index ? null : index);
  };

  useEffect(() => {
    sectionRefs.current = sectionRefs.current.slice(0, 10); // Adjust this based on the number of sections

    const observerOptions = {
      root: null,
      rootMargin: "0px",
      threshold: 0.1, // Trigger when 50% of section is visible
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
      observer.observe(section);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  const scrollToSection = (index) => {
    setActiveIndex(index);
    const section = sectionRefs.current[index];
    const contentElement = contentRef.current;

    // Calculate scroll position relative to the content box
    const scrollPosition = section.offsetTop - contentElement.offsetTop;

    contentElement.scrollTo({
      top: scrollPosition,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    const handleScroll = () => {
      const contentElement = contentRef.current;
      const titleElement = titleRef.current;

      if (contentElement && titleElement) {
        const { scrollTop, scrollHeight, clientHeight } = contentElement;
        const scrollPercentage = scrollTop / (scrollHeight - clientHeight);

        titleElement.scrollTo({
          top:
            scrollPercentage *
            (titleElement.scrollHeight - titleElement.clientHeight),
          behavior: "smooth",
        });
      }
    };

    const contentElement = contentRef.current;
    if (contentElement) {
      contentElement.addEventListener("scroll", handleScroll);
    }

    return () => {
      if (contentElement) {
        contentElement.removeEventListener("scroll", handleScroll);
      }
    };
  }, []);

  return (
    <>
      <Header />
      <div className="text-left ml-5 mt-20 mb-5 md:mt-20 md:mb-0 md:text-left">
        <a
          href="/"
          className="inline-block w-auto max-w-xs md:w-auto h-5 text-sm md:text-lg lg:text-xl text-black hover:font-bold hover:text-blue-500 rounded-full font-medium py-1 md:py-2 px-2 md:px-4 focus:outline-none focus:shadow-outline"
        >
          ← Home
        </a>
        <span className="mx-2">|</span>
        <a
          href="/blogs"
          className="inline-block w-auto max-w-xs md:w-auto h-5 text-sm md:text-lg lg:text-xl text-black hover:font-bold hover:text-blue-500 rounded-full font-medium py-1 md:py-2 px-2 md:px-4 focus:outline-none focus:shadow-outline"
        >
          Blogs
        </a>
      </div>
      <div className="mt-5"></div>
      <div className=" font-sans font-bold text-[20px] flex justify-center items-center">
        <h1>News and Blog</h1>
      </div>

      <div className="flex flex-col items-center">
        <h2 className="xl:pt-4 font-sans font-bold xl:text-[35px] text-center text-[22px] xl:ml-32 xl:mr-32 ml-5 mr-5">
          What is SWIFT?
        </h2>
        <img
          src="/swift.jpg"
          className="xl:pt-0 xl:w-1/2 lg:pt-0 lg:w-1/2 md:pt-0 md:w-1/2"
        />
      </div>

      <div>
        <div className="flex min-h-screen  mt-20 mb-20">
          <div
            ref={titleRef}
            className="hidden lg:block rounded   ml-10 mr-10 bg-gray-100 w-1/4 sticky top-20 h-screen overflow-y-auto"
          >
            <ul className="space-y-2">
              <li
                onClick={() => scrollToSection(0)}
                className={`cursor-pointer p-1 ${
                  activeIndex === 0
                    ? "text-blue-500"
                    : "text-black hover:text-blue-500"
                }`}
              >
                1. What are SWIFT Payments?
              </li>

              <li
                onClick={() => scrollToSection(1)}
                className={`cursor-pointer p-1 ${
                  activeIndex === 1
                    ? "text-blue-500"
                    : "text-black hover:text-blue-500"
                } `}
              >
                2. A Brief History of SWIFT
              </li>
              <li
                onClick={() => scrollToSection(2)}
                className={`cursor-pointer p-1 ${
                  activeIndex === 2
                    ? "text-blue-500"
                    : "text-black hover:text-blue-500"
                } `}
              >
                3. How is SWIFT Governed?
              </li>
              <li
                onClick={() => scrollToSection(3)}
                className={`cursor-pointer p-1 ${
                  activeIndex === 3
                    ? "text-blue-500"
                    : "text-black hover:text-blue-500"
                } `}
              >
                4. Geopolitical Relevance of SWIFT
              </li>
              <li
                onClick={() => scrollToSection(4)}
                className={`cursor-pointer p-1 ${
                  activeIndex === 4
                    ? "text-blue-500"
                    : "text-black hover:text-blue-500"
                } `}
              >
                5. Do All Banks Use SWIFT?
              </li>
              <li
                onClick={() => scrollToSection(5)}
                className={`cursor-pointer p-1 ${
                  activeIndex === 5
                    ? "text-blue-500"
                    : "text-black hover:text-blue-500"
                } `}
              >
                6. How SWIFT Works
              </li>
              <li
                onClick={() => scrollToSection(6)}
                className={`cursor-pointer p-2 ${
                  activeIndex === 6
                    ? "text-blue-500"
                    : "text-black hover:text-blue-500"
                } `}
              >
                7. Where to Find Your SWIFT Code
              </li>
              <li
                onClick={() => scrollToSection(7)}
                className={`cursor-pointer p-2 ${
                  activeIndex === 7
                    ? "text-blue-500"
                    : "text-black hover:text-blue-500"
                } `}
              >
                8. Difference Between IBAN and SWIFT Code
              </li>
              <li
                onClick={() => scrollToSection(8)}
                className={`cursor-pointer p-1 ${
                  activeIndex === 8
                    ? "text-blue-500"
                    : "text-black hover:text-blue-500"
                } `}
              >
                9. Consequences of Using the Wrong SWIFT Code
              </li>
              <li
                onClick={() => scrollToSection(9)}
                className={`cursor-pointer p-1 ${
                  activeIndex === 9
                    ? "text-blue-500"
                    : "text-black hover:text-blue-500"
                } `}
              >
                10. Who Uses SWIFT?
              </li>
            </ul>
          </div>
          <div
            ref={contentRef}
            className="p-4 w-full lg:w-3/4 h-screen overflow-y-auto mb-10"
          >
            <>
              <div ref={(el) => (sectionRefs.current[0] = el)} className="mb-8">
                <h1 className="text-xl mb-4">
                  The globalized economy has opened up a world of opportunity
                  for businesses and consumers alike. However, it has also
                  introduced new challenges, such as cross-border ecommerce
                  fraud. Fraudsters are constantly developing new methods to
                  steal money and goods and it is essential for businesses to
                  have robust fraud prevention measures in place.
                </h1>
                <h1 className="text-3xl font-bold hover:underline-offset-4">
                  What are SWIFT Payments?
                </h1>
                <p className="text-lg mt-4">
                  SWIFT (Society for Worldwide Interbank Financial
                  Telecommunications) is a global messaging network facilitating
                  international money transfers. While SWIFT doesn't transfer
                  money directly, it sends payment orders between banks.
                </p>
              </div>

              <div ref={(el) => (sectionRefs.current[1] = el)} className="mb-8">
                <h2 style={{ fontWeight: "bold", fontSize: "30px" }}>
                  A Brief History of SWIFT
                </h2>
                <p style={{ fontSize: "16px", lineHeight: "1.6" }}>
                  Founded in Brussels in the 1970s, SWIFT replaced the TELEX
                  system with a standardized, secure method for processing
                  international payments. Today, over 11,000 financial
                  institutions across 212 countries use SWIFT.
                </p>
              </div>

              <div ref={(el) => (sectionRefs.current[2] = el)} className="mb-8">
                <h2 style={{ fontWeight: "bold", fontSize: "30px" }}>
                  How is SWIFT Governed?
                </h2>
                <p style={{ fontSize: "16px", lineHeight: "1.6" }}>
                  SWIFT is regulated by the National Bank of Belgium and
                  overseen by central banks from major economies, including the
                  G10 countries. It is owned by its member financial
                  institutions, who elect its Board of Directors.
                </p>
              </div>

              <div ref={(el) => (sectionRefs.current[3] = el)} className="mb-8">
                <h2 style={{ fontWeight: "bold", fontSize: "30px" }}>
                  Geopolitical Relevance of SWIFT
                </h2>
                <p style={{ fontSize: "16px", lineHeight: "1.6" }}>
                  SWIFT plays a crucial role in international sanctions. For
                  instance, the EU has used SWIFT to enforce sanctions on
                  countries like Iran and Russia by cutting off their access to
                  the network.
                </p>
              </div>

              <div ref={(el) => (sectionRefs.current[4] = el)} className="mb-8">
                <h1 className="text-[30px] font-bold ">
                  Do All Banks Use SWIFT?
                </h1>
                <br />
                <div>
                  <span className="text-">
                    Not all banks are SWIFT members. Many smaller banks and
                    credit unions, particularly in the U.S., rely on other
                    systems for international transfers.
                  </span>
                  <br />
                  <br />
                </div>
              </div>
              <div ref={(el) => (sectionRefs.current[5] = el)} className="mb-8">
                <h1 className="text-3xl font-bold">How SWIFT Works</h1>
                <br />
                <div>
                  <span className="text-lg">
                    SWIFT codes, also known as BICs, are used to identify banks
                    globally. A SWIFT transaction involves sending payment
                    orders between banks, using these codes to ensure accuracy.
                  </span>
                  <br />
                  <br />
                </div>
              </div>
              <div ref={(el) => (sectionRefs.current[6] = el)} className="mb-8">
                <h1 className="text-3xl font-bold">
                  Where to Find Your SWIFT Code
                </h1>
                <br />
                <span className="text-lg">
                  Your bank's SWIFT code can be found on its website or through
                  customer service. It's an 8-11 character code used for
                  identifying the bank during transactions.
                </span>
                <br />
                <br />
              </div>
              <div ref={(el) => (sectionRefs.current[7] = el)} className="mb-8">
                <h1 className="text-3xl font-bold">
                  Difference Between IBAN and SWIFT Code
                </h1>
                <br />
                <span className="text-lg">
                  (International Bank Account Number) identifies individual bank
                  accounts, while SWIFT codes identify banks. Both are needed
                  for international transfers.
                </span>
                <br />
                <br />
              </div>
              <div ref={(el) => (sectionRefs.current[8] = el)} className="mb-8">
                <h1 className="text-3xl font-bold">
                  Consequences of Using the Wrong SWIFT Code
                </h1>
                <br />
                <ul className="list-disc list-inside mb-4 text-lg ">
                  <li>
                    Incorrect SWIFT codes can lead to returned payments and
                    potential fees. If you use a valid but incorrect code, the
                    recipient bank may reject the transfer.
                  </li>
                </ul>
              </div>
              <div ref={(el) => (sectionRefs.current[9] = el)} className="mb-8">
                <h1 className="text-3xl font-bold ">Who Uses SWIFT?</h1>
                <br />
                <span className="text-lg">
                  Banks, asset management companies, clearinghouses and brokers
                  use SWIFT for international payments. However, businesses are
                  increasingly seeking faster, cheaper alternatives.
                </span>
                <br />
                <br />
              </div>
            </>
          </div>
        </div>
      </div>

      <div>
        {/* <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-gray-50 to-gray-100 mt-20 mb-20">
          <div className="bg-gradient-to-r from-gray-100 to-gray-200 p-8 rounded-lg shadow-lg w-full max-w-4xl mx-4 sm:mx-6 md:mx-8 lg:mx-10 xl:mx-12 my-10">
            <h2 className="text-4xl font-bold text-center text-[#388BE2] mb-8">
              FAQ's
            </h2>
            {questions.map((item, index) => (
              <div key={index} className="mb-4">
                <div
                  className={`flex justify-between items-center cursor-pointer p-4 rounded-md transition-all ${
                    openQuestionIndex === index ? "bg-blue-200" : "bg-white"
                  } shadow-md hover:shadow-lg`}
                  onClick={() => toggleQuestion(index)}
                >
                  <h3 className="text-xl font-medium text-[#388BE2]">
                    {item.question}
                  </h3>
                  <span className="text-3xl text-[#388BE2]">
                    {openQuestionIndex === index ? "-" : "+"}
                  </span>
                </div>
                <Transition
                  show={openQuestionIndex === index}
                  enter="transition-opacity duration-300"
                  enterFrom="opacity-0"
                  enterTo="opacity-100"
                  leave="transition-opacity duration-300"
                  leaveFrom="opacity-100"
                  leaveTo="opacity-0"
                >
                  <div className="p-4 bg-white rounded-md mt-2 shadow-inner">
                    <span className="text-gray-700 text-lg">{item.answer}</span>
                  </div>
                </Transition>
              </div>
            ))}
          </div>
        </div> */}
      </div>

      <div className="mt-32">
        <Footer />
      </div>
    </>
  );
}
