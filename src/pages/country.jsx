import React, { useState, useRef, useEffect } from 'react';

// Define the list of 50+ countries with names, currency codes and flag URLs
const countries = [
  { name: 'Australia', code: 'AUD', flag: 'https://flagcdn.com/au.svg' },
  { name: 'Bahrain', code: 'BHD', flag: 'https://flagcdn.com/bh.svg' },
  { name: 'Bulgaria', code: 'BGN', flag: 'https://flagcdn.com/bg.svg' },
  { name: 'Canada', code: 'CAD', flag: 'https://flagcdn.com/ca.svg' },
  { name: 'European Union', code: 'EUR', flag: 'https://flagcdn.com/eu.svg' },
  { name: 'United States', code: 'USD', flag: 'https://flagcdn.com/us.svg' },
  { name: 'United Kingdom', code: 'GBP', flag: 'https://flagcdn.com/gb.svg' },
  { name: 'Japan', code: 'JPY', flag: 'https://flagcdn.com/jp.svg' },
  { name: 'Switzerland', code: 'CHF', flag: 'https://flagcdn.com/ch.svg' },
  { name: 'India', code: 'INR', flag: 'https://flagcdn.com/in.svg' },
  { name: 'China', code: 'CNY', flag: 'https://flagcdn.com/cn.svg' },
  { name: 'Brazil', code: 'BRL', flag: 'https://flagcdn.com/br.svg' },
  { name: 'Mexico', code: 'MXN', flag: 'https://flagcdn.com/mx.svg' },
  { name: 'Russia', code: 'RUB', flag: 'https://flagcdn.com/ru.svg' },
  { name: 'Singapore', code: 'SGD', flag: 'https://flagcdn.com/sg.svg' },
  { name: 'South Africa', code: 'ZAR', flag: 'https://flagcdn.com/za.svg' },
  { name: 'Turkey', code: 'TRY', flag: 'https://flagcdn.com/tr.svg' },
  { name: 'United Arab Emirates', code: 'AED', flag: 'https://flagcdn.com/ae.svg' },
  { name: 'New Zealand', code: 'NZD', flag: 'https://flagcdn.com/nz.svg' },
  { name: 'South Korea', code: 'KRW', flag: 'https://flagcdn.com/kr.svg' },
  { name: 'Argentina', code: 'ARS', flag: 'https://flagcdn.com/ar.svg' },
  { name: 'Chile', code: 'CLP', flag: 'https://flagcdn.com/cl.svg' },
  { name: 'Colombia', code: 'COP', flag: 'https://flagcdn.com/co.svg' },
  { name: 'Egypt', code: 'EGP', flag: 'https://flagcdn.com/eg.svg' },
  { name: 'Israel', code: 'ILS', flag: 'https://flagcdn.com/il.svg' },
  { name: 'Malaysia', code: 'MYR', flag: 'https://flagcdn.com/my.svg' },
  { name: 'Philippines', code: 'PHP', flag: 'https://flagcdn.com/ph.svg' },
  { name: 'Thailand', code: 'THB', flag: 'https://flagcdn.com/th.svg' },
  { name: 'Vietnam', code: 'VND', flag: 'https://flagcdn.com/vn.svg' },
  { name: 'Bangladesh', code: 'BDT', flag: 'https://flagcdn.com/bd.svg' },
  { name: 'Indonesia', code: 'IDR', flag: 'https://flagcdn.com/id.svg' },
  { name: 'Pakistan', code: 'PKR', flag: 'https://flagcdn.com/pk.svg' },
  { name: 'Qatar', code: 'QAR', flag: 'https://flagcdn.com/qa.svg' },
  { name: 'Kuwait', code: 'KWD', flag: 'https://flagcdn.com/kw.svg' },
  { name: 'Norway', code: 'NOK', flag: 'https://flagcdn.com/no.svg' },
  { name: 'Sweden', code: 'SEK', flag: 'https://flagcdn.com/se.svg' },
  { name: 'Denmark', code: 'DKK', flag: 'https://flagcdn.com/dk.svg' },
  { name: 'Poland', code: 'PLN', flag: 'https://flagcdn.com/pl.svg' },
  { name: 'Romania', code: 'RON', flag: 'https://flagcdn.com/ro.svg' },
  { name: 'Hungary', code: 'HUF', flag: 'https://flagcdn.com/hu.svg' },
  { name: 'Czech Republic', code: 'CZK', flag: 'https://flagcdn.com/cz.svg' },
  { name: 'Iceland', code: 'ISK', flag: 'https://flagcdn.com/is.svg' },
  { name: 'Ukraine', code: 'UAH', flag: 'https://flagcdn.com/ua.svg' },
  { name: 'Saudi Arabia', code: 'SAR', flag: 'https://flagcdn.com/sa.svg' },
  { name: 'Oman', code: 'OMR', flag: 'https://flagcdn.com/om.svg' },
  { name: 'Jordan', code: 'JOD', flag: 'https://flagcdn.com/jo.svg' },
  { name: 'Morocco', code: 'MAD', flag: 'https://flagcdn.com/ma.svg' },
  { name: 'Kenya', code: 'KES', flag: 'https://flagcdn.com/ke.svg' },
  { name: 'Nigeria', code: 'NGN', flag: 'https://flagcdn.com/ng.svg' },
  { name: 'Ghana', code: 'GHS', flag: 'https://flagcdn.com/gh.svg' },
];

