import React, { useState, useEffect, useRef } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Transition } from "@headlessui/react";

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
          How to Start an Import-Export Business: A Simple Guide
        </h2>
        <img
          src="/business.jpg"
          className="xl:pt-0 xl:w-1/2 lg:pt-0 lg:w-1/2 md:pt-0 md:w-1/2 h-48 mt-5 "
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
                1. Why Start an Import-Export Business?
              </li>

              <li
                onClick={() => scrollToSection(1)}
                className={`cursor-pointer p-1 ${
                  activeIndex === 1
                    ? "text-blue-500"
                    : "text-black hover:text-blue-500"
                } `}
              >
                2. Steps to Start an Import-Export Business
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
                  Starting an import-export business can be a great way for
                  entrepreneurs to expand into the global market. By engaging in
                  international trade, businesses can reach a wider audience,
                  connect with suppliers and buyers worldwide and grow their
                  revenue.
                </h1>

                <h1 className="text-3xl font-bold mt-5 hover:underline-offset-4">
                  Why Start an Import-Export Business?
                </h1>
                <p className="text-lg mt-4">
                  The import-export industry has become even more attractive
                  with the rise of eCommerce. This business model allows
                  companies of all sizes to trade goods and services across
                  international borders. One of the biggest benefits of starting
                  an import-export business is gaining access to the global
                  market, which can significantly boost profitability and lead
                  to rapid growth. However, it’s important to keep in mind that
                  the market can be highly competitive and over-saturation may
                  be a challenge.
                </p>
                <p className="text-lg mt-4">
                  This step-by-step guide will walk you through the key steps
                  you need to take to start your own import-export business,
                  from selecting the right market to shipping your first order.
                </p>
              </div>

              <div ref={(el) => (sectionRefs.current[1] = el)} className="mb-8">
                <h2 style={{ fontWeight: "bold", fontSize: "30px" }}>
                  Steps to Start an Import-Export Business
                </h2>
                <p style={{ fontSize: "18px", lineHeight: "1.6" }}>
                  Here are eight essential steps you should follow when starting
                  an import-export business:
                </p>

                <ol style={{ fontSize: "16px", lineHeight: "1.6" }}>
                  <ul className="space-y-3">
                    <li className="mt-2">
                      <strong>Get a PAN Card:</strong> To register your
                      business, you’ll need a PAN (Permanent Account Number)
                      card issued by the Income Tax Department. Not only you,
                      but all major stakeholders in the business must have a
                      valid identity and address proof. The process of getting a
                      business PAN card is very similar to obtaining a personal
                      PAN card.
                    </li>
                    <li>
                      <strong>Register Your Business:</strong> Your company
                      needs to be registered as a legal business entity. Whether
                      you choose to operate as a sole proprietorship,
                      partnership or a private limited company, you’ll need to
                      register with the Ministry of Corporate Affairs and the
                      Government of India.
                    </li>
                    <li>
                      <strong>Open a Bank Account:</strong> A current account
                      with a bank is essential for conducting business
                      transactions with customers, suppliers and vendors. The
                      documents required to open a current account may vary
                      depending on the bank and the type of business entity you
                      are registering. Be sure to carefully read through the
                      requirements and terms before opening the account.
                    </li>
                    <li>
                      <strong>Apply for an IEC (Import-Export Code):</strong> To
                      start your import-export business, obtaining an
                      Import-Export Code (IEC) is mandatory. This code is issued
                      by the Directorate General of Foreign Trade (DGFT) and
                      will be needed to conduct international transactions. You
                      will need the documents from the previous steps to apply
                      for your IEC.
                    </li>
                    <li>
                      <strong>
                        Get an RCMC (Registration-Cum-Membership Certificate):
                      </strong>{" "}
                      The RCMC is required to access benefits under India’s
                      foreign trade policies. Depending on the type of business
                      entity you have, the process to obtain an RCMC can take
                      one to two weeks. Once issued, the RCMC is valid across
                      India.
                    </li>
                    <li>
                      <strong>Choose the Right Product and Market:</strong> For
                      your business to be successful, it’s important to align
                      your product with the right international market. Consider
                      factors such as global demand, market trends, export
                      regulations and any potential trade barriers. This
                      research will help you select a product and market that
                      offers the best opportunities for success.
                    </li>
                    <li>
                      <strong>Attract Buyers:</strong> Once you have identified
                      the right product and market, your next step is to attract
                      buyers. You can do this through your website, social
                      media, trade fairs, exhibitions or buyer-seller platforms.
                      It’s important to have a good go-to-market (GTM) strategy
                      to effectively reach potential customers and partners.
                    </li>
                    <li>
                      <strong>Manage Your Finances:</strong> After setting up
                      your business, make sure you have a financial plan in
                      place to support your international transactions. It’s
                      essential to choose an export financing option that fits
                      your business needs.
                    </li>
                  </ul>
                </ol>
              </div>
            </>
          </div>
        </div>
      </div>

      <div></div>

      <div className="mt-32">
        <Footer />
      </div>
    </>
  );
}
