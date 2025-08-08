import React, { useRef, useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Transition } from "@headlessui/react";

export default function Blog10() {
  const WhyLookForAlternativesRef = useRef(null);
  const RBKServicesRef = useRef(null);
  const ConclusionRef = useRef(null);
  const FAQRef = useRef(null);

  const [highlightedSection, setHighlightedSection] = useState(null);

  const scrollToSection = (ref, section) => {
    const headerHeight = document.querySelector("header")?.offsetHeight || 0;
    const offsetTop = ref.current.offsetTop - headerHeight;

    window.scrollTo({
      top: offsetTop,
      behavior: "smooth",
    });

    setHighlightedSection(section);
  };

  useEffect(() => {
    if (highlightedSection) {
      const timer = setTimeout(() => {
        setHighlightedSection(null);
      }, 2000); // Remove highlight after 2 seconds

      return () => clearTimeout(timer);
    }
  }, [highlightedSection]);

  const getHighlightStyle = (section) => {
    return highlightedSection === section ? { backgroundColor: "yellow" } : {};
  };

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
      <div className=" font-sans font-bold text-[20px] flex justify-center items-center">
        <h1>News and Blog</h1>
      </div>

      <div className="flex flex-col items-center">
        <h2 className="xl:pt-4 font-sans font-bold xl:text-[35px] text-center text-[22px] xl:ml-32 xl:mr-32 ml-5 mr-5">
          RBK PAY: A Cheaper Alternative to PayPal for Fiverr Sellers
        </h2>
        <img
          src="/money.jpg"
          className=" h-42 w-42 xl:pt-0 xl:w-96 lg:pt-0 lg:w-96 md:pt-0 md:w-96"
        />
      </div>

      <div className="ml-5 pt-10 flex xl:justify-start justify-center xl:ml-32">
        <ul className="space-y-2 list-decimal list-inside">
          <li
            className="cursor-pointer text-blue-500 hover:translate-x-2 transform transition-transform duration-300"
            onClick={() =>
              scrollToSection(
                WhyLookForAlternativesRef,
                "WhyLookForAlternatives"
              )
            }
          >
            Why Look for PayPal Alternatives?
          </li>
          <li
            className="cursor-pointer text-blue-500 hover:translate-x-2 transform transition-transform duration-300"
            onClick={() => scrollToSection(RBKServicesRef, "RBKServices")}
          >
            RBK PAY's Benefits for Fiverr Sellers
          </li>
          <li
            className="cursor-pointer text-blue-500 hover:translate-x-2 transform transition-transform duration-300"
            onClick={() => scrollToSection(ConclusionRef, "Conclusion")}
          >
            Conclusion
          </li>
        </ul>
      </div>

      <div className="xl:ml-20 xl:mr-20 ml-5 mr-5 pt-10 flex flex-col space-y-4">
        <div ref={WhyLookForAlternativesRef}>
          <h1 className="font-bold text-[20px]">
            <span style={getHighlightStyle("WhyLookForAlternatives")}>
              Why Look for PayPal Alternatives?
            </span>
          </h1>
          <p className="pt-3">
            PayPal is widely used for online payments, but it has significant
            drawbacks for businesses engaged in international transactions:
          </p>
          <ul className="space-y-3 mt-5">
            <li>
              <b>High Fees:</b> PayPal charges up to 4.4% per transaction, plus
              additional currency conversion fees, making cross-border transfers
              expensive.
            </li>
            <li>
              <b>Slow Processing Times:</b> Payments through PayPal can take
              between 3-5 days, causing delays in business operations and cash
              flow.
            </li>
            <li>
              <b>Exchange Rate Markups:</b> PayPal adds a markup on currency
              conversions, making payments more expensive.
            </li>
            <li>
              <b>Limited Support:</b> PayPal offers minimal assistance with
              regulatory compliance or tailored support.
            </li>
          </ul>
          <p className="pt-3">
            Given these limitations, businesses and freelancers are seeking
            cheaper alternatives to PayPal that offer lower fees, faster
            processing and better support—such as <b>RBK PAY</b>.
          </p>
          <img src="/paypal.png" className="xl:pt-10 xl:w-1/2" />
        </div>

        <div ref={RBKServicesRef}>
          <h1 className="font-bold text-[20px]">
            <span style={getHighlightStyle("RBKServices")}>
              RBK PAY's Benefits for Fiverr Sellers
            </span>
          </h1>
          <p className="pt-3">
            If you’re a freelancer on Fiverr, you’re already dealing with
            platform fees that range from 5% to 20% on every order. Instead of
            using PayPal and paying extra fees,
            <b>RBK PAY</b> helps you save more of your earnings with these
            advantages:
          </p>
          <ul className="space-y-3 mt-5">
            <li>
              <b>Lower Fees:</b> RBK PAY charges just 1% per transaction, much
              lower than PayPal’s 4.4%.
            </li>
            <li>
              <b>No Currency Markups:</b> RBK PAY uses the Google exchange rate,
              avoiding the extra forex markup PayPal imposes.
            </li>
            <li>
              <b>Faster Payments:</b> RBK PAY ensures faster processing times,
              getting your money into your account quicker than PayPal.
            </li>
            <li>
              <b>No Chargebacks:</b> RBK PAY guarantees no blocked funds or
              chargebacks, providing more security for your income.
            </li>
            <li>
              <b>Personalized Support:</b> With dedicated relationship managers,
              RBK PAY offers more tailored assistance compared to PayPal’s
              generic service.
            </li>
          </ul>
        </div>

        <div ref={ConclusionRef}>
          <h1 className="font-bold text-[20px]">
            <span style={getHighlightStyle("Conclusion")}>
              Conclusion: RBK PAY Helps You Save
            </span>
          </h1>
          <p className="pt-3">
            By switching to <b>RBK PAY</b>, Fiverr sellers can lower their
            transaction costs, avoid unnecessary currency conversion fees and
            enjoy faster access to funds. This means you can keep more of your
            revenue and grow your freelance business without worrying about
            excessive PayPal fees.
          </p>
          <p className="pt-3 mb-10">
            <b>Ready to make the switch?</b> Contact RBK PAY today to start
            saving on your international payments!
          </p>
        </div>

        <div ref={FAQRef}>
          <h1 className="font-bold text-[20px]">
            {/* <span style={getHighlightStyle("FAQ")}>
              Frequently Asked Questions (FAQs)
            </span> */}
          </h1>
          {/* <FAQComponent /> */}
        </div>
      </div>

      <Footer />
    </>
  );
}
