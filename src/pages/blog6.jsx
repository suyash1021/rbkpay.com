import React, { useRef, useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Blog10() {
  const WhatIsFIRRef = useRef(null);
  const CommonUsesOfFIRRef = useRef(null);
  const HowInwardRemittancesMadeRef = useRef(null);
  const PurposeOfFIRARef = useRef(null);
  const ProcessForReceivingFIRARef = useRef(null);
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
        <h2 className="xl:pt-4 font-sans font-bold xl:text-[35px] text-center text-[22px] mb-10 xl:ml-32 xl:mr-32 ml-5 mr-5">
          A Complete Guide to Foreign Inward Remittance Advice (FIRA)
        </h2>
        <img
          src="/management.jpg"
          className="xl:pt-0 xl:w-96 lg:pt-0 lg:w-96 md:pt-0 md:w-96"
        />
      </div>

      <div className="ml-5 pt-10 flex xl:justify-start  lg:justify-start  md:justify-start justify-center xl:ml-32">
        <ul className="space-y-2 list-decimal list-inside">
          <li
            className="cursor-pointer text-blue-500 hover:translate-x-2 transform transition-transform duration-300"
            onClick={() => scrollToSection(WhatIsFIRRef, "WhatIsFIR")}
          >
            What is Foreign Inward Remittance?
          </li>
          <li
            className="cursor-pointer text-blue-500 hover:translate-x-2 transform transition-transform duration-300"
            onClick={() =>
              scrollToSection(CommonUsesOfFIRRef, "CommonUsesOfFIR")
            }
          >
            Common Uses of FIR
          </li>
          <li
            className="cursor-pointer text-blue-500 hover:translate-x-2 transform transition-transform duration-300"
            onClick={() =>
              scrollToSection(
                HowInwardRemittancesMadeRef,
                "HowInwardRemittancesMade"
              )
            }
          >
            How Can Inward Remittances Be Made to India?
          </li>
          <li
            className="cursor-pointer text-blue-500 hover:translate-x-2 transform transition-transform duration-300"
            onClick={() => scrollToSection(PurposeOfFIRARef, "PurposeOfFIRA")}
          >
            Purpose of Foreign Inward Remittance Advice (FIRA)
          </li>
          <li
            className="cursor-pointer text-blue-500 hover:translate-x-2 transform transition-transform duration-300"
            onClick={() =>
              scrollToSection(
                ProcessForReceivingFIRARef,
                "ProcessForReceivingFIRA"
              )
            }
          >
            Process for Receiving Foreign Inward Remittance Advice (FIRA)
          </li>
          <li
            className="cursor-pointer text-blue-500 hover:translate-x-2 transform transition-transform duration-300"
            onClick={() => scrollToSection(ConclusionRef, "Conclusion")}
          >
            Conclusion
          </li>
        </ul>
      </div>

      <div className="xl:ml-32 xl:mr-32 text-justify  ml-5 mr-5 pt-10 flex flex-col space-y-4">
        <p>
          If your business is about to receive funds through international
          transfers to India, understanding Foreign Inward Remittance Advice
          (FIRA) is crucial. FIRA is a document that serves as a formal
          notification of the remittance, helping you track incoming foreign
          funds and ensuring you receive them on time. It plays a key role in
          maintaining financial transparency, compliance and smooth operations
          for businesses and individuals receiving money from overseas.
        </p>

        <div ref={WhatIsFIRRef}>
          <h1 className="font-bold text-[20px]">
            <span style={getHighlightStyle("WhatIsFIR")}>
              What is Foreign Inward Remittance?
            </span>
          </h1>
          <p className="pt-3">
            <strong>Foreign Inward Remittance (FIR)</strong> refers to the
            process of transferring money from a foreign entity (such as a bank
            or individual) to an individual, business or entity in India. This
            transfer can take place for various reasons, including personal
            gifts, investments, business transactions or even family support.
          </p>
          <p className="pt-3">
            Foreign remittances play a critical role in supporting the Indian
            economy by adding to the country’s foreign exchange reserves.
            Whether it’s a business transaction, investment or personal funds
            being sent from abroad, these remittances contribute to the inflow
            of foreign currency, thus promoting trade and economic growth in
            India.
          </p>
        </div>

        <div ref={CommonUsesOfFIRRef}>
          <h1 className="font-bold text-[20px]">
            <span style={getHighlightStyle("CommonUsesOfFIR")}>
              Common Uses of FIR
            </span>
          </h1>
          <ul className="pt-3 list-disc pl-5">
            <li>
              <strong>Business transactions:</strong> Payments for goods or
              services.
            </li>
            <li>
              <strong>Personal transfers:</strong> Support from family members
              or friends living abroad.
            </li>
            <li>
              <strong>Investments:</strong> Transfers made for investments in
              Indian companies or real estate.
            </li>
            <li>
              <strong>Gifts and donations:</strong> Non-commercial transfers
              from abroad, such as charitable donations or personal gifts.
            </li>
          </ul>
        </div>

        <div ref={HowInwardRemittancesMadeRef}>
          <h1 className="font-bold text-[20px]">
            <span style={getHighlightStyle("HowInwardRemittancesMade")}>
              How Can Inward Remittances Be Made to India?
            </span>
          </h1>
          <p className="pt-3">
            India has two primary methods for receiving inward remittances that
            are regulated by the Reserve Bank of India (RBI):
          </p>
          <h2 className="font-bold pt-3">1. Rupee Drawing Arrangement (RDA)</h2>
          <p className="pt-3">
            The <strong>Rupee Drawing Arrangement (RDA)</strong> is a mechanism
            designed to make it easier for Non-Resident Indians (NRIs) and
            Persons of Indian Origin (PIOs) to remit money back to India. Under
            this arrangement, the foreign bank debits the remitter’s account in
            foreign currency and transfers the equivalent amount in Indian
            Rupees to the beneficiary’s account in India.
          </p>
          <ul className="pt-3 list-disc pl-5">
            <li>
              <strong>How it works:</strong> The remitting bank abroad takes the
              foreign currency and, through an RDA-enabled bank in India,
              converts it into Indian Rupees before depositing it in the
              recipient’s account.
            </li>
            <li>
              <strong>Advantages of RDA:</strong>
              <ul className="pl-5 list-disc">
                <li>
                  No need for currency conversion on the part of the recipient.
                </li>
                <li>Safe, fast and convenient for routine remittances.</li>
                <li>
                  Often used for larger amounts that require direct deposit into
                  a bank account.
                </li>
              </ul>
            </li>
          </ul>

          <h2 className="font-bold pt-3">
            2. Money Transfer Service Scheme (MTSS)
          </h2>
          <p className="pt-3">
            The <strong>Money Transfer Service Scheme (MTSS)</strong> is another
            popular option, especially for individuals needing to send small
            amounts of money to India quickly. This scheme is widely used by
            Indians working abroad to remit money to their families.
          </p>
          <ul className="pt-3 list-disc pl-5">
            <li>
              <strong>How it works:</strong> Under MTSS, funds are transferred
              from an overseas money transfer agent to an Indian counterpart
              authorized by the RBI. The money can then be received in Indian
              Rupees at designated locations across India.
            </li>
            <li>
              <strong>Key details:</strong>
              <ul className="pl-5 list-disc">
                <li>
                  The maximum transfer limit is <strong>USD 2,500</strong> per
                  transaction.
                </li>
                <li>
                  Each recipient can receive up to{" "}
                  <strong>30 transactions per year</strong>.
                </li>
                <li>
                  No restrictions on the sender’s nationality, making it
                  accessible to a wide range of people.
                </li>
              </ul>
            </li>
          </ul>
          <p className="pt-3">
            Both RDA and MTSS are effective methods for remitting money to India
            and the choice between them depends on the sender’s preference, the
            amount being sent and the purpose of the transfer.
          </p>
        </div>

        <div ref={PurposeOfFIRARef}>
          <h1 className="font-bold text-[20px]">
            <span style={getHighlightStyle("PurposeOfFIRA")}>
              Purpose of Foreign Inward Remittance Advice (FIRA)
            </span>
          </h1>
          <p className="pt-3">
            The <strong>Foreign Inward Remittance Advice (FIRA)</strong> is an
            official document issued by a bank to notify the recipient in India
            about the foreign funds deposited into their account. It serves
            multiple purposes, from ensuring regulatory compliance to helping
            beneficiaries keep track of their finances.
          </p>
          <h2 className="font-bold pt-3">Key Purposes of FIRA:</h2>
          <ol className="list-decimal pl-5 pt-3">
            <li>
              <strong>Notification of Incoming Funds:</strong> FIRA serves as a
              confirmation document, informing you that a foreign remittance has
              been credited to your account. It provides essential details such
              as the sender's information, the amount transferred and the
              currency used.
            </li>
            <li>
              <strong>Proof of Remittance:</strong> FIRA serves as formal proof
              of the remittance, which can be useful for tax filings, audits or
              compliance with RBI regulations. This document may also be
              required when reporting foreign currency inflows for regulatory
              purposes.
            </li>
            <li>
              <strong>Compliance with RBI Regulations:</strong> Every foreign
              remittance needs to adhere to RBI guidelines. FIRA helps
              businesses and individuals maintain transparency and comply with
              foreign exchange regulations, ensuring that all transactions are
              legally accounted for.
            </li>
            <li>
              <strong>Tracking of Incoming Funds:</strong> FIRA allows
              recipients to track the inflow of foreign funds to ensure the
              money is received promptly and without delays. It can help resolve
              disputes regarding payments and confirm the successful completion
              of international transactions.
            </li>
          </ol>
        </div>

        <div ref={ProcessForReceivingFIRARef}>
          <h1 className="font-bold text-[20px]">
            <span style={getHighlightStyle("ProcessForReceivingFIRA")}>
              Process for Receiving Foreign Inward Remittance Advice (FIRA)
            </span>
          </h1>
          <p className="pt-3">
            Receiving FIRA involves a multi-step process that ensures your funds
            are credited in compliance with RBI regulations:
          </p>
          <h2 className="font-bold">Step 1: Inward Remittance</h2>
          <p className="pt-3">
            The process starts when money is transferred from abroad into your
            account in India. This can be done through methods such as wire
            transfers, online banking or using a correspondent bank. Depending
            on the remittance method, the funds may arrive in Indian Rupees or
            be converted from a foreign currency.
          </p>
          <h2 className="font-bold">Step 2: Reporting to RBI</h2>
          <p className="pt-3">
            After receiving the funds, the authorized dealer bank (the bank
            handling the remittance) is required to report the transaction to
            the RBI. This must be done within two working days via the
            Electronic Reporting System (ERS).
          </p>
          <h2 className="font-bold">Step 3: Generation of FIRA</h2>
          <p className="pt-3">
            Once the remittance is reported to the RBI, the authorized dealer
            bank generates the FIRA. This document will include crucial details
            such as:
          </p>
          <ul className="pl-5 list-disc">
            <li>The name and address of the beneficiary.</li>
            <li>The amount and currency of the remittance.</li>
            <li>The details of the sender.</li>
          </ul>
          <p>
            The FIRA is then sent to the recipient's registered email address or
            delivered by post, depending on the chosen delivery method.
          </p>
          <h2 className="font-bold">Step 4: Delivery of FIRA</h2>
          <p className="pt-3">
            Finally, once the FIRA is generated, it is delivered to you as the
            beneficiary. If sent by email, the document can be downloaded and
            printed for your records. If mailed by post, you will receive a
            physical copy at your registered address.
          </p>
        </div>

        <div ref={ConclusionRef}>
          <h1 className="font-bold text-[20px]">
            <span style={getHighlightStyle("Conclusion")}>Conclusion</span>
          </h1>
          <p className="pt-3">
            Foreign Inward Remittance Advice (FIRA) is a critical document for
            anyone receiving funds from abroad. It not only confirms the receipt
            of remittances but also serves as proof for tax filings and
            regulatory compliance. By understanding the FIRA process, you can
            ensure that your foreign payments are received smoothly and in
            accordance with RBI guidelines.
          </p>
          <p className="pt-3">
            If you’re a business in India handling global transactions,{" "}
            <strong>RBK Pay</strong> can help streamline your international
            payments, ensuring fast, secure and compliant remittances with no
            hidden fees. <strong>RBK Pay</strong> offers the tools and support
            needed to navigate the complexities of global banking.
          </p>
          <p className="pt-3 mb-10">
            Visit our{" "}
            <a
              href="your-website-link"
              target="_blank"
              className="underline text-blue-600"
            >
              website
            </a>{" "}
            today to learn more about how <strong>RBK Pay</strong> can help your
            business thrive in the global market!
          </p>
        </div>
      </div>

      <Footer />
    </>
  );
}
