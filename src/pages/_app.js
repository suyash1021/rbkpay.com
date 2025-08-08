// import React from "react";
// import Head from "next/head";
// import '../styles/globals.css'
// import Layout from "@/components/Layout";
// function MyApp({ Component, pageProps }) {
//   return (
//       <React.Fragment>
//         <Head>
//         <link
//           href="
//           https://fonts.googleapis.com/css2?family=Roboto+Mono:wght@400;500;700&display=swap"
//           rel="stylesheet"
//         />
//           <meta charSet="utf-8" />
//           <title>RBK PAY</title>
//           <link rel="icon" type="image/x-icon" href="/GFSICON.png" />
//           <meta name="robots" content="index, follow" />
//           <meta name="viewport" content="width=device-width,initial-scale=1,minimum-scale=1,maximum-scale=1,user-scalable=no, shrink-to-fit=no, viewport-fit=cover" />
//           <meta name="keywords" content="Client cunsultant" />
//         </Head>
//         {/* <Component {...pageProps} />  */}

//         * <Layout>
//         <Component {...pageProps} />
//       </Layout>
//       </React.Fragment>
//   )
// }

// export default MyApp

import React, { useEffect, useState } from "react";
import Head from "next/head";
import '../styles/globals.css';
import Layout from "@/components/Layout";
import PopUpForm from "@/components/PopUpForm";

function MyApp({ Component, pageProps }) {
  const [showPopUp, setShowPopUp] = useState(false);
  const [popUpDelay] = useState(2 * 60 * 1000); // 2 minutes in ms (fixed)
  const [initialized, setInitialized] = useState(false);

  // Function to handle closing the pop-up
  const handleClosePopUp = (isSubmitted = false) => {
    setShowPopUp(false); // Hide the pop-up

    if (isSubmitted) {
      // User submitted the form, set to never show pop-up again
      localStorage.setItem('formSubmitted', 'true');
    } else {
      // Save the current time
      localStorage.setItem('popUpClosedAt', Date.now()); // Save the last closed time
    }
  };

  // Effect to control pop-up timing
  useEffect(() => {
    const formSubmitted = localStorage.getItem('formSubmitted');
    if (formSubmitted === 'true') return; // Do not show pop-up if form was submitted

    const lastClosedTime = localStorage.getItem('popUpClosedAt');
    const currentTime = Date.now();

    if (!lastClosedTime || currentTime - lastClosedTime >= popUpDelay) {
      // Show pop-up after 3 seconds if the conditions are met
      const timer = setTimeout(() => {
        setShowPopUp(true); // Show the pop-up
      }, 3000); // 3 seconds delay

      return () => clearTimeout(timer); // Clean up the timer on unmount
    }
  }, [popUpDelay, initialized]); // Re-run whenever delay or initialization state changes

  useEffect(() => {
    // Ensure the logic initializes across pages once
    if (!initialized) {
      setInitialized(true);
    }
  }, [initialized]);

  return (
    <React.Fragment>
      <Head>
        <link
          href="https://fonts.googleapis.com/css2?family=Roboto+Mono:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap"
          rel="stylesheet"
        />
        <meta charSet="utf-8" />
        <title>RBK PAY</title>
        <link rel="icon" type="image/x-icon" href="/GFSICON.png" />
        <meta name="robots" content="index, follow" />
        <meta name="viewport" content="width=device-width,initial-scale=1,minimum-scale=1,maximum-scale=1,user-scalable=no, shrink-to-fit=no, viewport-fit=cover" />
        <meta name="keywords" content="Client consultant" />
      </Head>

      {/* Layout wrapping all pages */}
      <Layout>
        <Component {...pageProps} />
      </Layout>

      {/* Render the Pop-up Form if the condition is true */}
      {showPopUp && (
        <PopUpForm
          onClose={handleClosePopUp} // Pass the close handler
        />
      )}
    </React.Fragment>
  );
}

export default MyApp;
