import React, { useRef, useState, useEffect } from "react";
import Footer from "@/components/Footer";

export default function Blog10() {
  const WayLookForAlternativesRef = useRef(null);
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
      <header />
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
        <a>News and Blog</a>
      </div>

      <div className="flex flex-col items-center">
        <a className="xl:pt-4 font-sans font-bold xl:text-[35px] text-center text-[22px] xl:ml-32 xl:mr-32 ml-5 mr-5">
          FIRC and Its Importance for GST Refunds
        </a>
        <img
          src="/gst.jpg"
          className="xl:pt-6 xl:w-80 lg:pt-6 lg:w-80 md:pt-6 md:w-80"
        />
      </div>

      <div className="ml-5 pt-10 flex xl:justify-start lg:justify-start md:justify-start justify-center xl:ml-32">
        <ul className="space-y-2 list-decimal list-inside">
          <li
            className="cursor-pointer text-blue-500 hover:translate-x-2 transform transition-transform duration-300"
            onClick={() =>
              scrollToSection(
                WayLookForAlternativesRef,
                "WayLookForAlternatives"
              )
            }
          >
            Importance of FIRC for GST Refunds
          </li>
          <li
            className="cursor-pointer text-blue-500 hover:translate-x-2 transform transition-transform duration-300"
            onClick={() => scrollToSection(RBKServicesRef, "RBKServices")}
          >
            Procedure for Obtaining FIRC
          </li>
          <li
            className="cursor-pointer text-blue-500 hover:translate-x-2 transform transition-transform duration-300"
            onClick={() => scrollToSection(ConclusionRef, "Conclusion")}
          >
            GST Refund Process with FIRC
          </li>
          <li
            className="cursor-pointer text-blue-500 hover:translate-x-2 transform transition-transform duration-300"
            onClick={() => scrollToSection(FAQRef, "FAQ")}
          >
            Tips for a Smooth GST Refund Process
          </li>
        </ul>
      </div>

      <div className="xl:ml-20 xl:mr-20 ml-5 mr-5 pt-10 flex flex-col space-y-4">
        <a>
          A Foreign Inward Remittance Certificate (FIRC) is issued by banks in
          India to serve as proof of inward remittances of foreign currency. It
          is a crucial document for claiming GST refunds, especially when
          exporting goods or services. FIRC contains details like the
          beneficiary’s name, inward remittance amount, currency and transaction
          date.
        </a>
      </div>

      <div className="xl:ml-20 xl:mr-20 ml-5 mr-5 pt-10 flex flex-col space-y-4">
        <div ref={WayLookForAlternativesRef}>
          <a className="font-bold text-[20px]">
            <span style={getHighlightStyle("WayLookForAlternatives")}>
              Importance of FIRC for GST Refunds
            </span>
          </a>

          <a className="pt-3">
            <strong>Proof of Inward Remittance:</strong> FIRC acts as an
            official document proving that foreign currency has been received
            for exported goods or services. This is necessary when claiming GST
            refunds, as it validates that the payment for exports came from an
            overseas buyer.
          </a>
          <a className="pt-3">
            <strong>Authenticates Payments:</strong> FIRC helps verify the
            authenticity of payments from international clients. It ensures that
            the GST refund claim is legitimate, preventing fraudulent claims.
          </a>
          <a className="pt-3">
            <strong>Mandatory for GST Refunds:</strong> For any export of goods
            or services, the GST refund process requires FIRC. Without this
            document, refund claims may be rejected by the authorities.
          </a>
        </div>

        <div ref={RBKServicesRef}>
          <a className="font-bold text-[20px]">
            <span style={getHighlightStyle("RBKServices")}>
              Procedure for Obtaining FIRC
            </span>
          </a>
          <div className="list-decimal space-y-3 ml-5">
            <li>
              <strong>Provide Details to the Bank:</strong> Share the necessary
              transaction details with your bank, such as the remittance amount,
              the purpose of the transaction and details of the remitting party.
            </li>
            <li>
              <strong>Submit Supporting Documents:</strong> Provide supporting
              documents related to the inward remittance, such as invoices,
              contracts or purchase orders.
            </li>
            <li>
              <strong>Request FIRC:</strong> Once the foreign currency is
              credited to your account, you need to request the bank to issue a
              FIRC.
            </li>
            <li>
              <strong>Collect and Safeguard FIRC:</strong> After the bank issues
              the FIRC, collect the document, which includes key details like
              the beneficiary’s name, remittance amount, currency and
              transaction date. Keep this document safe, as it is crucial for
              GST refunds and other legal processes.
            </li>
          </div>
        </div>

        <div ref={ConclusionRef}>
          <a className="font-bold text-[20px]">
            <span style={getHighlightStyle("Conclusion")}>
              GST Refund Process with FIRC
            </span>
          </a>
          <a className="pt-3">
            To claim a GST refund using FIRC, follow these steps:
          </a>
          <div className="list-decimal ml-5">
            <li>
              <strong>Export Goods or Services:</strong> Ensure that your goods
              or services are exported outside India.
            </li>
            <li>
              <strong>Receive Payment in Foreign Currency:</strong> Payment for
              the exports should be received in foreign currency, with the
              transaction documented through FIRC.
            </li>
            <li>
              <strong>Submit the GST Refund Application:</strong> File your GST
              refund claim along with the necessary documents, such as invoices,
              shipping bills and FIRC, through the GST portal.
            </li>
            <li>
              <strong>Verification by GST Authorities:</strong> The GST
              authorities will review the FIRC and the supporting documents to
              verify the legitimacy of the refund claim.
            </li>
            <li>
              <strong>GST Refund Processed:</strong> Once verified, the GST
              refund will be processed and the refund amount will be credited to
              your linked bank account.
            </li>
          </div>
        </div>

        <div ref={FAQRef}>
          <a className="font-bold text-[20px]">
            <span style={getHighlightStyle("FAQ")}>
              Tips for a Smooth GST Refund Process
            </span>
          </a>
          <ul className="list-disc space-y-3 ml-5">
            <li>
              <strong>Ensure Accuracy of FIRC Details:</strong> Double-check
              that the details on your FIRC, such as the beneficiary name,
              amount, currency and transaction date, match the information in
              your GST refund application and supporting documents.
            </li>
            <li>
              <strong>Submit Complete Supporting Documents:</strong> Along with
              FIRC, submit all required supporting documents, such as invoices
              and contracts, with correct details like the GSTIN, invoice
              numbers and dates.
            </li>
            <li>
              <strong>Verify Eligibility for Refund:</strong> Ensure that the
              goods or services exported qualify for a GST refund and that
              payment was made in foreign currency.
            </li>
            <li>
              <strong>File Your Application on Time:</strong> Submit your GST
              refund application within the prescribed time limits to avoid
              delays.
            </li>
            <li>
              <strong>Track the Status of Your Refund:</strong> Regularly check
              the GST portal to track the status of your refund application. If
              there are any issues, address them promptly.
            </li>
            <li>
              <strong>Contact GST Authorities if Necessary:</strong> If you face
              any delays or issues, don’t hesitate to contact GST authorities
              for assistance or clarification.
            </li>
          </ul>
          <a className="pt-3">
            RBK Payments offers a hassle-free way to obtain FIRC for
            international transactions. By using RBK Payments, you can easily
            download your FIRC through the dashboard, simplifying the process of
            claiming GST refunds and managing your global financial operations.
          </a>
          <a className="pt-3 pb-20">
            Visit the RBK Payments website to learn how we can help streamline
            your international transactions and ensure smooth, efficient
            financial management for your business.
          </a>
        </div>
      </div>
      <Footer />
    </>
  );
}
