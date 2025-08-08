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
          Choosing the Best Shipping Method for Your Export Business
        </h2>
        <img
          src="/ship.jpg"
          className=" h-90 w-90 xl:w-1/2 xl:pt-0 lg:w-1/2 lg:pt-0 md:w-1/2 md:pt-0"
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
                1. Air Freight: Speedy but Pricey
              </li>

              <li
                onClick={() => scrollToSection(1)}
                className={`cursor-pointer p-1 ${
                  activeIndex === 1
                    ? "text-blue-500"
                    : "text-black hover:text-blue-500"
                } `}
              >
                2. Land Freight: Affordable and Flexible
              </li>
              <li
                onClick={() => scrollToSection(2)}
                className={`cursor-pointer p-1 ${
                  activeIndex === 2
                    ? "text-blue-500"
                    : "text-black hover:text-blue-500"
                } `}
              >
                3. Sea Freight: Best for Heavy and Bulk Goods
              </li>
              <li
                onClick={() => scrollToSection(3)}
                className={`cursor-pointer p-1 ${
                  activeIndex === 3
                    ? "text-blue-500"
                    : "text-black hover:text-blue-500"
                } `}
              >
                4. How to Choose the Right Shipping Method?
              </li>
              <li
                onClick={() => scrollToSection(4)}
                className={`cursor-pointer p-1 ${
                  activeIndex === 4
                    ? "text-blue-500"
                    : "text-black hover:text-blue-500"
                } `}
              >
                5. In Conclusion
              </li>
            </ul>
          </div>
          <div
            ref={contentRef}
            className="p-4 w-full lg:w-3/4 h-screen overflow-y-auto mb-10"
          >
            <>
              <div ref={(el) => (sectionRefs.current[0] = el)} className="mb-8">
                <h2 className="text-3xl font-bold hover:underline-offset-4">
                  Air Freight: Speedy but Pricey
                </h2>
                <p className="text-lg mt-4">
                  When speed is crucial, air freight is the fastest shipping
                  option. Planes deliver goods quickly, making it the best
                  option for high-value or perishable products. However, this
                  speed comes at a high cost and air freight is usually the most
                  expensive method of shipping.
                </p>
                <h3 className="text-xl mt-4 font-bold">Why Use Air Freight?</h3>
                <p className="text-lg">
                  If your business needs to deliver small, urgent shipments, air
                  freight is ideal. It's commonly used for fragile or high-value
                  goods, like electronics or pharmaceuticals, where safety and
                  speed are key.
                </p>
                <h3 className="text-lg mt-4 font-bold">Pros:</h3>
                <ul className="list-disc list-inside ml-4 text-lg">
                  <li>Fast delivery (typically within a week)</li>
                  <li>High safety standards</li>
                  <li>Great for small or high-value shipments</li>
                </ul>
                <h3 className="text-lg mt-4 font-bold">Cons:</h3>
                <ul className="list-disc list-inside ml-4 text-lg">
                  <li>Expensive compared to other methods</li>
                  <li>Limited cargo space</li>
                  <li>Prone to weather delays</li>
                  <li>Higher carbon emissions</li>
                </ul>
              </div>

              <div ref={(el) => (sectionRefs.current[1] = el)} className="mb-8">
                <h2 className="text-3xl font-bold">
                  Land Freight: Affordable and Flexible
                </h2>
                <p className="text-lg">
                  Land freight uses trucks or trains and is great for domestic
                  or short-distance deliveries. It's one of the most
                  cost-effective options, providing flexible, door-to-door
                  service. However, it can be slower than air freight,
                  especially for long distances.
                </p>
                <h3 className="text-xl font-bold mt-4">
                  Why Use Land Freight?
                </h3>
                <p className="text-lg">
                  Land freight works best for businesses looking for a
                  budget-friendly option to ship goods over shorter distances.
                  It's perfect for transporting goods like raw materials or
                  vehicles.
                </p>
                <h3 className="text-lg font-bold mt-4">Pros:</h3>
                <ul className="list-disc list-inside ml-4 text-lg">
                  <li>Budget-friendly for short distances</li>
                  <li>Easy loading and unloading</li>
                  <li>Door-to-door deliveries</li>
                </ul>
                <h3 className="text-lg font-bold mt-4">Cons:</h3>
                <ul className="list-disc list-inside ml-4 text-lg">
                  <li>Not ideal for large shipments</li>
                  <li>Risk of delays due to road regulations or theft</li>
                  <li>Slower than air freight</li>
                </ul>
              </div>

              <div ref={(el) => (sectionRefs.current[2] = el)} className="mb-8">
                <h2 className="text-3xl font-bold">
                  Sea Freight: Best for Heavy and Bulk Goods
                </h2>
                <p className="text-lg">
                  Sea freight is the most cost-efficient option for large or
                  heavy shipments. While it's slower than air or land transport,
                  ships can carry large quantities of goods over long distances,
                  making it ideal for international trade.
                </p>

                <h3 className="text-xl font-bold mt-4">Why Use Sea Freight?</h3>
                <p className="text-lg">
                  Sea freight is perfect for businesses shipping large items
                  that don’t require quick delivery. It’s a highly economical
                  and environmentally friendly option for transporting goods
                  across the world.
                </p>

                <h3 className="text-lg font-bold mt-4">Pros:</h3>
                <ul className="list-disc list-inside ml-4 text-lg">
                  <li>Best for heavy or bulk items</li>
                  <li>Cost-effective for long distances</li>
                  <li>Lower environmental impact</li>
                </ul>

                <h3 className="text-lg font-bold mt-4">Cons:</h3>
                <ul className="list-disc list-inside ml-4 text-lg">
                  <li>Slowest option (up to 8 weeks)</li>
                  <li>Risk of delays at ports</li>
                  <li>Complex documentation required</li>
                </ul>
              </div>

              <div ref={(el) => (sectionRefs.current[3] = el)} className="mb-8">
                <h2 className="text-3xl font-bold">
                  How to Choose the Right Shipping Method?
                </h2>
                <p className="text-lg">
                  Choosing the right shipping method depends on several factors,
                  including cost, type of goods and delivery speed. Here’s a
                  breakdown of what you should consider:
                </p>

                <h3 className="text-xl font-bold mt-4">1. Cost</h3>
                <p className="text-lg">
                  Sea freight is the cheapest for large shipments, while air
                  freight offers speed but at a higher price.
                </p>

                <h3 className="text-xl font-bold mt-4">2. Type of Goods</h3>
                <p className="text-lg">
                  Air freight is best for high-value or fragile items, while sea
                  freight is ideal for bulky, heavy products.
                </p>

                <h3 className="text-xl font-bold mt-4">3. Delivery Time</h3>
                <p className="text-lg">
                  If fast delivery is essential, air freight is your best bet.
                  For less urgent shipments, land or sea freight may be more
                  suitable.
                </p>

                <h3 className="text-xl font-bold mt-4">4. Safety</h3>
                <p className="text-lg">
                  Air freight provides the highest level of security, while sea
                  freight can be more prone to risks like storms or damage
                  during long transit times.
                </p>

                <h3 className="text-xl font-bold mt-4">
                  Other Factors to Consider:
                </h3>
                <ul className="list-disc list-inside ml-4 text-lg">
                  <li>
                    <strong>Weight limits:</strong> Ensure your shipping method
                    can handle the size and weight of your cargo.
                  </li>
                  <li>
                    <strong>Experience:</strong> Choose a shipping partner with
                    a good track record.
                  </li>
                  <li>
                    <strong>Insurance:</strong> Make sure your goods are insured
                    against potential losses or damages.
                  </li>
                </ul>
              </div>

              <div ref={(el) => (sectionRefs.current[4] = el)} className="mb-8">
                <h2 className="text-3xl font-bold">In Conclusion</h2>
                <p className="text-lg mt-4">
                  Whether you choose air, land or sea freight, each mode of
                  transport has its advantages and disadvantages. By considering
                  your business’s unique needs—such as cost, speed and type of
                  goods—you can choose the most effective shipping option for
                  your export business. Careful planning will ensure your
                  products are delivered safely, efficiently and at the right
                  price.
                </p>
              </div>
            </>
          </div>
        </div>
      </div>

      <div>
        <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-gray-50 to-gray-100 mt-20 mb-20">
          <div className="bg-gradient-to-r from-gray-100 to-gray-200 p-8 rounded-lg shadow-lg w-full max-w-4xl mx-4 sm:mx-6 md:mx-8 lg:mx-10 xl:mx-12 my-10">
            <h2 className="text-4xl font-bold text-center text-[#388BE2] mb-8">
              FAQ's
            </h2>
            {questions.map((item, index) => (
              <div key={index} className="mb-4">
                <div
                  className={`flex justify-between items-center cursor-pointer p-4 rounded-md transition-all ${
                    openQuestionIndex === index ? "bg-blue-200" : "bg-white"
                  } shadow-md hover:shadow-lg`}
                  onClick={() => toggleQuestion(index)}
                >
                  <h3 className="text-xl font-medium text-[#388BE2]">
                    {item.question}
                  </h3>
                  <span className="text-3xl text-[#388BE2]">
                    {openQuestionIndex === index ? "-" : "+"}
                  </span>
                </div>
                <Transition
                  show={openQuestionIndex === index}
                  enter="transition-opacity duration-300"
                  enterFrom="opacity-0"
                  enterTo="opacity-100"
                  leave="transition-opacity duration-300"
                  leaveFrom="opacity-100"
                  leaveTo="opacity-0"
                >
                  <div className="p-4 bg-white rounded-md mt-2 shadow-inner">
                    <span className="text-gray-700 text-lg">{item.answer}</span>
                  </div>
                </Transition>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-32">
        <Footer />
      </div>
    </>
  );
}
