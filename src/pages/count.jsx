import React, { useState, useEffect } from 'react';

const YourComponent = () => {
  const [activeButton, setActiveButton] = useState('it_companies');
  const buttonOrder = ['it_companies', 'freelancers', 'startups', 'Import', 'remote_employees'];

  const contentData = {
    it_companies: {
      title: "Faster Payments and Predictable Cash Flow",
      text: "Small businesses and freelancers rely on RBK Pay to collect international payments efficiently. Clients pay for invoices via local bank transfers to the RBK Pay Receiving Account. From there, we work with our global banking partners to securely move funds to your Indian bank account within 1 business day, ensuring fast and reliable cash flow.",
      image: "business-meeting.jpg",
    },
    freelancers: {
      title: "Affordable, Fast and Hassle-Free",
      text: "RBK Pay helps freelancers collect payments from platforms like Upwork, Deel and Toptal while saving up to 50% on payment fees. This allows freelancers to focus on their craft instead of dealing with the complexities of international payments and high fees.",
      image: "Freelancers.jpg",
    },
    startups: {
      title: "Maximize Your Investor’s Capital",
      text: "VC and PE-backed startups often raise funds abroad but need to periodically transfer funds to India to cover expenses like payroll and vendor payments. These startups trust RBK Pay for its guaranteed FX rates and swift 1-business day delivery, ensuring funds arrive in India quickly and efficiently.",
      image: "Funded-startups.jpg",
    },
    Import: {
      title: "Empower Your Business with International Payment Services",
      text: "RBK Pay Import Export is your trusted partner for seamless international trade transactions. We specialize in providing innovative payment solutions tailored for businesses engaged in global import and export activities. Our platform ensures secure, efficient and cost-effective transactions, empowering businesses to thrive in competitive markets.",
      image: "Import-Export.jpg",
    },
    remote_employees: {
      title: "Collect USD Salaries with a Guaranteed FX Rate",
      text: "Remote employees in India working for companies abroad can receive salaries through RBK Pay, benefiting from better exchange rates. Get paid in INR within 1 business day and lock in an FX rate for up to 90 days to reduce currency risk and save more on every dollar earned.",
      image: "Remote-employees.jpg",
    },
  };

  // Auto revolve logic
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveButton((prevButton) => {
        const currentIndex = buttonOrder.indexOf(prevButton);
        const nextIndex = (currentIndex + 1) % buttonOrder.length;
        return buttonOrder[nextIndex];
      });
    }, 5000); // Change content every 5 seconds

    return () => clearInterval(interval); // Cleanup the interval on component unmount
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen mt-10 bg-white">
      <h1
        data-aos="fade-up"
        className="xl:text-4xl lg:text-4xl md:text-3xl text-2xl font-bold mb-10 mt-10 px-1.5"
      >
        You can use your RBK Pay account in various ways
      </h1>

      <div className="w-full overflow-x-auto flex xl:justify-center lg:justify-center space-x-4 px-5 xl:px-0 lg:px-0 mb-8 scrollbar-hide flex-nowrap">
        <button
          onClick={() => setActiveButton('it_companies')}
          className={`${
            activeButton === 'it_companies' ? 'bg-blue-500' : 'bg-gray-500'
          } text-white font-bold py-2 px-4 rounded whitespace-nowrap`}
        >
          IT companies & Marketing agencies
        </button>
        <button
          onClick={() => setActiveButton('freelancers')}
          className={`${
            activeButton === 'freelancers' ? 'bg-blue-500' : 'bg-gray-500'
          } text-white font-bold py-2 px-4 rounded whitespace-nowrap`}
        >
          Freelancers
        </button>
        <button
          onClick={() => setActiveButton('startups')}
          className={`${
            activeButton === 'startups' ? 'bg-blue-500' : 'bg-gray-500'
          } text-white font-bold py-2 px-4 rounded whitespace-nowrap`}
        >
          Funded startups
        </button>
        <button
          onClick={() => setActiveButton('Import')}
          className={`${
            activeButton === 'Import' ? 'bg-blue-500' : 'bg-gray-500'
          } text-white font-bold py-2 px-4 rounded whitespace-nowrap`}
        >
          Import Export
        </button>
        <button
          onClick={() => setActiveButton('remote_employees')}
          className={`${
            activeButton === 'remote_employees' ? 'bg-blue-500' : 'bg-gray-500'
          } text-white font-bold py-2 px-4 rounded whitespace-nowrap`}
        >
          Remote employees
        </button>
      </div>

      {/* Content Section */}
      <div data-aos="fade-up" className="xl:px-20 lg:px-20 w-full">
        <div className="bg-gradient-to-tr from-[#DFE9FD] via-[#ebebed] to-[#DFE9FD] px-10 py-16 rounded-xl">
          {activeButton && (
            <div className="xl:flex xl:space-x-10 lg:flex lg:space-x-10">
              <div className="w-full pr-4">
                <h2 className="xl:text-3xl text-2xl font-semibold mb-4">
                  {contentData[activeButton].title}
                </h2>
                <p>{contentData[activeButton].text}</p>
                <div className="xl:flex justify-start text-start items-start mt-10 space-x-2">
                  <button
                    onClick={() => (window.location.href = 'https://rbkpayments.com/sign-up')}
                    className="bg-blue-500 hover:bg-white border hover:border-gray-700 text-white hover:text-black font-bold py-2 px-4 rounded-full"
                  >
                    Sign up for free
                  </button>
                  <button
                    onClick={() => (window.location.href = '/contact')}
                    className="border border-gray-500 hover:border-white text-gray-700 hover:bg-blue-500 hover:text-white font-bold py-2 px-4 rounded-full xl:ml-4 lg:ml-4"
                  >
                    Request Demo
                  </button>
                </div>
              </div>

              <div className="w-full h-full mt-10 xl:mt-0 lg-0 top-0 left-0 opacity-90 z-10">
                <img
                  src={contentData[activeButton].image}
                  alt={contentData[activeButton].title}
                  className="rounded shadow-lg"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default YourComponent;
