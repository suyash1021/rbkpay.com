// import React, { useState, useEffect } from "react";
// import axios from "axios";

// const CurrencyConverter = () => {
//   const [currencies, setCurrencies] = useState([]);
//   const [fromCurrency, setFromCurrency] = useState("USD");
//   const [toCurrency, setToCurrency] = useState("INR");
//   const [amount, setAmount] = useState(1);
//   const [convertedAmount, setConvertedAmount] = useState(0);

//   useEffect(() => {
//     // Fetching available currency codes
//     axios
//       .get('https://open.er-api.com/v6/latest/USD')
//       .then(response => {
//         const currencyKeys = Object.keys(response.data.rates);
//         setCurrencies(currencyKeys);
//         convertCurrency(amount, fromCurrency, toCurrency);
//       })
//       .catch(error => console.error('Error fetching currency data:', error));
//   }, []);

//   const convertCurrency = (amount, from, to) => {
//     if (from !== to) {
//       axios
//         .get('https://open.er-api.com/v6/latest/${from}')
//         .then(response => {
//           const rate = response.data.rates[to];
//           setConvertedAmount((amount * rate).toFixed(4));
//         })
//         .catch(error => console.error('Error converting currency:', error));
//     } else {
//       setConvertedAmount(amount);
//     }
//   };

//   const handleAmountChange = (e) => {
//     const newAmount = e.target.value;
//     setAmount(newAmount);
//     convertCurrency(newAmount, fromCurrency, toCurrency);
//   };

//   const handleFromCurrencyChange = (e) => {
//     setFromCurrency(e.target.value);
//     convertCurrency(amount, e.target.value, toCurrency);
//   };

//   const handleToCurrencyChange = (e) => {
//     setToCurrency(e.target.value);
//     convertCurrency(amount, fromCurrency, e.target.value);
//   };

//   return (
//     <div className="flex flex-col items-center p-6 bg-gray-100 min-h-screen mt-40">
//       <h1 className="text-2xl font-bold mb-4">Currency Converter</h1>
//       <div className="flex space-x-4 mb-4">
//         <input
//           type="number"
//           value={amount}
//           onChange={handleAmountChange}
//           className="px-4 py-2 border rounded-md"
//         />
//         <select
//           value={fromCurrency}
//           onChange={handleFromCurrencyChange}
//           className="px-4 py-2 border rounded-md"
//         >
//           {currencies.map(currency => (
//             <option key={currency} value={currency}>
//               {currency}
//             </option>
//           ))}
//         </select>
//       </div>

//       <div className="text-lg font-medium mb-2">Converted Amount:</div>
//       <div className="text-2xl font-bold mb-4">
//         {convertedAmount} {toCurrency}
//       </div>

//       <select
//         value={toCurrency}
//         onChange={handleToCurrencyChange}
//         className="px-4 py-2 border rounded-md"
//       >
//         {currencies.map(currency => (
//           <option key={currency} value={currency}>
//             {currency}
//           </option>
//         ))}
//       </select>
//     </div>
//   );
// };

// export default CurrencyConverter;



//3 3 3 

// import React, { useState, useEffect } from "react";
// import axios from "axios";

// const CurrencyConverter = () => {
//   const [currencies, setCurrencies] = useState([]);
//   const [fromCurrency, setFromCurrency] = useState("USD");
//   const [toCurrency, setToCurrency] = useState("INR");
//   const [amount, setAmount] = useState(4000); // Default value is 4000 as per the example
//   const [convertedAmount, setConvertedAmount] = useState(0);
//   const [conversionRate, setConversionRate] = useState(0); // To display the Google Rate
//   const [txnFee, setTxnFee] = useState(0); // Transaction Fee (1% Flat)
//   const [finalAmount, setFinalAmount] = useState(0); // Final amount user will receive after fees

//   useEffect(() => {
//     // Fetching available currency codes and conversion rates
//     axios
//       .get('https://open.er-api.com/v6/latest/USD')
//       .then(response => {
//         const currencyKeys = Object.keys(response.data.rates);
//         setCurrencies(currencyKeys);
//         convertCurrency(amount, fromCurrency, toCurrency);
//       })
//       .catch(error => console.error('Error fetching currency data:', error));
//   }, []);

