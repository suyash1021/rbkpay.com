import React, { useRef, useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Transition } from "@headlessui/react";

export default function Blog10() {
  const WhyLookForAlternativesRef = useRef(null);
  const RBKServicesRef = useRef(null);
  const ComparePayPalRef = useRef(null);
  const WhyChooseRBKRef = useRef(null);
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

  const sections = [
    {
      title: "1. Why did PayPal stop domestic services in India?",
      content: (
        <p>
          On February 4, 2021, PayPal announced it would cease domestic payments
          in India by April 1, 2021. This decision was driven by regulatory
          challenges, prompting PayPal to focus exclusively on international
          e-commerce in the Indian market.
        </p>
      ),
    },
    {
      title: "2. Did Elon Musk create PayPal?",
      content: (
        <p>
          Yes, Elon Musk co-founded PayPal in 1999 when he was 28. His online
          banking startup, X.com, merged with Confinity, a company specializing
          in online payments, in March 2000. Musk, as CEO, played a significant
          role in shaping PayPal into a leading online payment platform.
        </p>
      ),
    },
    {
      title: "3. Is Google Pay the same as PayPal?",
      content: (
        <p>
          While both PayPal and Google Pay are digital wallets that allow you to
          send, receive and store money, they operate independently. They are
          separate services, with no direct connection between Google Pay and
          PayPal accounts.
        </p>
      ),
    },
    {
      title: "4. Is PayPal banned in India as of 2023?",
      content: (
        <p>
          PayPal has not been banned in India, but it no longer supports
          domestic transactions. The service is now available exclusively for
          businesses handling cross-border payments and individual accounts for
          domestic transactions have been discontinued.
        </p>
      ),
    },
  ];

  const FAQComponent = () => {
    const [openSectionIndex, setOpenSectionIndex] = useState(null);

    const toggleSection = (index) => {
      setOpenSectionIndex(openSectionIndex === index ? null : index);
    };

    return (
      <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-gray-50 to-gray-100 mt-20 mb-20">
        <div className="bg-gradient-to-r from-gray-100 to-gray-200 p-8 rounded-lg shadow-lg w-full max-w-4xl mx-4 sm:mx-6 md:mx-8 lg:mx-10 xl:mx-12 my-10">
          <h2 className="text-4xl font-bold text-center text-blue-500 mb-8">
            General FAQs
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
          RBK PAY: A Cheaper Alternative to PayPal for International Money
          Transfers
        </h2>
        <img
          src="/pay.jpg"
          className="h-42 w-42 xl:pt-0 xl:w-96 lg:pt-0 lg:w-96 md:pt-0 md:w-96"
        />
      </div>

      <div className="ml-5 pt-10 flex xl:justify-start lg:justify-start md:justify-start justify-center xl:ml-32">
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
            RBK PAY's Services for Indian Businesses
          </li>
          <li
            className="cursor-pointer text-blue-500 hover:translate-x-2 transform transition-transform duration-300"
            onClick={() => scrollToSection(ComparePayPalRef, "ComparePayPal")}
          >
            How Does RBK PAY Compare to PayPal?
          </li>
          <li
            className="cursor-pointer text-blue-500 hover:translate-x-2 transform transition-transform duration-300"
            onClick={() => scrollToSection(WhyChooseRBKRef, "WhyChooseRBK")}
          >
            Why Choose RBK PAY?
          </li>
          <li
            className="cursor-pointer text-blue-500 hover:translate-x-2 transform transition-transform duration-300"
            onClick={() => scrollToSection(ConclusionRef, "Conclusion")}
          >
            Conclusion: RBK PAY at Your Rescue
          </li>
          <li
            className="cursor-pointer text-blue-500 hover:translate-x-2 transform transition-transform duration-300"
            onClick={() => scrollToSection(FAQRef, "FAQ")}
          >
            Frequently Asked Questions (FAQs)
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
              <b>Unfavorable Exchange Rates:</b> PayPal sets its own exchange
              rates with a markup, which can be costly for businesses making
              frequent international payments.
            </li>
            <li>
              <b>Limited Compliance Support:</b> PayPal provides little
              assistance with regulatory compliance, requiring businesses to
              handle certifications like the Foreign Inward Remittance
              Certificate (FIRC) on their own.
            </li>
            <li>
              <b>Lack of Customization:</b> PayPal’s services are generic,
              offering little to no tailored support for business-specific
              needs.
            </li>
          </ul>
          <p className="pt-3">
            Given these limitations, businesses are seeking cheaper alternatives
            to PayPal that offer lower fees, faster processing and better
            support—such as RBK PAY.
          </p>
        </div>

        <div ref={RBKServicesRef}>
          <h1 className="font-bold text-[20px]">
            <span style={getHighlightStyle("RBKServices")}>
              RBK PAY's Services for Indian Businesses
            </span>
          </h1>
          <p className="pt-3">
            RBK PAY provides two key services designed to make international
            transactions more efficient and cost-effective for Indian
            businesses:
          </p>
          <ul className="space-y-3 mt-5">
            <li>
              <b>Inward Remittances:</b> RBK PAY offers a simple and affordable
              solution for receiving international payments. Unlike PayPal’s
              higher fees, RBK PAY charges a flat 1% fee for inward remittances.
              This low fee also includes the provision of the FIRC, delivered
              within 24 hours of the transaction—without any sign-up or
              subscription fees—ensuring smooth and fast access to your funds.
            </li>
            <li>
              <b>Compliance Handling:</b> RBK PAY simplifies regulatory
              compliance by offering comprehensive support, including assistance
              with FIRC acquisition and managing pre-funding and post-funding
              compliance. This allows businesses to focus on growth while RBK
              PAY handles the complexities of foreign investment regulations.
            </li>
          </ul>
        </div>

        <div ref={ComparePayPalRef}>
          <h1 className="font-bold text-[20px]">
            <span style={getHighlightStyle("ComparePayPal")}>
              How Does RBK PAY Compare to PayPal?
            </span>
          </h1>
          <p className="pt-3">
            RBK PAY provides a clear advantage over PayPal when it comes to
            international money transfers:
          </p>
          <ul className="space-y-3 mt-5">
            <li>
              <b>Lower Fees:</b> PayPal can charge up to 4.4% per transaction,
              plus a 3% forex markup, whereas RBK PAY offers a flat 1% fee,
              making it significantly more cost-effective.
            </li>
            <li>
              <b>No Currency Markup:</b> RBK PAY uses the Google exchange rate
              for currency conversion, with no added markup. In contrast, PayPal
              often imposes a currency conversion fee that increases transaction
              costs.
            </li>
            <li>
              <b>Faster Processing:</b> RBK PAY ensures quicker access to funds,
              while PayPal’s 3-5 day processing time can delay your business’s
              cash flow.
            </li>
            <li>
              <b>No Chargebacks:</b> RBK PAY guarantees that there will be no
              blocked funds or chargebacks, providing more security for
              businesses.
            </li>
            <li>
              <b>Personalized Support:</b> RBK PAY offers dedicated relationship
              managers to assist with global banking and compliance, providing a
              more personalized experience than PayPal’s generic service.
            </li>
          </ul>
        </div>

        <div ref={WhyChooseRBKRef}>
          <h1 className="font-bold text-[20px]">
            <span style={getHighlightStyle("WhyChooseRBK")}>
              Why Choose RBK PAY?
            </span>
          </h1>
          <p className="pt-3">
            By choosing RBK PAY as a <b>cheaper alternative to PayPal</b>,
            businesses in India can save on transaction fees, speed up payment
            processing and streamline compliance management. RBK PAY’s
            transparent pricing, faster remittances and dedicated support make
            it an ideal partner for{" "}
            <b>SMEs, LLPs, startups and private limited companies</b> looking to
            scale their operations globally.
          </p>
          <p className="pt-3">Key benefits of choosing RBK PAY include:</p>
          <ul className="space-y-3 mt-5">
            <li>
              <b>Lower transaction fees</b> (flat 1% vs. PayPal's up to 4.4%)
            </li>
            <li>
              <b>Faster processing times</b> for international transfers
            </li>
            <li>
              <b>No currency conversion markups</b>, using Google exchange rates
            </li>
            <li>
              <b>Streamlined compliance handling</b> for inward remittances and
              foreign investments
            </li>
            <li>
              <b>Dedicated relationship managers</b> for customized global
              banking support
            </li>
          </ul>
        </div>

        <div ref={ConclusionRef}>
          <h1 className="font-bold text-[20px]">
            <span style={getHighlightStyle("Conclusion")}>
              Conclusion: RBK PAY at Your Rescue
            </span>
          </h1>
          <p className="pt-3">
            RBK PAY is a cost-effective, reliable and fast solution for
            businesses handling cross-border payments. With low fees, faster
            processing times and comprehensive compliance services, RBK PAY
            helps businesses improve cash flow, reduce costs and focus on
            growth—without the hefty fees and delays associated with PayPal.
          </p>
          <p className="pt-3">
            <b>Ready to make the switch?</b> Contact <b>RBK PAY</b> today to
            discover how we can help your business save on international
            transactions and simplify cross-border payments!
          </p>
        </div>

        <div ref={FAQRef}>
          <h1 className="font-bold text-[20px]">
            <span style={getHighlightStyle("FAQ")}>
              Frequently Asked Questions (FAQs)
            </span>
          </h1>
          <FAQComponent />
        </div>
      </div>

      <Footer />
    </>
  );
}
