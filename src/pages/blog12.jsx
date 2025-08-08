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
          Understanding International Bank Account Numbers (IBANs) with RBK
          Payments
        </h2>
        <img
          src="/bank.jpg"
          className=" h-96 xl:pt-0 xl:w-96 lg:pt-0 lg:w-96 md:pt-0 md:w-96"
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
                1. What is an IBAN?
              </li>

              <li
                onClick={() => scrollToSection(1)}
                className={`cursor-pointer p-1 ${
                  activeIndex === 1
                    ? "text-blue-500"
                    : "text-black hover:text-blue-500"
                } `}
              >
                2. What Does an IBAN Look Like?
              </li>
              <li
                onClick={() => scrollToSection(2)}
                className={`cursor-pointer p-1 ${
                  activeIndex === 2
                    ? "text-blue-500"
                    : "text-black hover:text-blue-500"
                } `}
              >
                3. Finding Your IBAN
              </li>
              <li
                onClick={() => scrollToSection(3)}
                className={`cursor-pointer p-1 ${
                  activeIndex === 3
                    ? "text-blue-500"
                    : "text-black hover:text-blue-500"
                } `}
              >
                4. Banks Using IBANs
              </li>
              <li
                onClick={() => scrollToSection(4)}
                className={`cursor-pointer p-1 ${
                  activeIndex === 4
                    ? "text-blue-500"
                    : "text-black hover:text-blue-500"
                } `}
              >
                5. Sharing Your IBAN
              </li>
              <li
                onClick={() => scrollToSection(5)}
                className={`cursor-pointer p-1 ${
                  activeIndex === 5
                    ? "text-blue-500"
                    : "text-black hover:text-blue-500"
                } `}
              >
                6. The Purpose of IBANs
              </li>
              <li
                onClick={() => scrollToSection(6)}
                className={`cursor-pointer p-2 ${
                  activeIndex === 6
                    ? "text-blue-500"
                    : "text-black hover:text-blue-500"
                } `}
              >
                7. SWIFT/BIC Code vs. IBAN
              </li>
              <li
                onClick={() => scrollToSection(7)}
                className={`cursor-pointer p-2 ${
                  activeIndex === 7
                    ? "text-blue-500"
                    : "text-black hover:text-blue-500"
                } `}
              >
                8. What is SEPA?
              </li>
              <li
                onClick={() => scrollToSection(8)}
                className={`cursor-pointer p-1 ${
                  activeIndex === 8
                    ? "text-blue-500"
                    : "text-black hover:text-blue-500"
                } `}
              >
                9. Cost of Sending Money with an IBAN
              </li>
              <li
                onClick={() => scrollToSection(9)}
                className={`cursor-pointer p-1 ${
                  activeIndex === 9
                    ? "text-blue-500"
                    : "text-black hover:text-blue-500"
                } `}
              >
                10. Why Choose RBK Payments?
              </li>
            </ul>
          </div>
          <div
            ref={contentRef}
            className="p-4 w-full lg:w-3/4 h-screen overflow-y-auto mb-10"
          >
            <>
              <div ref={(el) => (sectionRefs.current[0] = el)} className="mb-8">
                <h1 className="text-[18px] mb-4">
                  The globalized economy has opened up a world of opportunity
                  for businesses and consumers alike. However, it has also
                  introduced new challenges, such as cross-border ecommerce
                  fraud. Fraudsters are constantly developing new methods to
                  steal money and goods and it is essential for businesses to
                  have robust fraud prevention measures in place.
                </h1>
                <a className="text-[16px] mb-4">
                  When engaging in international transactions, a standardised
                  system is necessary to ensure accurate and efficient
                  processing. An International Bank Account Number (IBAN) serves
                  this purpose, especially across Europe. This guide will help
                  you understand IBANs, their structure and their role in global
                  payments.
                </a>
                <h1 className="text-3xl font-bold mt-5 hover:underline-offset-4">
                  What is an IBAN?
                </h1>
                <p className="text-lg mt-4">
                  An IBAN is a unique identifier for bank accounts used to
                  facilitate international payments. Predominantly used in
                  Europe, IBANs help banks process cross-border transactions
                  accurately and efficiently. They are distinct from traditional
                  account numbers and SWIFT/BIC codes.
                </p>
              </div>

              <div ref={(el) => (sectionRefs.current[1] = el)} className="mb-8">
                <h2 style={{ fontWeight: "bold", fontSize: "30px" }}>
                  What Does an IBAN Look Like?
                </h2>
                <a style={{ fontSize: "18px", lineHeight: "1.6" }}>
                  An IBAN can have up to 34 alphanumeric characters. Its length
                  and format vary by country. For example:
                  <li>United Kingdom: 22 characters</li>
                  <li>France: 27 characters</li>
                  <li>Germany: 22 characters</li>
                  <li>Italy: 27 characters</li>
                  <li>Switzerland: 21 characters</li>
                  <li>Spain: 24 characters</li>
                  <li>Norway: 15 characters</li>
                  <li>Each IBAN includes:</li>
                  <li>Country Code: Identifies the country of the bank.</li>
                  <li>Check Digits: Used for validation to prevent errors.</li>
                  <li>Bank Identifier: Identifies the specific bank.</li>
                  <li>Branch Code: Identifies the bank branch.</li>
                  <li>
                    Account Number: The unique number for the bank account.
                  </li>
                  <li>
                    For instance, a UK IBAN might look like this:
                    GB12ABCD03579076453987.
                  </li>
                </a>
              </div>

              <div ref={(el) => (sectionRefs.current[2] = el)} className="mb-8">
                <h2 style={{ fontWeight: "bold", fontSize: "30px" }}>
                  Finding Your IBAN
                </h2>
                <p style={{ fontSize: "18px", lineHeight: "1.6" }}>
                  You can locate your IBAN on your bank statements or through
                  your online banking platform. If you’re unable to find it,
                  contact your bank for assistance or use an online IBAN
                  calculator.
                </p>
              </div>

              <div ref={(el) => (sectionRefs.current[3] = el)} className="mb-8">
                <h2 style={{ fontWeight: "bold", fontSize: "30px" }}>
                  Banks Using IBANs
                </h2>
                <p style={{ fontSize: "18px", lineHeight: "1.6" }}>
                  While IBANs are primarily used in Europe, some countries
                  outside Europe also adopt this system, such as the UAE, Israel
                  and Ukraine. However, banks in countries like the USA,
                  Australia, China and New Zealand do not use IBANs. Instead,
                  they rely on routing numbers and SWIFT codes for international
                  transactions. Here is the list of countries which are in the
                  IBAN system in the IBAN registry
                </p>
              </div>

              <div ref={(el) => (sectionRefs.current[4] = el)} className="mb-8">
                <h1 className="text-[30px] font-bold mb-0 ">
                  Sharing Your IBAN
                </h1>
                <br />
                <div>
                  <span className="text-lg">
                    Sharing your IBAN is safe and necessary for receiving
                    international payments. It cannot be used to withdraw money
                    from your account, only to deposit funds. Be cautious,
                    however, with sharing sensitive information such as your
                    credit card number, CVV and expiration date.
                  </span>
                  <br />
                  <br />
                </div>
              </div>
              <div ref={(el) => (sectionRefs.current[5] = el)} className="mb-8">
                <h1 className="text-3xl font-bold">The Purpose of IBANs</h1>
                <br />
                <div>
                  <span className="text-lg">
                    IBANs were introduced to standardize the way bank accounts
                    are identified internationally, reducing errors and delays
                    in processing cross-border payments. This standardization
                    began with ISO 13616:1997 and has been updated to the
                    current ISO 13616-2:2007.
                  </span>
                  <br />
                  <br />
                </div>
              </div>
              <div ref={(el) => (sectionRefs.current[6] = el)} className="mb-8">
                <h1 className="text-3xl font-bold">SWIFT/BIC Code vs. IBAN</h1>
                <br />
                <span className="text-lg">
                  SWIFT codes (or BIC codes) identify banks, while IBANs
                  identify specific bank accounts. The SWIFT network,
                  established before IBANs, handles most international transfers
                  but often requires additional account details such as the
                  IBAN.
                </span>
                <br />
                <br />
              </div>
              <div ref={(el) => (sectionRefs.current[7] = el)} className="mb-8">
                <h1 className="text-3xl font-bold">What is SEPA?</h1>
                <br />
                <span className="text-lg">
                  The Single Euro Payments Area (SEPA) enables euro transfers
                  across 36 countries. SEPA transactions require both an IBAN
                  and a SWIFT code. Not all European banks participate in SEPA,
                  so it’s important to verify your bank's membership.
                </span>
                <br />
                <br />
              </div>
              <div ref={(el) => (sectionRefs.current[8] = el)} className="mb-8">
                <h1 className="text-3xl font-bold">
                  Cost of Sending Money with an IBAN
                </h1>
                <br />
                <ul className="list-disc list-inside mb-4 text-lg ">
                  <span>
                    The cost of sending money internationally varies based on
                    the transfer method (SWIFT, SEPA or services like RBK
                    Payments) and currency conversion requirements.
                  </span>
                </ul>
              </div>
              <div ref={(el) => (sectionRefs.current[9] = el)} className="mb-8">
                <h1 className="text-3xl font-bold ">
                  Why Choose RBK Payments?
                </h1>
                <br />
                <span className="text-lg">
                  RBK Payments offers a secure, fast and cost-effective way to
                  manage international transactions. With our multi-currency
                  accounts, you can send and receive payments globally without
                  high fees or long delays. Most transfers clear within one day,
                  ensuring your money reaches its destination swiftly.
                </span>
                <span className="text-lg">
                  For more information on how RBK Payments can streamline your
                  global transactions, sign up today or speak with one of our
                  specialists. Enjoy seamless international payments with
                  competitive exchange rates and minimal fees.
                </span>
                <span className="text-lg">
                  Explore the benefits of RBK Payments for your global
                  transactions and experience the efficiency and security of our
                  services. Sign up for a free account today.
                </span>
                <br />
                <br />
              </div>
            </>
          </div>
        </div>
      </div>

      <div className="mt-32">
        <Footer />
      </div>
    </>
  );
}
