import React, { useState, useEffect, useRef } from 'react';

// Counter component to auto count the numbers
const Counter = ({ targetNumber }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startCount = 0;
    const increment = targetNumber / 100; // Customize speed by changing divisor
    const interval = setInterval(() => {
      startCount += increment;
      setCount(Math.floor(startCount));

      if (startCount >= targetNumber) {
        clearInterval(interval);
        setCount(targetNumber); // Make sure it stops exactly at the target
      }
    }, 20); // Speed of counting animation (milliseconds)

    return () => clearInterval(interval);
  }, [targetNumber]);

  return <span>{count}+</span>;
};

// Main component
const AutoCountView = () => {
  const currencyCount = 50;  // Updated currency count
  const countryCount = 180;  // Still 180 countries
  const customerCount = 1000;  // Updated customer count

  const [startCounting, setStartCounting] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStartCounting(true); // Start counting when the section is visible
        }
      },
      { threshold: 0.1 } // Start when 10% of the section is visible
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <div ref={sectionRef} className="text-center font-sans mt-16 md:mt-32 text-black">
      <h2 className="text-2xl xl:text-4xl lg:text-4xl  md:text-4xl w-full font-bold mb-6 md:mb-10 ">
        Globally recognized international payment platforms for providing personal or business accounts for international transactions.
        <br /> 
      </h2>

      <div className="flex flex-col md:flex-row justify-around mt-10 md:mt-20 flex-wrap px-4">
        {/* Currencies Counter */}
        <div className="mb-6 w-full md:w-1/3 flex justify-center">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold">
              {startCounting && <Counter targetNumber={currencyCount} />}
            </h1>
            <p className="flex items-center text-xl md:text-2xl font-bold text-gray-500 justify-center mt-2">
              <img className="w-6 h-6 mr-2" src="coin.png" alt="Currencies Icon" /> 
              Currencies
            </p>
          </div>
        </div>

        {/* Countries Counter */}
        <div className="mb-6 w-full md:w-1/3 flex justify-center">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold">
              {startCounting && <Counter targetNumber={countryCount} />}
            </h1>
            <p className="flex items-center text-xl md:text-2xl font-bold text-gray-500 justify-center mt-2">
              <img className="w-6 h-6 mr-2" src="countries.png" alt="Countries Icon" /> 
              Countries
            </p>
          </div>
        </div>

        {/* Customers Counter */}
        <div className="mb-6 w-full md:w-1/3 flex justify-center">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold">
              {startCounting && <Counter targetNumber={customerCount} />}
            </h1>
            <p className="flex items-center text-xl md:text-2xl font-bold text-gray-500 justify-center mt-2">
              <img className="w-8 h-8 mr-2" src="clients.png" alt="Customers Icon" /> 
              Clients
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AutoCountView;