//   const convertCurrency = (amount, from, to) => {
//     if (from !== to) {
//       axios
//         .get(`https://open.er-api.com/v6/latest/${from}`)
//         .then(response => {
//           const rate = response.data.rates[to];
//           setConversionRate(rate);
//           const converted = (amount * rate).toFixed(2); // Converted amount in INR
//           setConvertedAmount(converted);

//           // Calculate transaction fee (1% of converted amount)
//           const fee = (converted * 0.01).toFixed(2);
//           setTxnFee(fee);

//           // Final amount received = Converted amount - transaction fee
//           const finalAmountReceived = (converted - fee).toFixed(2);
//           setFinalAmount(finalAmountReceived);
//         })
//         .catch(error => console.error('Error converting currency:', error));
//     } else {
//       setConvertedAmount(amount);
//       setTxnFee(0);
//       setFinalAmount(amount);
//       setConversionRate(1);
//     }
//   };

//   const handleAmountChange = (e) => {
//     const newAmount = e.target.value;
//     setAmount(newAmount);
//     convertCurrency(newAmount, fromCurrency, toCurrency);
//   };

//   const handleFromCurrencyChange = (e) => {
//     setFromCurrency(e.target.value);
//     convertCurrency(amount, e.target.value, toCurrency);
//   };

//   const handleToCurrencyChange = (e) => {
//     setToCurrency(e.target.value);
//     convertCurrency(amount, fromCurrency, e.target.value);
//   };

//   return (
//     <div className="flex flex-col items-center p-6 bg-gray-100 min-h-screen mt-40">
//       <h1 className="text-2xl font-bold mb-4">Currency Converter</h1>

//       <div className="w-full max-w-md bg-purple-500 p-6 rounded-lg text-black">
//         {/* Invoice Amount Section */}
//         <div className="flex items-center justify-between mb-4">
//           <label className="text-lg">Invoice Amount</label>
//           <div className="flex items-center">
//             <input
//               type="number"
//               value={amount}
//               onChange={handleAmountChange}
//               className="px-4 py-2 border rounded-md w-36"
//             />
//             <div className="flex items-center ml-2 bg-white  rounded-md p-2">
//               <img
//                 src={`https://flagcdn.com/w320/us.png`}
//                 alt="USD Flag"
//                 className="w-6 h-4 mr-1"
//               />
//               <span className="text-black">USD</span>
//             </div>
//           </div>
//         </div>

//         {/* Conversion Rate */}
//         <div className="flex items-center justify-between mb-4">
//           <div className="text-lg">₹ {conversionRate}</div>
//           <div className="text-lg">USD/INR Google Rate</div>
//         </div>

//         <hr className="border-t border-white my-2" />

//         {/* Converted Amount */}
//         <div className="flex items-center justify-between mb-4">
//           <div className="text-lg">₹ {convertedAmount}</div>
//           {/* <div className="text-lg"> (1% Flat) </div> */}
//         </div>

//         {/* Transaction Fee */}
//         <div className="flex items-center justify-between mb-4">
//           <div className="text-lg">₹ {txnFee}</div>
//           <div className="text-lg">(1% Flat)</div>
//           {/* Hidden Charges */}
//         </div>

//         <hr className="border-t border-white my-2" />

//         {/* Final Amount */}
//         <div className="flex items-center justify-between text-2xl font-bold">
//           <div>You'll Receive</div>
//           <div className="flex items-center">
//             <span>₹ {finalAmount}</span>
//             <div className="ml-2 flex items-center bg-white rounded-md p-2">
//               <img
//                 src={`https://flagcdn.com/w320/in.png`}
//                 alt="INR Flag"
//                 className="w-6 h-4 mr-1"
//               />
//               <span className="text-black">INR</span>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CurrencyConverter;









import React, { useState, useEffect } from "react";
import axios from "axios";