const CountryScroller = () => {
  const [selectedCountry, setSelectedCountry] = useState(countries[0]); // Default selected country
  const countryRefs = useRef([]); // To store references to each country list item

  // Handle click event to select a country and scroll it into view
  const handleCountryClick = (index) => {
    setSelectedCountry(countries[index]); // Set the selected country
    countryRefs.current[index]?.scrollIntoView({
      behavior: 'smooth', // Smooth scrolling
      block: 'center', // Center the selected country in the view
    });
  };

  // Function to observe scroll behavior and update right-side content when a country is scrolled into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const countryIndex = entry.target.getAttribute('data-index');
            setSelectedCountry(countries[countryIndex]);
          }
        });
      },
      { rootMargin: '0px 0px -90% 0px', threshold: 0.1 } // Trigger when the country item is near the top of the list
    );

    // Observe each country in the list
    countryRefs.current.forEach((countryElement) => {
      if (countryElement) {
        observer.observe(countryElement);
      }
    });

    // Cleanup observer on component unmount
    return () => {
      countryRefs.current.forEach((countryElement) => {
        if (countryElement) {
          observer.unobserve(countryElement);
        }
      });
    };
  }, []);

  return (
    <div className="flex flex-col md:flex-row p-6 space-x-6 bg-gray-100">
      {/* Left Side: Scrollable and Clickable List of Countries */}
      <div className="bg-white p-4 rounded-lg   max-h-96 overflow-y-auto w-1/2 md:w-1/3 no-scrollbar">
        <ul>
          {countries.map((country, index) => (
            <li
              key={index}
              data-index={index}
              ref={(el) => (countryRefs.current[index] = el)} // Store reference to each country element
              onClick={() => handleCountryClick(index)} // Handle click event
              className={`flex items-center p-2 cursor-pointer hover:bg-purple-100 transition-colors ${
                selectedCountry.name === country.name ? 'bg-purple-100 text-2xl text-blue-500 font-semibold' : ''
              }`}
            >
              {/* Display the flag as an image */}
              <img
                src={country.flag} // URL to the flag image
                alt={`${country.name} flag`}
                className="w-8 h-8 mr-4" // Tailwind CSS classes for flag size
              />
              <span>{country.name}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Right Side: Static "Receive 34+ Currencies" and Dynamic Button */}
      <div className=" p-6 flex-1 text-black overflow-hidden">
        <h2 className="text-4xl font-bold">
          Receive 34+ Currencies. {/* Static text */}
        </h2>

        {/* Dynamic subtext based on the selected country */}
        <p className="mt-4 w-3/4 text-gray-600">
          Clients can send {selectedCountry.code} via Wire Transfer to your Virtual {selectedCountry.code} Account.
          Fast, Easy and 100% Transparent.
        </p>

        {/* Dynamic button with country flag before the country name */}
        <button className="mt-6  text-blue-500 px-4 py-2 rounded-lg hover:text-white hover:bg-blue-500 border border-blue-500 transition-all flex items-center">
          {/* Add the flag before the text */}
          <img
            src={selectedCountry.flag} // URL to the flag image
            alt={`${selectedCountry.code} flag`}
            className="w-6 h-6 mr-2" // Tailwind CSS for flag size and spacing
          />
          <span>Start Receiving {selectedCountry.code} Now</span>
        </button>
      </div>
    </div>
  );
};

export default CountryScroller;
