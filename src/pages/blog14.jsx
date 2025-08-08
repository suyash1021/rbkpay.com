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
          Essential Documents Required for Export: A Simple Guide
        </h2>
        <img
          src="/vision.jpg"
          className="xl:pt-0 xl:w-1/2 lg:pt-0 lg:w-1/2 md:pt-0 md:w-1/2  h-42 "
        />
      </div>

      <div className="flex min-h-screen mt-20 mb-20">
        <div
          ref={titleRef}
          className="hidden lg:block rounded ml-10 mr-10 bg-gray-100 w-1/4 sticky top-20 h-screen overflow-y-auto"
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
              1. Government Certificates and Documents
            </li>

            <li
              onClick={() => scrollToSection(1)}
              className={`cursor-pointer p-1 ${
                activeIndex === 1
                  ? "text-blue-500"
                  : "text-black hover:text-blue-500"
              }`}
            >
              2. Bank Documents
            </li>

            <li
              onClick={() => scrollToSection(2)}
              className={`cursor-pointer p-1 ${
                activeIndex === 2
                  ? "text-blue-500"
                  : "text-black hover:text-blue-500"
              }`}
            >
              3. Shipment Documents
            </li>

            <li
              onClick={() => scrollToSection(3)}
              className={`cursor-pointer p-1 ${
                activeIndex === 3
                  ? "text-blue-500"
                  : "text-black hover:text-blue-500"
              }`}
            >
              4. Customs Documents
            </li>

            <li
              onClick={() => scrollToSection(4)}
              className={`cursor-pointer p-1 ${
                activeIndex === 4
                  ? "text-blue-500"
                  : "text-black hover:text-blue-500"
              }`}
            >
              5. Payment-Related Documents
            </li>

            <li
              onClick={() => scrollToSection(5)}
              className={`cursor-pointer p-1 ${
                activeIndex === 5
                  ? "text-blue-500"
                  : "text-black hover:text-blue-500"
              }`}
            >
              6. Quality Check Documents
            </li>

            <li
              onClick={() => scrollToSection(6)}
              className={`cursor-pointer p-2 ${
                activeIndex === 6
                  ? "text-blue-500"
                  : "text-black hover:text-blue-500"
              }`}
            >
              7. Other Important Documents
            </li>

            <li
              onClick={() => scrollToSection(7)}
              className={`cursor-pointer p-2 ${
                activeIndex === 7
                  ? "text-blue-500"
                  : "text-black hover:text-blue-500"
              }`}
            >
              8. Final Thoughts
            </li>
          </ul>
        </div>

        <div
          ref={contentRef}
          className="p-4 w-full lg:w-3/4 h-screen overflow-y-auto mb-10"
        >
          <>
            <div ref={(el) => (sectionRefs.current[0] = el)} className="mb-8">
              <div className="mb-8">
                <h1 className="text-[18px] mb-4">
                  Entering the global market and exporting goods to foreign
                  countries requires several crucial steps, one of the most
                  important being documentation. Proper documentation ensures a
                  smooth and lawful export process, as it serves as the official
                  record of transactions, agreements and compliance with
                  regulations. In recent years, the Indian government has
                  introduced measures to streamline the export-import process
                  under the “Ease of Doing Business” initiative, significantly
                  reducing the number of documents needed. However, some key
                  documents remain necessary to export goods successfully.
                  Here’s an in-depth guide to understanding the essential
                  documents required for exporting goods from India:
                </h1>

                <h2 className="text-3xl font-bold mt-5 hover:underline-offset-4">
                  Government Certificates and Documents
                </h2>

                <h3 className="text-2xl font-bold mt-4">
                  1. Company Registration
                </h3>
                <p className="text-lg mt-4">
                  The first step in starting an export business is registering
                  your company. This involves choosing a business name and
                  creating a logo to represent your brand in the marketplace.
                  Depending on your business structure, you can register it as a
                  Sole Proprietorship, Limited Liability Partnership (LLP),
                  Private Limited, Public Limited or a Partnership Firm.
                  Registering your business is mandatory to legally operate in
                  the export sector and will allow you to participate in global
                  trade.
                </p>

                <h3 className="text-2xl font-bold mt-4">2. IEC License</h3>
                <p className="text-lg mt-4">
                  An Import Export Code (IEC) is a mandatory requirement for
                  anyone looking to engage in international trade. This 10-digit
                  code, issued by the Directorate General of Foreign Trade
                  (DGFT), allows a business to import or export goods and
                  services. Without an IEC license, companies cannot legally
                  engage in international trade. It's a one-time registration
                  that remains valid for the lifetime of the business.
                </p>

                <h3 className="text-2xl font-bold mt-4">3. RCMC Certificate</h3>
                <p className="text-lg mt-4">
                  The Registration-Cum-Membership Certificate (RCMC) confirms
                  that your business is registered with the Export Promotion
                  Council (EPC). This certificate is essential if your business
                  plans to export restricted items, multiple products under the
                  same category or if you want to claim customs benefits. The
                  RCMC is issued by the DGFT and is crucial for businesses
                  aiming to export goods under certain trade categories.
                </p>

                <h3 className="text-2xl font-bold mt-4">
                  4. FSSAI License (Optional)
                </h3>
                <p className="text-lg mt-4">
                  If your export business deals with food or consumable
                  products, you'll need an FSSAI (Food Safety and Standards
                  Authority of India) license. This certificate is issued by the
                  Ministry of Health and Family Welfare and ensures that the
                  food products you export meet quality standards. You can apply
                  for this license through the Food Safety and Compliance System
                  (FoSCoS) online portal.
                </p>
              </div>
            </div>

            <div ref={(el) => (sectionRefs.current[1] = el)} className="mb-8">
              <h2 className="text-3xl font-bold">Bank Documents</h2>

              <h3 className="text-2xl font-bold mt-4">
                1. Bank Account Number
              </h3>
              <p className="text-lg mt-4">
                A bank account is fundamental for handling transactions related
                to your export business. You need a unique bank account number,
                typically consisting of 11-16 digits, depending on the bank.
                This account should be opened in a bank that can handle
                international transactions, either in a public or private bank,
                based on your preferences and the bank's terms.
              </p>

              <h3 className="text-2xl font-bold mt-4">2. AD Code</h3>
              <p className="text-lg mt-4">
                The Authorized Dealer (AD) code is a 14-digit number issued by
                the bank where your account is held. The AD code ensures that
                your bank account is approved for international trade and is
                required for customs clearance of your export shipments.
              </p>
            </div>

            <div ref={(el) => (sectionRefs.current[2] = el)} className="mb-8">
              <h2 className="text-3xl font-bold">Shipment Documents</h2>

              <h3 className="text-2xl font-bold mt-4">
                1. Bill of Lading (BL)
              </h3>
              <p className="text-lg mt-4">
                The Bill of Lading is one of the most crucial export documents.
                It is a legally binding contract between the shipper and the
                carrier, specifying the type, quantity and destination of the
                goods being shipped. The Bill of Lading also serves as a receipt
                once the goods are delivered to the destination. It must be
                signed by all parties involved—the shipper, the carrier and the
                receiver.
              </p>

              <h3 className="text-2xl font-bold mt-4">2. Proforma Invoice</h3>
              <p className="text-lg mt-4">
                A Proforma Invoice is an initial document issued before the
                actual sale, serving as a preliminary bill to provide the buyer
                with detailed information about the transaction. This includes a
                description of the goods, the price, payment terms and delivery
                details. It’s particularly useful in international transactions
                where the final details are still being negotiated between the
                buyer and seller.
              </p>

              <h3 className="text-2xl font-bold mt-4">
                3. Export/Purchase Order
              </h3>
              <p className="text-lg mt-4">
                After the buyer agrees to proceed with the transaction based on
                the Proforma Invoice, they issue an Export or Purchase Order.
                This document confirms the order, providing details such as the
                agreed cost, shipping method and payment terms. It formalizes
                the agreement and authorizes the export of goods.
              </p>

              <h3 className="text-2xl font-bold mt-4">4. Commercial Invoice</h3>
              <p className="text-lg mt-4">
                Once the order is confirmed, the exporter prepares a Commercial
                Invoice, which includes a comprehensive breakdown of the
                transaction. This document is similar to the Proforma Invoice
                but is more detailed and includes information like product
                specifications, model numbers, purchase order numbers and
                banking details for payment. It is essential for customs and is
                usually accompanied by other shipment documents.
              </p>

              <h3 className="text-2xl font-bold mt-4">5. Packing List</h3>
              <p className="text-lg mt-4">
                The Packing List is a detailed document that lists the items in
                the shipment, along with their weight (both gross and net) and
                measurements. It is used to create the Bill of Lading, to settle
                payments under letters of credit and to help customs officials
                identify and inspect the cargo. It also serves as a valuable
                tool in case of loss or damage to the shipment.
              </p>

              <h3 className="text-2xl font-bold mt-4">
                6. Fumigation & Phytosanitary Certificates
              </h3>
              <p className="text-lg mt-4">
                For agricultural products, Fumigation and Phytosanitary
                certificates are required. A Fumigation Certificate proves that
                the goods have been treated for pests, while the Phytosanitary
                Certificate verifies that they are free of diseases and pests.
                These certificates are mandatory for exporting to many countries
                and ensure compliance with international quality standards.
              </p>

              <h3 className="text-2xl font-bold mt-4">
                7. Export Credit Insurance (ECI)
              </h3>
              <p className="text-lg mt-4">
                Export Credit Insurance (ECI) protects exporters against the
                risk of non-payment by foreign buyers. It covers both commercial
                risks, such as buyer insolvency and political risks, like war or
                civil unrest, that could affect the transaction. ECI helps
                businesses manage export risks and ensures that they receive
                payment for their goods.
              </p>
            </div>

            <div ref={(el) => (sectionRefs.current[3] = el)} className="mb-8">
              <h2 className="text-3xl font-bold">Customs Documents</h2>

              <h3 className="text-2xl font-bold mt-4">1. Shipping Bill</h3>
              <p className="text-lg mt-4">
                The Shipping Bill is the most important document for clearing
                exports from India. It is issued by the Indian Customs
                Electronic Gateway (ICEGATE) and provides details about the
                goods being exported, such as the type, quantity and
                destination.
              </p>

              <h3 className="text-2xl font-bold mt-4">
                2. Certificate of Origin
              </h3>
              <p className="text-lg mt-4">
                The Certificate of Origin indicates where the goods were
                manufactured and certifies that they comply with the trade
                regulations of the importing country. This document is often
                required by the customs authority in the importing country and
                must be attached to the Commercial Invoice.
              </p>

              <h3 className="text-2xl font-bold mt-4">
                3. Bank Realisation Certificate (BRC)
              </h3>
              <p className="text-lg mt-4">
                The Bank Realisation Certificate (BRC) proves that the exporter
                has received payment for the goods exported. It contains
                information like the exporter’s name, bank details, invoice
                number and the amount of money received in Indian Rupees.
              </p>
            </div>

            <div ref={(el) => (sectionRefs.current[4] = el)} className="mb-8">
              <h2 className="text-3xl font-bold">Payment-Related Documents</h2>

              <h3 className="text-2xl font-bold mt-4">1. Letter of Credit</h3>
              <p className="text-lg mt-4">
                A Letter of Credit is issued by the buyer’s bank and guarantees
                payment to the exporter. It provides security for both parties,
                ensuring that the exporter will be paid once the goods have been
                shipped and the conditions of the sale are met.
              </p>

              <h3 className="text-2xl font-bold mt-4">2. Bank Draft</h3>
              <p className="text-lg mt-4">
                The Bank Draft is sent by the exporter’s bank to the buyer’s
                bank, authorizing the release of payment for the goods. Once the
                buyer’s bank approves the transaction, the funds are transferred
                to the seller’s account.
              </p>
            </div>

            <div ref={(el) => (sectionRefs.current[5] = el)} className="mb-8">
              <h2 className="text-3xl font-bold">Quality Check Documents</h2>

              <h3 className="text-2xl font-bold mt-4">
                Pre-Shipment Inspection
              </h3>
              <p className="text-lg mt-4">
                Before the shipment is dispatched, an importer may request a
                pre-shipment inspection to ensure that the goods meet the
                agreed-upon quality and quantity standards. This ensures that
                the products comply with trade regulations and the buyer’s
                expectations.
              </p>
            </div>

            <div ref={(el) => (sectionRefs.current[6] = el)} className="mb-8">
              <h2 className="text-3xl font-bold">Other Important Documents</h2>

              <p className="text-lg mt-4">
                In addition to the above, other documents that may be required
                for export include:
              </p>

              <ul className="list-disc ml-5 mt-4">
                <li className="text-lg">
                  <strong>Marine Insurance Policy</strong> - Protects your goods
                  against damage or loss during transit.
                </li>

                <li className="text-lg mt-2">
                  <strong>Mate’s Receipt</strong> - A document signed by the
                  ship’s captain acknowledging the receipt of goods on board.
                </li>

                <li className="text-lg mt-2">
                  <strong>FEMA Declaration</strong> - Ensures compliance with
                  the Foreign Exchange Management Act (FEMA) in India.
                </li>

                <li className="text-lg mt-2">
                  <strong>Let Export Order</strong> - Issued by customs,
                  allowing the goods to be shipped.
                </li>

                <li className="text-lg mt-2">
                  <strong>Export General Manifest</strong> - Filed with customs
                  to provide details about the export shipment.
                </li>

                <li className="text-lg mt-2">
                  <strong>Drug Controller License</strong> - Required for
                  exporting pharmaceutical products.
                </li>
              </ul>
            </div>

            <div ref={(el) => (sectionRefs.current[7] = el)} className="mb-8">
              <h2 className="text-3xl font-bold">Final Thoughts</h2>

              <p className="text-lg mt-4">
                Exporting goods involves a detailed and structured process and
                proper documentation is critical to ensure smooth operations.
                From registering your business to obtaining bank and shipment
                documents, each step is vital in complying with international
                trade laws. Make sure all your documents are accurate and
                complete to avoid delays or legal issues in the export process.
              </p>

              <p className="text-lg mt-4">
                Understanding and organizing these documents properly will allow
                you to efficiently navigate the complexities of international
                trade and expand your business into global markets.
              </p>
            </div>
          </>
        </div>
      </div>

      <div></div>

      <div className="mt-32">
        <Footer />
      </div>
    </>
  );
}
