import React, { useEffect, useState, useRef } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const App = () => {
  const [activeTab, setActiveTab] = useState("Current Update");
  const [showAllBlogs, setShowAllBlogs] = useState(false);
  const descriptionRefs = useRef([]);
  const headingRef = useRef(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    AOS.init({
      duration: 1250,
      easing: "ease-in-out",
      offset: 150,
      once: false,
    });
  }, []);

  // Function to assign ref to each blog dynamically
  const setRefs = (element, index) => {
    if (element) {
      descriptionRefs.current[index] = element;
    }
  };

  const handleDotClick = (index) => {
    const headingHeight = headingRef.current
      ? headingRef.current.offsetHeight
      : 0;
    if (descriptionRefs.current[index]) {
      window.scrollTo({
        top: descriptionRefs.current[index].offsetTop - headingHeight,
        behavior: "smooth",
      });
      setCurrentImageIndex(index);
    }
  };

  const contentData = {
    "Current Update": [
      {
        title: "Top 5 Payment Gateways in India",
        image: "/payment-gateway.jpg",
        link: "/blog1",
      },
      {
        title:
          "RBK PAY: A Cheaper Alternative to PayPal for International Money Transfers",
        image: "/pay.jpg",
        link: "/blog2",
      },
      {
        title:
          " Selling on Fiverr: Important Things Every Freelancer Should Understand",
        image: "/Fiver.jpg",
        link: "/blog3",
      },
      {
        title: "RBK PAY: A Cheaper Alternative to PayPal for Fiverr Sellers",
        image: "/money.jpg",
        link: "/blog4",
      },
      {
        title: "What is a Purpose Code? Why is Purpose Code Required?",
        image: "/finance.jpg",
        link: "/blog5",
      },
      {
        title: "A Complete Guide to Foreign Inward Remittance Advice (FIRA)",
        image: "/management.jpg",
        link: "/blog6",
      },
      {
        title: "Understanding Markup Fees in International Transactions",
        image: "/banking.jpg",
        link: "/blog7",
      },
      {
        title: "Why Businesses Choose RBK PAY Over Skydo: 5 Key Reasons",
        image: "/transactions.jpg",
        link: "/blog8",
      },
      {
        title: "FIRC and Its Importance for GST Refunds",
        image: "/gst.jpg",
        link: "/blog9",
      },
      {
        title: "Choosing the Best Shipping Method for Your Export Business",
        image: "/ship.jpg",
        link: "/blog10",
      },
      {
        title: `What is SWIFT?`,
        image: "/swift.jpg",
        link: "/blog11",
      },
      {
        title:
          "Understanding International Bank Account Numbers (IBANs) with RBK",
        image: "/bank.jpg",
        link: "/blog12",
      },
      {
        title: "Fedwire Vs ACH: Selecting the Best Payment Method in India",
        image: "/onlinepayment.jpg",
        link: "/blog13",
      },
      {
        title: "Essential Documents Required for Export: A Simple Guide",
        image: "/vision.jpg",
        link: "/blog14",
      },
      {
        title: "How to Start an Import-Export Business: A Simple Guide",
        image: "/imports.jpg",
        link: "/blog15",
      },
    ],
    "International Payments": [
      {
        title:
          "RBK PAY: A Cheaper Alternative to PayPal for International Money Transfers",
        image: "/pay.jpg",
        link: "/blog2",
      },
      {
        title: "Understanding Markup Fees in International Transactions",
        image: "/banking.jpg",
        link: "/blog7",
      },
      {
        title: `What is SWIFT?`,
        image: "/swift.jpg",
        link: "/blog11",
      },
      {
        title:
          "Understanding International Bank Account Numbers (IBANs) with RBK",
        image: "/bank.jpg",
        link: "/blog12",
      },
      {
        title: "Fedwire Vs ACH: Selecting the Best Payment Method in India",
        image: "/onlinepayment.jpg",
        link: "/blog13",
      },
    ],
    "FIRA/FIRC": [
      {
        title: "A Complete Guide to Foreign Inward Remittance Advice (FIRA)",
        image: "/management.jpg",
        link: "/blog6",
      },
      {
        title: "FIRC and Its Importance for GST Refunds",
        image: "/gst.jpg",
        link: "/blog9",
      },
    ],
    "Purpose Code": [
      {
        title: "What is a Purpose Code? Why is Purpose Code Required?",
        image: "/finance.jpg",
        link: "/blog5",
      },
    ],
    "Import-Export": [
      {
        title: "Choosing the Best Shipping Method for Your Export Business",
        image: "/ship.jpg",
        link: "/blog10",
      },
      {
        title: "Essential Documents Required for Export: A Simple Guide",
        image: "/vision.jpg",
        link: "/blog14",
      },
      {
        title: "How to Start an Import-Export Business: A Simple Guide",
        image: "/imports.jpg",
        link: "/blog15",
      },
    ],
    Freelancers: [
      {
        title:
          " Selling on Fiverr: Important Things Every Freelancer Should Understand",
        image: "/Fiver.jpg",
        link: "/blog3",
      },
      {
        title: "RBK PAY: A Cheaper Alternative to PayPal for Fiverr Sellers",
        image: "/money.jpg",
        link: "/blog4",
      },
    ],
  };

  const renderContent = () => {
    if (!contentData[activeTab] || contentData[activeTab].length === 0) {
      return <div>No content available for this category.</div>;
    }

    const blogsToShow = showAllBlogs
      ? contentData[activeTab]
      : contentData[activeTab].slice(0, 6);

    return (
      <>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
          {blogsToShow.map((item, index) => (
            <div
              key={item.link} // Using the blog link as the unique key
              data-aos="zoom-in-up"
              className="relative p-5 xl:ml-10  rounded shadow group bg-white hover:cursor-pointer transform transition-transform duration-300 hover:scale-105"
              onClick={() => (window.location.href = item.link)}
              ref={(el) => setRefs(el, index)}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-42 h-42 object-cover rounded  transition-transform duration-300 hover:scale-105 mb-5"
              />
              <h2 className="font-bold lg:text-[13px]  text-black text-start lg:pt-10 xl:absolute lg:absolute bottom-2  xl:mx-5 lg:mx-5">
                {item.title}
              </h2>
            </div>
          ))}
        </div>

        {contentData[activeTab].length > 6 && !showAllBlogs && (
          <div className="text-center mt-4">
            <button
              className="text-blue-500 hover:underline"
              onClick={() => setShowAllBlogs(true)}
            >
              More Blogs
            </button>
          </div>
        )}
      </>
    );
  };

  return (
    <>
      <div className="bg-white xl:p-3 xl:pt-20 pt-5 xl:ml-12 xl:mr-20  lg:p-3 lg:pt-20 lg:ml-12 lg:mr-20 md:ml-12 md:mr-20 ">
        <div className="flex flex-col items-center">
          <h1
            className="xl:text-5xl text-3xl font-bold xl:mb-16 mb-8 lg:text-5xl lg:mb-16"
            ref={headingRef}
          >
            Our Latest Insights
          </h1>
          <div className="flex w-full xl:w-3/4 md:w-3/4 p-4 space-x-0 xl:space-x-5 space-y-2 xl:space-y-0 justify-center flex-wrap xl:flex-nowrap lg:w-3/4 lg:space-x-5 lg:space-y-0 lg:flex-nowrap  md:space-x-3 md:space-y-0 md:flex-nowrap">
            {[
              "Current Update",
              "International Payments",
              "FIRA/FIRC",
              "Purpose Code",
              "Import-Export",
              "Freelancers",
            ].map((tab) => (
              <button
                key={tab}
                className={`whitespace-nowrap block xl:py-2 xl:px-4  py-3 md:py-1 md:px-2 lg:py-2 lg:px-4 border rounded w-full sm:w-auto ${
                  activeTab === tab
                    ? "bg-blue-500 text-white"
                    : "bg-gray-200 text-black hover:text-white hover:bg-blue-500 hover:border-white md:text-sm text-lg"
                }`}
                onClick={() => {
                  setActiveTab(tab);
                  setShowAllBlogs(false); // Reset the state to show only 3 blogs on tab switch
                }}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
        <div className="w-full p-4">{renderContent()}</div>
      </div>
    </>
  );
};

export default App;
