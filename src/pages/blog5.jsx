import React, { useRef, useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Blog10() {
  const PurposeCodesRef = useRef(null);
  const WhatIsPurposeCodeRef = useRef(null);
  const WhyPurposeCodesMatterRef = useRef(null);
  const CountriesMandatingRef = useRef(null);
  const RBKPaySimplifiesRef = useRef(null);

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
      title: "Understanding Purpose Codes for International Payments",
      content: (
        <p>
          Purpose codes are essential for classifying international transactions
          and are used to specify the nature of the transaction. These codes
          help regulatory bodies track the flow of money across borders,
          ensuring compliance with financial regulations.
        </p>
      ),
    },
    {
      title: "What is a Purpose Code?",
      content: (
        <p>
          A purpose code is a unique identifier assigned to each cross-border
          transaction. It indicates the reason for the transfer and ensures that
          transactions are properly categorized for tax and regulatory purposes.
        </p>
      ),
    },
    {
      title: "Why Purpose Codes Matter",
      content: (
        <p>
          Purpose codes matter because they provide transparency and help
          governments and financial institutions monitor international
          transactions. They help ensure that funds are used for legal purposes
          and assist in preventing money laundering.
        </p>
      ),
    },
    {
      title: "Countries Mandating Purpose Codes",
      content: (
        <p>
          Several countries mandate the use of purpose codes for international
          transactions. India, for example, requires purpose codes for all
          cross-border transactions, helping to ensure compliance with its
          foreign exchange management regulations.
        </p>
      ),
    },
    {
      title: "How RBK Pay Simplifies Cross-Border Payments",
      content: (
        <p>
          RBK Pay simplifies cross-border payments by automating the process of
          selecting and applying purpose codes. This ensures compliance with
          regulations while offering a seamless transaction experience for
          businesses and individuals alike.
        </p>
      ),
    },
  ];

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
          What is a Purpose Code? Why is Purpose Code Required?
        </h2>
        <img
          src="/finance.jpg"
          className="xl:pt-0 xl:w-96 lg:pt-0 lg:w-96 md:pt-0 md:w-96"
        />
      </div>

      <div className="ml-5 pt-10 flex xl:justify-start lg:justify-start md:justify-start justify-center xl:ml-32">
        <ul className="space-y-2 list-decimal list-inside">
          <li
            className="cursor-pointer text-blue-500 hover:translate-x-2 transform transition-transform duration-300"
            onClick={() => scrollToSection(PurposeCodesRef, "PurposeCodes")}
          >
            Understanding Purpose Codes for International Payments
          </li>
          <li
            className="cursor-pointer text-blue-500 hover:translate-x-2 transform transition-transform duration-300"
            onClick={() =>
              scrollToSection(WhatIsPurposeCodeRef, "WhatIsPurposeCode")
            }
          >
            What is a Purpose Code?
          </li>
          <li
            className="cursor-pointer text-blue-500 hover:translate-x-2 transform transition-transform duration-300"
            onClick={() =>
              scrollToSection(WhyPurposeCodesMatterRef, "WhyPurposeCodesMatter")
            }
          >
            Why Purpose Codes Matter
          </li>
          <li
            className="cursor-pointer text-blue-500 hover:translate-x-2 transform transition-transform duration-300"
            onClick={() =>
              scrollToSection(CountriesMandatingRef, "CountriesMandating")
            }
          >
            Countries Mandating Purpose Codes
          </li>
          <li
            className="cursor-pointer text-blue-500 hover:translate-x-2 transform transition-transform duration-300"
            onClick={() =>
              scrollToSection(RBKPaySimplifiesRef, "RBKPaySimplifies")
            }
          >
            How RBK Pay Simplifies Cross-Border Payments
          </li>
        </ul>
      </div>

      <div className="xl:ml-20 xl:mr-20 ml-5 mr-5 pt-10 flex flex-col space-y-4">
        <div ref={PurposeCodesRef}>
          <h1 className="font-bold text-[20px]">
            <span style={getHighlightStyle("PurposeCodes")}>
              Understanding Purpose Codes for International Payments
            </span>
          </h1>
          <p className="pt-3">
            Small and Mid-sized Enterprises (SMEs) represent about 95-98% of
            industrial enterprises worldwide. Despite their significant
            presence, many SMEs face challenges in accessing vital financial
            services, especially when it comes to international trade. Engaging
            in global trade often requires seamless and secure international
            payments, which can be complex without the right support. An
            international business payment refers to any financial transaction
            made by a company to an individual or organization located outside
            its home country. To simplify international transactions and ensure
            regulatory compliance, purpose codes are used. Understanding how
            purpose codes work is essential for businesses handling foreign
            currency payments.
          </p>
        </div>

        <div ref={WhatIsPurposeCodeRef}>
          <h1 className="font-bold text-[20px]">
            <span style={getHighlightStyle("WhatIsPurposeCode")}>
              What is a Purpose Code?
            </span>
          </h1>
          <p className="pt-3">
            A <strong>purpose code</strong> is a specific identifier issued by a
            country's central bank, required for all cross-border transactions
            involving foreign currency. These codes categorize the transaction
            based on its purpose—whether it's for business, education, travel,
            or other services. Purpose codes are crucial in ensuring regulatory
            compliance for both the sender and receiver, helping financial
            institutions and regulators track the nature of the transaction.
          </p>
          <p className="pt-3">
            In India, the Reserve Bank of India (RBI) governs remittances and
            purpose codes are mandatory for any foreign currency transaction.
            The RBI has divided purpose codes into two broad categories:
          </p>
          <ul className="pt-3 list-disc pl-5">
            <li>
              <strong>Inward remittances</strong>: Payments received from
              outside India in foreign currency.
            </li>
            <li>
              <strong>Outward remittances</strong>: Payments sent from India in
              foreign currency.
            </li>
          </ul>
          <p className="pt-3">
            For example, if you are making a foreign transaction for travel
            expenses, you would use the code <strong>P0301</strong>. Similarly,
            if you're using a payment service like PayPal to receive payments in
            foreign currency, selecting the correct purpose code is necessary
            before you can transfer those funds into your local Indian bank
            account. Once you set a purpose code, it can serve as the default
            for future transactions, simplifying the process for repeated
            payments.
          </p>
          <p className="pt-3">
            In addition to the purpose code, some transactions require a{" "}
            <strong>Foreign Inward Remittance Certificate (FIRC)</strong>, which
            serves as proof of receipt of foreign funds in India. This document
            is often requested by regulatory bodies or banks to ensure the
            legality and compliance of the transaction.
          </p>
        </div>

        <div ref={WhyPurposeCodesMatterRef}>
          <h1 className="font-bold text-[20px]">
            <span style={getHighlightStyle("WhyPurposeCodesMatter")}>
              Why Purpose Codes Matter
            </span>
          </h1>
          <p className="pt-3">
            Purpose codes play a critical role in the regulatory environment of
            international payments. By classifying remittances, they help
            central banks and other regulatory bodies monitor the flow of
            foreign currency in and out of the country. This is particularly
            important for countries like India, which is one of the largest
            receivers of inward remittances globally. Tracking these
            transactions helps the government manage foreign exchange reserves
            and maintain financial stability.
          </p>
          <p className="pt-3">
            Failing to use the correct purpose code can lead to transaction
            delays or even rejections, making it essential for businesses and
            individuals to select the right code for each payment.
          </p>
        </div>

        <div ref={CountriesMandatingRef}>
          <h1 className="font-bold text-[20px]">
            <span style={getHighlightStyle("CountriesMandating")}>
              Countries Mandating Purpose Codes
            </span>
          </h1>
          <p className="pt-3">
            Cross-border payments are a regular part of the global economy. In
            2021, global B2B cross-border payments reached a staggering $143.5
            trillion. With this increasing volume of international transactions,
            countries have implemented measures to regulate and monitor foreign
            currency flows.
          </p>
          <p className="pt-3">
            India is not the only country requiring purpose codes for
            international transactions. Countries such as Bahrain, China,
            Malaysia and the United Arab Emirates have also mandated the use of
            purpose codes for cross-border payments. This requirement allows
            these nations to manage foreign exchange effectively and prevent
            illegal transactions such as money laundering or tax evasion.
          </p>
        </div>

        <div ref={RBKPaySimplifiesRef}>
          <h1 className="font-bold text-[20px]">
            <span style={getHighlightStyle("RBKPaySimplifies")}>
              How RBK Pay Simplifies Cross-Border Payments
            </span>
          </h1>
          <p className="pt-3">
            As businesses grow and engage in international trade, managing
            cross-border payments can become increasingly complex due to fees,
            delays and compliance requirements. This is where RBK Pay offers a
            game-changing solution. RBK Pay is a neobank designed to simplify
            international transactions, providing fast, secure and affordable
            cross-border payment services for businesses of all sizes, including
            freelancers, SMEs and large corporations.
          </p>
          <p className="pt-3">Here’s how RBK Pay helps:</p>
          <ul className="list-disc pl-5 pt-3">
            <li>
              <strong>Fast Transactions:</strong> With RBK Pay, you can transfer
              funds from abroad in just 24 hours, significantly faster than the
              traditional banking process, which can take anywhere from 1 to 5
              business days. This accelerated remittance process allows
              businesses to maintain a smooth cash flow, ensuring timely
              payments to vendors, suppliers and partners.
            </li>
            <li>
              <strong>Transparent Fees:</strong> One of the most appealing
              features of RBK Pay is its straightforward fee structure. RBK Pay
              charges a flat 1% fee per transaction, with no hidden charges,
              markup fees or annual subscription costs. This transparency
              allows businesses to manage their international payment costs
              effectively.
            </li>
            <li>
              <strong>No Minimum Transaction Limit:</strong> Whether you're a
              small startup or an established SME, RBK Pay has no minimum
              transaction requirement. This flexibility makes it easier for
              smaller businesses and freelancers to handle international
              payments without being burdened by large minimums or additional
              fees.
            </li>
            <li>
              <strong>No Hidden Charges:</strong> Unlike traditional banks that
              often charge high foreign exchange conversion fees or other hidden
              costs, RBK Pay offers a flat rate without any surprise fees,
              ensuring you know exactly what you'll pay upfront.
            </li>
          </ul>
          <p className="pt-3 mb-10">
            By offering a comprehensive, efficient and affordable solution, RBK
            Pay is bridging the gap in the market for businesses, especially
            SMEs, that need to manage international payments without the hassle
            and high costs of traditional banking.
          </p>
        </div>
      </div>

      <Footer />
    </>
  );
}
