import React, { useRef, useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Transition } from "@headlessui/react";

const Blog10 = () => {
  // Use useRef inside the component for each section
  const KeyReasonsRef = useRef(null);
  const NoInvoiceSplittingRef = useRef(null);
  const FlatFeeStructureRef = useRef(null);
  const ExpertiseRef = useRef(null);
  const RelationshipManagersRef = useRef(null);
  const TransparencyRef = useRef(null);
  const HowToGetStartedRef = useRef(null);
  const FAQRef = useRef(null);
  const ConclusionRef = useRef(null);

  const [highlightedSection, setHighlightedSection] = useState(null);

  const scrollToSection = (ref) => {
    const headerHeight = document.querySelector("header")?.offsetHeight || 0;
    const offsetTop = ref.current.offsetTop - headerHeight;

    window.scrollTo({
      top: offsetTop,
      behavior: "smooth",
    });

    setHighlightedSection(ref);
  };

  const getHighlightStyle = (section) => {
    return highlightedSection === section ? { backgroundColor: "yellow" } : {};
  };

  const sections = [
    {
      title: "Key Reasons to choose RBK Payment",
      content: (
        <div>
          <ul>
            <li>
              Effective cash flow management is crucial for any business,
              especially startups and those scaling up. Selecting the right
              payment platform can significantly impact transaction efficiency
              and financial health. Here are five key reasons why RBK PAY is the
              go-to choice for businesses over Skydo:
            </li>
          </ul>
        </div>
      ),
      ref: KeyReasonsRef,
    },
    {
      title: "No Invoice Splitting for Large Payments",
      content: (
        <div>
          <p>
            RBK PAY eliminates the hassle of splitting large invoices. Unlike
            Skydo, which limits transactions to $10,000, RBK PAY allows
            businesses to process high-value payments in one go. This means no
            delays, fewer headaches and smoother cash flow for companies
            handling significant transactions. Why it matters: Invoice splitting
            can slow down operations and create confusion. RBK PAY’s approach
            lets businesses handle large payments more efficiently, allowing
            faster access to funds.
          </p>
        </div>
      ),
      ref: NoInvoiceSplittingRef,
    },
    {
      title: "Transparent Flat Fee Structure",
      content: (
        <div>
          <p>
            RBK PAY offers a simple, straightforward 1% flat fee (inclusive of
            GST) for all transactions. Skydo may advertise lower initial fees,
            but they fluctuate as transaction volumes increase, leading to
            unexpected costs. With RBK PAY, businesses can plan ahead, knowing
            exactly what their payment processing costs will be. Why it matters:
            A predictable fee structure helps businesses maintain tighter
            control over finances and avoids the surprise costs that come with
            Skydo’s variable pricing.
          </p>
        </div>
      ),
      ref: FlatFeeStructureRef,
    },
    {
      title: "Proven Expertise in International Transactions",
      content: (
        <div>
          <p>
            RBK PAY has been handling cross-border payments since 2023,and 20
            years of combined global trading expertise building a solid
            reputation for navigating international payment challenges like
            currency conversions and regulatory compliance. Skydo, which
            launched in 2023, lacks the same depth of experience in
            international payments. Why it matters: For businesses with global
            operations, having a platform that understands the complexities of
            international payments is essential. RBK PAY’s expertise ensures
            smooth, secure and efficient cross-border transactions.
          </p>
        </div>
      ),
      ref: ExpertiseRef,
    },
    {
      title: "Dedicated Relationship Managers for Personalized Support",
      content: (
        <div>
          <p>
            RBK PAY offers each business a dedicated relationship manager who
            provides tailored assistance and personalized support. Skydo, on the
            other hand, offers general customer service, which can slow down
            problem-solving and lead to less customized help. Why it matters:
            Personalized service makes it easier to manage your payment
            processes. A dedicated manager who understands your business’s
            unique needs can offer faster, more relevant solutions.
          </p>
        </div>
      ),
      ref: RelationshipManagersRef,
    },
    {
      title: "Complete Transparency with No Hidden Fees",
      content: (
        <div>
          <p>
            RBK PAY prides itself on full transparency. The 1% flat fee covers
            everything, with no additional or hidden charges. Skydo’s pricing,
            on the other hand, may include extra fees that are not always clear
            upfront. Why it matters: Hidden fees can hurt a business’s bottom
            line. Knowing exactly what you’ll pay with RBK PAY helps you focus
            on growing your business without unexpected financial shocks.
          </p>
        </div>
      ),
      ref: TransparencyRef,
    },
    {
      title: "How to Get Started with RBK PAY",
      content: (
        <div>
          <p>
            Visit the Website: Go to RBK PAY’s official site. Sign Up: Click
            "Sign Up" and provide your business details. Verification: Complete
            the account verification process and link your INR bank account.
            Explore the Dashboard: Once verified, you’ll gain access to the
            dashboard, where you can manage your payments and start accepting
            international transactions.
          </p>
        </div>
      ),
      ref: HowToGetStartedRef,
    },

    {
      title: "Conclusion",
      content: (
        <div>
          <p>
            RBK PAY stands out for its ease of handling large payments,
            transparent pricing, international expertise, dedicated support and
            full fee transparency, making it the ideal choice for businesses
            looking to manage payments effectively.
          </p>
        </div>
      ),
      ref: ConclusionRef,
    },
    {
      title: "FAQs",
      content: <FAQComponent />, // Include FAQ Component here
      ref: FAQRef,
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
          Why Businesses Choose RBK PAY Over Skydo: 5 Key Reasons
        </h2>
        <img
          src="/transactions.jpg"
          className="xl:pt-0 xl:w-1/2 lg:pt-0 lg:w-1/2 md:pt-0 md:w-1/2"
        />
      </div>

      <div className="ml-5 pt-10 flex xl:justify-start lg:justify-start  md:justify-start justify-center xl:ml-32">
        <ul className="space-y-2 list-decimal list-inside">
          {sections.map((item, index) => (
            <li
              key={index}
              className="cursor-pointer text-blue-500 hover:translate-x-2 transform transition-transform duration-300"
              onClick={() => scrollToSection(item.ref)}
            >
              {item.title}
            </li>
          ))}
        </ul>
      </div>

      <div className="xl:ml-20 xl:mr-20 ml-5 mr-5 pt-10 flex flex-col space-y-4">
        {sections.map((item, index) => (
          <div key={index} ref={item.ref}>
            <h1 className="font-bold text-[20px]">
              <span style={getHighlightStyle(item.ref)}>{item.title}</span>
            </h1>
            {item.content}
          </div>
        ))}
      </div>

      <Footer />
    </>
  );
};

const FAQComponent = () => {
  const [openSectionIndex, setOpenSectionIndex] = useState(null);

  const toggleSection = (index) => {
    setOpenSectionIndex(openSectionIndex === index ? null : index);
  };

  const faqSections = [
    {
      title: "Does RBK PAY offer dedicated support?",
      content: (
        <p>
          Yes, each client gets a dedicated relationship manager for
          personalized guidance and support.
        </p>
      ),
    },
    {
      title: "What’s special about RBK PAY’s fee structure?",
      content: (
        <ul>
          <li>
            RBK PAY offers a transparent 1% flat fee, inclusive of GST, with no
            hidden charges, regardless of transaction size.
          </li>
          {/* <li>
            Bullion assures your investment is backed by physical metal kept in
            top-of-the-line SEBI-regulated vaults.
          </li>
          <li>
            Bullion is powered by Hindustan Platinum Pvt Ltd, which has 60+
            years of experience in refining precious metals.
          </li> */}
        </ul>
      ),
    },
    {
      title: "Is there a signup fee?",
      content: (
        <p>
          No, RBK PAY is free to sign up, with no additional costs during
          onboarding.
        </p>
      ),
    },
    {
      title: "Does RBK PAY provide FIRC?",
      content: (
        <p>
          Yes, RBK PAY offers Foreign Inward Remittance Certificates (FIRC) at
          no extra cost, which can be downloaded directly from the dashboard.
        </p>
      ),
    },
    {
      title: "Is RBK PAY secure?",
      content: (
        <p>
          Absolutely. RBK PAY partners with RBI-regulated banks to ensure secure
          and compliant transactions, protecting your payments every step of the
          way.
        </p>
      ),
    },
  ];

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-gray-50 to-gray-100 mt-20 mb-20">
      <div className="bg-gradient-to-r from-gray-100 to-gray-200 p-8 rounded-lg shadow-lg w-full max-w-4xl mx-4 sm:mx-6 md:mx-8 lg:mx-10 xl:mx-12 my-10">
        <h2 className="text-4xl font-bold text-center text-blue-500 mb-8">
          General FAQs
        </h2>
        {faqSections.map((item, index) => (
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

export default Blog10;
