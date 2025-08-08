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
      question: "1. Is Fedwire the same as a wire transfer?",
      answer:
        "Fedwire is a type of wire transfer system, but wire transfers can also occur through other systems. Fedwire is known for handling large, urgent transactions within the U.S.",
    },
    {
      question: "2. How do ACH, Fedwire and SWIFT differ?",
      answer:
        "ACH, Fedwire and SWIFT are all payment networks, but they vary in speed, cost and use cases. ACH takes 3 to 5 business days, SWIFT can take up to 5 days for international transactions, while Fedwire offers instant settlement for high-value transfers.",
    },
    {
      question: "3. What is Fedwire’s transaction system?",
      answer:
        "Fedwire operates on a Real-Time Gross Settlement (RTGS) system, meaning each transaction is processed immediately and individually.",
    },
    {
      question: "4. Which is faster, ACH or a wire transfer?",
      answer:
        "Wire transfers, including Fedwire, are faster because they settle transactions instantly through RTGS systems. ACH, on the other hand, typically takes 3-4 business days, unless it's a same-day ACH transaction.By understanding these differences, you can choose the payment method that best fits your needs.",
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
        <h>News and Blog</h>
      </div>

      <div className="flex flex-col items-center">
        <h2 className="xl:pt-4 font-sans font-bold xl:text-[35px] text-center text-[22px] xl:ml-32 xl:mr-32 ml-5 mr-5">
          Fedwire Vs ACH: Selecting the Best Payment Method in India
        </h2>
        <img
          src="/onlinepayment.jpg"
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
                1. What is Fedwire?
              </li>

              <li
                onClick={() => scrollToSection(1)}
                className={`cursor-pointer p-1 ${
                  activeIndex === 1
                    ? "text-blue-500"
                    : "text-black hover:text-blue-500"
                } `}
              >
                2. What is ACH?
              </li>
              <li
                onClick={() => scrollToSection(2)}
                className={`cursor-pointer p-1 ${
                  activeIndex === 2
                    ? "text-blue-500"
                    : "text-black hover:text-blue-500"
                } `}
              >
                3. Key Differences Between Fedwire and ACH
              </li>
              <li
                onClick={() => scrollToSection(3)}
                className={`cursor-pointer p-1 ${
                  activeIndex === 3
                    ? "text-blue-500"
                    : "text-black hover:text-blue-500"
                } `}
              >
                4. How to Choose the Right Payment Method
              </li>
              <li
                onClick={() => scrollToSection(4)}
                className={`cursor-pointer p-1 ${
                  activeIndex === 4
                    ? "text-blue-500"
                    : "text-black hover:text-blue-500"
                } `}
              >
                5.Conclusion
              </li>
              {/* <li
                onClick={() => scrollToSection(5)}
                className={`cursor-pointer p-1 ${
                  activeIndex === 5
                   ? "text-blue-500"
                    : "text-black hover:text-blue-500"
                } `}
              >
                Opening a Corporate Bank Account in Singapore
              </li> */}
              {/* <li
                onClick={() => scrollToSection(6)}
                className={`cursor-pointer p-2 ${
                  activeIndex === 6
                    ? "bg-teal-500 text-white"
                    : "bg-white text-black"
                } rounded-md shadow`}
              >
                Advantages of Company Formation in Singapore
              </li>
              <li
                onClick={() => scrollToSection(7)}
                className={`cursor-pointer p-2 ${
                  activeIndex === 7
                    ? "bg-teal-500 text-white"
                    : "bg-white text-black"
                } rounded-md shadow`}
              >
                How Long Does it Take to Register a Company in Singapore?
              </li> */}
              {/* <li
                onClick={() => scrollToSection(8)}
                className={`cursor-pointer p-1 ${
                  activeIndex === 8
                   ? "text-blue-500"
                    : "text-black hover:text-blue-500"
                } `}
              >
                How Positive Zone Will Simplify This for You!
              </li>
              <li
                onClick={() => scrollToSection(9)}
                className={`cursor-pointer p-1 ${
                  activeIndex === 9
                    ? "text-blue-500"
                    : "text-black hover:text-blue-500"
                } `}
              >
                Conclusion
              </li> */}
            </ul>
          </div>
          <div
            ref={contentRef}
            className="p-4 w-full lg:w-3/4 h-screen overflow-y-auto mb-10"
          >
            <>
              <div ref={(el) => (sectionRefs.current[0] = el)} className="mb-8">
                <h className="text-[20px] ">
                  <h className="text-[18px] ">
                    When it comes to electronic payment systems in the United
                    States, two primary options stand out: Fedwire and the
                    Automated Clearing House (ACH) network. While both
                    facilitate electronic fund transfers, each system has unique
                    features that make it suitable for specific financial
                    transactions. This article breaks down the differences
                    between Fedwire and ACH, helping you choose the most
                    appropriate system based on your financial needs.
                  </h>
                  <br></br>
                  <h className="text-3xl font-bold hover:underline-offset-4">
                    What is Fedwire?
                  </h>
                </h>

                <p className="text-lg mt-4">
                  Fedwire, formally known as the Federal Reserve Wire Network,
                  is a U.S. payment system that specializes in processing
                  high-value, urgent transactions. It offers real-time fund
                  transfers with a high level of security, making it a popular
                  choice among financial institutions, large corporations and
                  government agencies.
                </p>
                <p className="text-lg mt-4">
                  The U.S. Federal Reserve operates Fedwire, allowing
                  participants to settle large transactions on the same day they
                  are initiated. These transactions typically involve moving
                  large sums of money between financial institutions, corporate
                  clients or for government purposes. It can also be used to buy
                  and sell federal funds or handle federal tax payments. Though
                  mainly used for U.S. dollar transactions, Fedwire can also
                  handle certain international transfers via U.S. branches of
                  foreign banks.
                </p>
              </div>

              <div ref={(el) => (sectionRefs.current[1] = el)} className="mb-8">
                <h2 style={{ fontWeight: "bold", fontSize: "30px" }}>
                  What is ACH?
                </h2>
                <p style={{ fontSize: "16px", lineHeight: "1.6" }}>
                  The Automated Clearing House (ACH) network is a system used to
                  process smaller, routine payments electronically. ACH payments
                  are commonly used for purposes such as payroll, bill payments,
                  and tax refunds. Unlike Fedwire, which settles transactions in
                  real time, ACH processes payments in batches, typically taking
                  3 to 5 business days to settle.
                </p>
                <p style={{ fontSize: "16px", lineHeight: "1.6" }}>
                  The ACH system connects financial institutions through two
                  primary operators: the Electronic Payments Network (EPN) and
                  FedACH, operated by the Federal Reserve. ACH transactions can
                  be made between a variety of financial institutions, including
                  commercial banks, credit unions and savings banks, making it a
                  versatile and widely used system for everyday payments.
                </p>
              </div>

              <div ref={(el) => (sectionRefs.current[2] = el)} className="mb-8">
                <h2 style={{ fontWeight: "bold", fontSize: "30px" }}>
                  Key Differences Between Fedwire and ACH
                </h2>
                <p style={{ fontSize: "16px", lineHeight: "1.6" }}>
                  Here’s a detailed comparison to help you decide which payment
                  method works best for your needs:
                </p>

                {/* Extended Table representation of the chart */}
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr style={{ backgroundColor: "#f0f0f0" }}>
                      <th
                        style={{
                          padding: "8px",
                          border: "1px solid #ddd",
                          textAlign: "left",
                        }}
                      >
                        Feature
                      </th>
                      <th
                        style={{
                          padding: "8px",
                          border: "1px solid #ddd",
                          textAlign: "left",
                        }}
                      >
                        Fedwire
                      </th>
                      <th
                        style={{
                          padding: "8px",
                          border: "1px solid #ddd",
                          textAlign: "left",
                        }}
                      >
                        ACH
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={{ padding: "8px", border: "1px solid #ddd" }}>
                        Transaction Limit
                      </td>
                      <td style={{ padding: "8px", border: "1px solid #ddd" }}>
                        No upper limit (up to $9,999,999,999.99 per transaction)
                      </td>
                      <td style={{ padding: "8px", border: "1px solid #ddd" }}>
                        Limited to smaller amounts, typically between $3,500 and
                        $25,000 per day
                      </td>
                    </tr>
                    <tr>
                      <td style={{ padding: "8px", border: "1px solid #ddd" }}>
                        Payment Type
                      </td>
                      <td style={{ padding: "8px", border: "1px solid #ddd" }}>
                        Supports domestic and some international transactions
                      </td>
                      <td style={{ padding: "8px", border: "1px solid #ddd" }}>
                        Primarily for domestic payments in the U.S.
                      </td>
                    </tr>
                    <tr>
                      <td style={{ padding: "8px", border: "1px solid #ddd" }}>
                        Transaction Speed
                      </td>
                      <td style={{ padding: "8px", border: "1px solid #ddd" }}>
                        Real-time or within hours
                      </td>
                      <td style={{ padding: "8px", border: "1px solid #ddd" }}>
                        Takes 3 to 5 business days to settle
                      </td>
                    </tr>
                    <tr>
                      <td style={{ padding: "8px", border: "1px solid #ddd" }}>
                        Transaction Cost
                      </td>
                      <td style={{ padding: "8px", border: "1px solid #ddd" }}>
                        Higher fees, ranging from $35 to $50 per transaction
                      </td>
                      <td style={{ padding: "8px", border: "1px solid #ddd" }}>
                        Lower costs compared to Fedwire
                      </td>
                    </tr>
                    <tr>
                      <td style={{ padding: "8px", border: "1px solid #ddd" }}>
                        Security
                      </td>
                      <td style={{ padding: "8px", border: "1px solid #ddd" }}>
                        Extremely secure, with minimal fraud risk
                      </td>
                      <td style={{ padding: "8px", border: "1px solid #ddd" }}>
                        Secure but with a slightly higher risk of fraud
                      </td>
                    </tr>
                    <tr>
                      <td style={{ padding: "8px", border: "1px solid #ddd" }}>
                        Process
                      </td>
                      <td style={{ padding: "8px", border: "1px solid #ddd" }}>
                        Direct transactions between financial institutions
                      </td>
                      <td style={{ padding: "8px", border: "1px solid #ddd" }}>
                        Uses a clearinghouse for processing transactions
                      </td>
                    </tr>
                    <tr>
                      <td style={{ padding: "8px", border: "1px solid #ddd" }}>
                        Operating Hours
                      </td>
                      <td style={{ padding: "8px", border: "1px solid #ddd" }}>
                        Available weekdays from 9 p.m. to 7 p.m. the next day
                      </td>
                      <td style={{ padding: "8px", border: "1px solid #ddd" }}>
                        Operates 23¼ hours daily, with settlements four times a
                        day
                      </td>
                    </tr>
                    <tr>
                      <td style={{ padding: "8px", border: "1px solid #ddd" }}>
                        Confirmation
                      </td>
                      <td style={{ padding: "8px", border: "1px solid #ddd" }}>
                        Immediate transaction confirmation
                      </td>
                      <td style={{ padding: "8px", border: "1px solid #ddd" }}>
                        Delayed confirmation, not in real-time
                      </td>
                    </tr>
                    <tr>
                      <td style={{ padding: "8px", border: "1px solid #ddd" }}>
                        Typical Use Cases
                      </td>
                      <td style={{ padding: "8px", border: "1px solid #ddd" }}>
                        High-value, time-sensitive transfers
                      </td>
                      <td style={{ padding: "8px", border: "1px solid #ddd" }}>
                        Recurring payments, payroll, bills, etc.
                      </td>
                    </tr>
                    <tr>
                      <td style={{ padding: "8px", border: "1px solid #ddd" }}>
                        Currency Support
                      </td>
                      <td style={{ padding: "8px", border: "1px solid #ddd" }}>
                        Primarily USD, with limited support for other currencies
                      </td>
                      <td style={{ padding: "8px", border: "1px solid #ddd" }}>
                        Supports multi-currency transactions in some cases
                      </td>
                    </tr>
                    <tr>
                      <td style={{ padding: "8px", border: "1px solid #ddd" }}>
                        Institutional Access
                      </td>
                      <td style={{ padding: "8px", border: "1px solid #ddd" }}>
                        Primarily used by larger financial institutions for
                        significant payments
                      </td>
                      <td style={{ padding: "8px", border: "1px solid #ddd" }}>
                        Available to a wide range of institutions, large and
                        small
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div ref={(el) => (sectionRefs.current[3] = el)} className="mb-8">
                <h2 style={{ fontWeight: "bold", fontSize: "30px" }}>
                  How to Choose the Right Payment Method?
                </h2>
                <p style={{ fontSize: "16px", lineHeight: "1.6" }}>
                  Your choice between Fedwire and ACH depends on the specifics
                  of your transaction. Here are some factors to consider:
                </p>

                <ul style={{ fontSize: "16px", lineHeight: "1.6" }}>
                  <li>
                    <strong>Fedwire:</strong> This system is ideal for large,
                    urgent transactions that need to be settled quickly and
                    securely. It’s often the preferred choice for businesses or
                    institutions moving significant sums of money.
                  </li>
                  <li>
                    <strong>ACH:</strong> Best suited for routine, smaller
                    payments that don’t require instant transfer, such as
                    payroll, bill payments or recurring transactions. ACH is
                    cost-effective and widely accepted for domestic payments.
                  </li>
                </ul>
              </div>

              <div ref={(el) => (sectionRefs.current[4] = el)} className="mb-8">
                <h className="text-[30px] font-bold "> Conclusion</h>
                <br />
                <div>
                  <span className="text-">
                    Both Fedwire and ACH are critical components of the U.S.
                    financial landscape, each offering distinct benefits
                    depending on the situation. Fedwire excels in real-time
                    settlement of large transactions, while ACH provides a
                    flexible, low-cost solution for day-to-day payments. When
                    choosing between the two, it’s essential to evaluate your
                    transaction needs, including speed, cost and security. If in
                    doubt, consult a financial expert for personalized advice.
                  </span>
                  <br />
                  <br />
                </div>
              </div>
            </>
          </div>
        </div>
      </div>

      <div>
        <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-gray-50 to-gray-100 mt-20 mb-20">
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
        </div>
      </div>

      <div className="mt-32">
        <Footer />
      </div>
    </>
  );
}
