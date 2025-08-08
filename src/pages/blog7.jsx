import React, { useRef, useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Transition } from "@headlessui/react";

export default function Blog10() {
  const IntroductionRef = useRef(null);
  const MarkupFeeRef = useRef(null);
  const BanksChargeRef = useRef(null);
  const MinimizeMarkupFeesRef = useRef(null);
  const CareAboutMarkupFeesRef = useRef(null);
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
      title: "1. Are markup fees universal?",
      content: (
        <div>
          <p>
            No, markup fees are not universal. They vary between banks,
            financial institutions and payment services. Always review the fee
            structure of your chosen provider before making an international
            transaction.
          </p>
        </div>
      ),
    },
    {
      title: "2. Can I avoid markup fees altogether?",
      content: (
        <div>
          <p>
            While it’s difficult to completely avoid markup fees, there are
            strategies to minimize them, such as using
            no-foreign-transaction-fee cards, opting for local currencies or
            using alternative payment services.
          </p>
        </div>
      ),
    },
    {
      title:
        "3. Should I always choose the local currency for international transactions? ",
      content: (
        <div>
          <p>
            In most cases, yes. Paying in the local currency helps you avoid
            dynamic currency conversion, which usually comes with higher markup
            fees. However, always double-check the fees for each specific
            transaction.
          </p>
        </div>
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
          Understanding Markup Fees in International Transactions
        </h2>
        <img src="/banking.jpg" className="xl:pt-0 h-80 w-84" />
      </div>

      <div className="ml-5 pt-10 flex xl:justify-start lg:justify-start justify-center xl:ml-32">
        <ul className="space-y-2 list-decimal list-inside">
          <li
            className="cursor-pointer text-blue-500 hover:translate-x-2 transform transition-transform duration-300"
            onClick={() => scrollToSection(IntroductionRef, "Introduction")}
          >
            Avoid Hidden Markup Fees in International Transactions
          </li>
          <li
            className="cursor-pointer text-blue-500 hover:translate-x-2 transform transition-transform duration-300"
            onClick={() => scrollToSection(MarkupFeeRef, "MarkupFee")}
          >
            What Is a Markup Fee?
          </li>
          <li
            className="cursor-pointer text-blue-500 hover:translate-x-2 transform transition-transform duration-300"
            onClick={() => scrollToSection(BanksChargeRef, "BanksCharge")}
          >
            Why Do Banks Charge Markup Fees?
          </li>
          <li
            className="cursor-pointer text-blue-500 hover:translate-x-2 transform transition-transform duration-300"
            onClick={() =>
              scrollToSection(MinimizeMarkupFeesRef, "MinimizeMarkupFees")
            }
          >
            How to Minimize Markup Fees
          </li>
          <li
            className="cursor-pointer text-blue-500 hover:translate-x-2 transform transition-transform duration-300"
            onClick={() =>
              scrollToSection(CareAboutMarkupFeesRef, "CareAboutMarkupFees")
            }
          >
            Why Should You Care About Markup Fees?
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
        <div ref={IntroductionRef}>
          <h1 className="font-bold text-[20px]">
            <span style={getHighlightStyle("Introduction")}>
              Avoid Hidden Markup Fees in International Transactions
            </span>
          </h1>
          <p className="pt-3">
            In today’s interconnected world, international transactions are a
            part of everyday life. Whether you’re purchasing products from an
            overseas store, sending money to loved ones abroad or managing your
            global business, cross-border payments have become essential.
            However, hidden in the fine print of these transactions is a cost
            that often goes unnoticed—the markup fee. But don’t worry, we’re
            here to help you demystify this concept and show you how to minimize
            its impact on your finances.
          </p>
          <p className="pt-3">
            In this post, we’ll explain what a markup fee is, why banks charge
            it and share actionable tips on how you can reduce or avoid it.
            Let’s empower you to make smarter, more cost-effective international
            transactions!
          </p>
        </div>

        <div ref={MarkupFeeRef}>
          <h1 className="font-bold text-[20px]">
            <span style={getHighlightStyle("MarkupFee")}>
              What Is a Markup Fee?
            </span>
          </h1>
          <p className="pt-3">
            A markup fee, also known as a foreign exchange (FX) markup or
            currency conversion fee, is an extra charge applied when converting
            one currency into another during an international transaction.
            Whether you’re paying with a credit card in a foreign country or
            sending money overseas, your currency is converted at the prevailing
            exchange rate—but banks and financial institutions often add an
            additional percentage on top of this rate.
          </p>
          <p className="pt-3">
            These fees usually range from <strong>1% to 3%</strong> of the total
            transaction, though in some cases, they can be higher. The markup
            fee can be either a flat rate or a percentage, depending on your
            bank or the financial service provider you’re using.
          </p>
          <p className="pt-3">
            Banks justify markup fees as necessary to cover the risks and costs
            associated with currency fluctuations and to generate revenue. For
            customers, this means paying more than the actual exchange rate,
            which adds up, especially for frequent international transactions.
          </p>
        </div>

        <div ref={BanksChargeRef}>
          <h1 className="font-bold text-[20px]">
            <span style={getHighlightStyle("BanksCharge")}>
              Why Do Banks Charge Markup Fees?
            </span>
          </h1>
          <p className="pt-3">
            Markup fees are a way for banks and financial institutions to profit
            from currency conversions. International transactions come with
            certain risks, such as fluctuating exchange rates and banks use
            these fees to mitigate those risks while generating revenue.
          </p>
          <p className="pt-3">
            But it’s not all about profit—banks also charge these fees to
            compensate for the convenience they offer by handling the currency
            conversion for you. However, the exact fee structure can vary
            between institutions, so it’s important to compare options and
            choose a service with lower or no markup fees.
          </p>
        </div>

        <div ref={MinimizeMarkupFeesRef}>
          <h1 className="font-bold text-[20px]">
            <span style={getHighlightStyle("MinimizeMarkupFees")}>
              How to Minimize Markup Fees
            </span>
          </h1>
          <p className="pt-3">
            Thankfully, there are several strategies you can use to minimize or
            even avoid these fees. Here are some practical tips:
          </p>
          <ol className="list-decimal space-y-3 pl-5">
            <li>
              <strong>Compare Markup Fees Across Banks</strong>
              <br />
              Different banks and financial institutions charge varying rates
              for international transactions. Always compare fees before
              committing to a transaction. This small step can lead to big
              savings.
            </li>
            <li>
              <strong>Opt for Local Currency</strong>
              <br />
              When traveling or paying overseas, always choose to pay in the
              local currency if you’re given the option. This helps you avoid
              “dynamic currency conversion” (DCC), where the merchant or bank
              sets the exchange rate at their discretion, often with a hefty
              markup.
            </li>
            <li>
              <strong>Negotiate with Your Bank</strong>
              <br />
              If you frequently make international transactions or have a strong
              relationship with your bank, try negotiating a lower markup fee.
              Banks sometimes offer discounts to loyal customers, especially if
              you have a high transaction volume.
            </li>
            <li>
              <strong>Use Alternative Payment Methods</strong>
              <br />
              Look into alternative services like online money transfer
              platforms or peer-to-peer payment apps that often offer lower fees
              than traditional banks. Services like PayPal, TransferWise (now
              Wise) or Revolut can offer better exchange rates with smaller or
              no markup fees.
            </li>
            <li>
              <strong>Monitor Exchange Rates</strong>
              <br />
              Exchange rates fluctuate and timing can significantly impact how
              much you pay. Keep an eye on market trends and conduct your
              transaction when the exchange rate is in your favor.
            </li>
            <li>
              <strong>Plan Ahead for International Payments </strong>
              <br />
              If possible, plan your international transactions in advance.
              Rushing into a transaction often leaves you stuck with high fees
              or less-than-ideal exchange rates. Proper research can help you
              find better options.
            </li>
            <li>
              <strong>Consider No-Foreign-Transaction-Fee Cards</strong>
              <br />
              Many banks and credit card companies offer cards with zero foreign
              transaction fees. Using one of these cards for your overseas
              purchases can help you avoid markup fees entirely.
            </li>
          </ol>
        </div>

        <div ref={CareAboutMarkupFeesRef}>
          <h1 className="font-bold text-[20px]">
            <span style={getHighlightStyle("CareAboutMarkupFees")}>
              Why Should You Care About Markup Fees?
            </span>
          </h1>
          <p className="pt-3">
            Markup fees may seem small at first glance, but over time, they can
            significantly impact your finances, especially for frequent
            travelers or those conducting regular international business. By
            understanding and minimizing these fees, you can save money and keep
            more of your hard-earned cash for yourself.
          </p>
          <p className="pt-3">
            In conclusion, while markup fees are often an unavoidable part of
            international transactions, they don’t have to take a big bite out
            of your wallet. With a bit of planning and research, you can reduce
            or avoid these fees and make your international financial activities
            much more cost-efficient.
            <a href="#" className="text-blue-500">
              {" "}
              Visit our website
            </a>{" "}
            today to discover more about our services and how we can support
            your business needs.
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
