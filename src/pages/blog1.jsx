import React, { useRef, useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Blog10() {
  const KeyFactorsRef = useRef(null);
  const BestGatewaysRef = useRef(null);
  const ConclusionRef = useRef(null);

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
          Top 5 Payment Gateways in India
        </h2>
        <img
          src="/payment-gateway.jpg"
          className="xl:pt-0 xl:w-96 lg:pt-0 lg:w-96 md:pt-0 md:w-96  "
        />
      </div>

      <div className="ml-5 pt-10 flex xl:justify-start  md:justify-start  lg:justify-start justify-center xl:ml-32">
        <ul className="space-y-2 list-decimal list-inside">
          <li
            className="cursor-pointer text-blue-500 hover:translate-x-2 transform transition-transform duration-300"
            onClick={() => scrollToSection(KeyFactorsRef, "KeyFactors")}
          >
            Key Factors to Consider When Choosing a Payment Gateway
          </li>
          <li
            className="cursor-pointer text-blue-500 hover:translate-x-2 transform transition-transform duration-300"
            onClick={() => scrollToSection(BestGatewaysRef, "BestGateways")}
          >
            5 Best Payment Gateways in India
          </li>
          <li
            className="cursor-pointer text-blue-500 hover:translate-x-2 transform transition-transform duration-300"
            onClick={() => scrollToSection(ConclusionRef, "Conclusion")}
          >
            Conclusion
          </li>
        </ul>
      </div>
      <a className="xl:ml-20 xl:mr-20 ml-5 mr-5 pt-10 flex flex-col space-y-4">
        The Indian e-commerce market is poised to reach a staggering $163
        billion by 2026. In such a thriving digital landscape, businesses need a
        reliable and efficient payment gateway to ensure smooth and secure
        transactions. Payment gateways in India act as intermediaries between
        merchants and customers, facilitating seamless online payments. With a
        wide array of options available, selecting the right one can be
        overwhelming. Below, we highlight the top five payment gateways in
        India, tailored to suit different business requirements.
      </a>
      <div className="xl:ml-20 xl:mr-20 ml-5 mr-5 pt-10 flex flex-col space-y-4">
        <div ref={KeyFactorsRef}>
          <h1 className="font-bold text-[20px]">
            <span style={getHighlightStyle("KeyFactors")}>
              Key Factors to Consider When Choosing a Payment Gateway
            </span>
          </h1>
          <p className="pt-3 pb-5">
            When selecting a payment gateway for your business, it's essential
            to evaluate several factors:
          </p>
          <ul className="space-y-3">
            <li>
              <b>Supported Payment Methods:</b> Ensure the gateway supports a
              wide range of options like credit/debit cards, UPI, net banking,
              and digital wallets.
            </li>
            <li>
              <b>Transaction Fees:</b> Compare the costs, including setup fees,
              transaction charges and annual maintenance.
            </li>
            <li>
              <b>Security:</b> Choose gateways compliant with PCI DSS and
              equipped with fraud detection and two-factor authentication (2FA).
            </li>
            <li>
              <b>Integration:</b> The gateway should easily integrate with your
              platform via APIs, SDKs or plugins.
            </li>
            <li>
              <b>User Experience:</b> A simple, intuitive interface helps reduce
              cart abandonment.
            </li>
            <li>
              <b>Settlement Period:</b> Consider how quickly the gateway
              disburses funds.
            </li>
            <li>
              <b>Customer Support:</b> Reliable, responsive customer service is
              vital.
            </li>
            <li>
              <b>Customization:</b> Look for gateways that allow branding and
              customization.
            </li>
            <li>
              <b>Recurring Payments:</b> If you handle subscription services,
              ensure the gateway supports recurring billing.
            </li>
            <li>
              <b>Regulatory Compliance:</b> Ensure the gateway complies with
              Reserve Bank of India (RBI) regulations.
            </li>
          </ul>
        </div>

        <div ref={BestGatewaysRef}>
          <h1 className="font-bold mt-5 mb-5 text-[20px]">
            <span style={getHighlightStyle("BestGateways")}>
              5 Best Payment Gateways in India
            </span>
          </h1>
          <ul className="space-y-3">
            <li>
              <b>1. Razorpay:</b> Offers international payments, subscription
              billing and real-time analytics.
              <br />
              Transaction Fees: 2% + taxes (varies based on monthly revenue).
            </li>
            <li>
              <b>2. Paytm:</b> Supports UPI, wallets, cards and net banking,
              suitable for all businesses.
              <br />
              Transaction Fees: 1.99% for UPI, debit cards, wallets; 2.99% for
              net banking and EMI options.
            </li>
            <li>
              <b>3. CCAvenue:</b> Offers over 200 payment methods, including
              international currencies, with advanced security features.
              <br />
              Transaction Fees: Standard 2% + taxes.
            </li>
            <li>
              <b>4. Instamojo:</b> A popular choice for SMEs and freelancers,
              with features like online stores and email marketing.
              <br />
              Transaction Fees: Lite plan at 5% + Rs. 3 or an annual plan for
              Rs. 3,999.
            </li>
            <li>
              <b>5. PayPal:</b> PayPal is a globally recognized payment gateway,
              ideal for businesses seeking to accept international payments.
              While its fees are higher than local alternatives, its global
              reach and ease of use make it a preferred choice for cross-border
              transactions.
              <br />
              Features: International payments, multi-currency support, secure
              checkout.
              <br></br>
              Transaction Fees: 3.49% + 49 cents for digital payments; 1.9%-2.4%
              for QR code payments.
            </li>
          </ul>
        </div>

        <div className="mb-10" ref={ConclusionRef}>
          <h1 className="font-bold mt-5 text-[20px]">
            <span style={getHighlightStyle("Conclusion")}>Conclusion</span>
          </h1>
          <p>
            Selecting the right payment gateway is key to your online business
            success. India’s top gateways offer varied features, but you should
            consider transaction fees, payment options, integration ease and
            customer support before making your choice.
          </p>
          <p className="mb-20">
            Looking to go global? <b>RBK PAY</b> has you covered! It speeds up
            international payments, delivering funds in just 24 hours and
            simplifies compliance, making <b>cross-border transactions</b> a
            breeze. With <b>RBK PAY</b>, you also get a flat fee of 1% per
            transaction—no hidden charges, no surprises.
          </p>
        </div>
      </div>

      <Footer />
    </>
  );
}