const CurrencyConverter = () => {
  const [currencies] = useState(["USD", "GBP", "EUR", "CAD"]); // Available currencies
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency] = useState("INR"); // To currency is fixed as INR
  const [amount, setAmount] = useState(1000); // Default value is 1000
  const [convertedAmount, setConvertedAmount] = useState(0);
  const [conversionRate, setConversionRate] = useState(0); // Live conversion rate
  const [txnFee, setTxnFee] = useState(0); // Transaction Fee (1% Flat)
  const [finalAmount, setFinalAmount] = useState(0); // Final amount after fees

  // Map currency codes to flag country codes
  const currencyFlagMap = {
    USD: "us",
    GBP: "gb",
    EUR: "eu",
    CAD: "ca",
  };

  useEffect(() => {
    // Function to fetch conversion rate and update state
    const fetchConversionRate = () => {
      if (fromCurrency !== toCurrency) {
        axios
          .get(`https://open.er-api.com/v6/latest/${fromCurrency}`) // Dynamically fetching the currency
          .then(response => {
            console.log("API Response:", response.data); // Check the API response
            const rate = response.data.rates[toCurrency];
            if (rate) {
              setConversionRate(rate.toFixed(4)); // Format the rate to 4 decimal points
              const converted = (amount * rate).toFixed(2); // Converted amount
              setConvertedAmount(converted);

              // Calculate transaction fee (1% of converted amount)
              const fee = (converted * 0.01).toFixed(2);
              setTxnFee(fee);

              // Final amount received = Converted amount - transaction fee
              const finalAmountReceived = (converted - fee).toFixed(2);
              setFinalAmount(finalAmountReceived);
            } else {
              console.error("Rate not found for the selected currency pair.");
            }
          })
          .catch(error => console.error("Error converting currency:", error));
      } else {
        setConvertedAmount(amount);
        setTxnFee(0);
        setFinalAmount(amount);
        setConversionRate(1);
      }
    };

    // Initial fetch of conversion rate
    fetchConversionRate();

    // Set an interval to fetch the conversion rate every 10 seconds
    const intervalId = setInterval(fetchConversionRate, 10000);

    // Clear interval on component unmount to prevent memory leaks
    return () => clearInterval(intervalId);
  }, [fromCurrency, toCurrency, amount]);

  const handleAmountChange = e => {
    const newAmount = e.target.value;
    setAmount(newAmount);
  };

  const handleFromCurrencyChange = e => {
    setFromCurrency(e.target.value);
  };

  return (
    <>    
    <div className="flex flex-row items-center p-6 bg-gray-100 min-h-screen mt-12 space-x-32">
    <div className="font-bold text-6xl w-1/2">Receive international business payments.</div>

      <div className="w-full max-w-md bg-white border-dashed border-2 border-slate-300 p-6 rounded-lg text-black">
        {/* Invoice Amount Section */}
        <div className="flex items-center justify-between mb-4">
          <label className="text-lg">Invoice Amount</label>
          <div className="flex items-center">
            <input
              type="number"
              value={amount}
              onChange={handleAmountChange}
              className="px-4 py-2 border rounded-md w-36"
            />
            <div className="flex items-center ml-2 bg-white rounded-md p-2">
              {/* Currency Selector inside the same box */}
              <img
                src={`https://flagcdn.com/w320/${currencyFlagMap[fromCurrency]}.png`}
                alt={`${fromCurrency} Flag`}
                className="w-6 h-4 mr-1"
              />
              <select
                value={fromCurrency}
                onChange={handleFromCurrencyChange}
                className="text-black bg-white outline-none border-none"
              >
                {currencies.map(currency => (
                  <option key={currency} value={currency}>
                    {currency}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Conversion Rate */}
        <div className="flex items-center justify-between mb-4">
          <div className="text-lg">₹ {conversionRate}</div> {/* Display with 4 decimal points */}
          <div className="text-lg">Live {fromCurrency}/INR Rate</div>
        </div>

        <hr className="border-t border-black  my-2" />

        {/* Converted Amount */}
        <div className="flex items-center justify-between mb-4">
          <div className="text-lg">₹ {convertedAmount}</div>
          <div className="text-lg">Total</div>
        </div>

        {/* Transaction Fee */}
        <div className="flex items-center justify-between mb-4">
          <div className="text-lg">₹ {txnFee}</div>
          <div className="text-lg">(1% Transaction Fee)</div>
        </div>

        <hr className="border-t border-black my-2" />

        {/* Final Amount */}
        <div className="flex items-center justify-between text-2xl font-bold">
          <div>You'll Receive</div>
          <div className="flex items-center">
            <span>₹ {finalAmount}</span>
            <div className="ml-2 flex items-center bg-white rounded-md p-2">
              <img
                src={`https://flagcdn.com/w320/in.png`}
                alt="INR Flag"
                className="w-6 h-4 mr-1"
              />
              <span className="text-black">INR</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  );
};

export default CurrencyConverter;




