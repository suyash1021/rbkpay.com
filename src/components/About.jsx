import React from "react";
import { FaBullseye, FaEye } from "react-icons/fa";
const About = () => {
  return (
    <>
      <div className="xl:flex lg:flex justify-between xl:mt-32 lg:mt-32 mt-16 xl:px-20 lg:px-20  px-5 xl:space-x-9 lg:space-x-9 space-y-6 xl:space-y-0 lg:space-y-0 2xl:space-x-32 2xl:px-32">
        <div>
          <h className="xl:w-1/2  lg:w-1/2 xl:text-2xl  lg:text-2xl  text-xl font-bold ">
            About Us
          </h>

          <br></br>
          <h className="xl:w-1/2 lg:w-1/2 xl:text-4xl  lg:text-4xl    text-2xl font-bold">
            We are BEYOND BANKING.
          </h>

          <p className=" text-[#5F5F5F] pt-5 text-[20px] font-sans">
            RBK Payments offers an all-in-one platform for seamless
            international transactions. From multicurrency IBAN accounts for
            remittances to zero-balance business accounts with competitive FX
            rates, we simplify cross-border payments for freelancers, small
            businesses and enterprises. Banks can integrate with us, giving
            their clients access to a complete suite of global banking solutions
            in one place. With fast, secure and transparent services, RBK
            Payments is built to help your business thrive.
          </p>
        </div>
        <img
          src="/image copy 12.png"
          className="xl:w-1/2 border drop-shadow-md lg:w-1/2 h-96 rounded-lg"
        />
      </div>
      <div className="flex flex-col xl:flex-row  lg:flex-row   xl:px-16 lg:px-16 xl:py-24 lg:py-24 py-10 justify-center items-center md:space-x-8 ">
        <div className="flex flex-col items-center  text-center  xl:w-1/2  lg:w-1/2 p-3">
          <FaEye className="text-blue-500 text-8xl mb-4" />
          <h2 className="text-4xl font-bold mb-4 ">Vision</h2>
          <p className="text-[#5F5F5F] text-[18px]">
            Our vision is to become the leading global payment platform,
            empowering businesses worldwide to expand and operate without
            borders. We strive to build a world where international payments are
            seamless, transparent and accessible to everyone, driving economic
            growth and global collaboration.
          </p>
        </div>
        <div className=" flex justify-center items-center mt-20">
          <div className="border-l-4 border-blue-500 lg:h-52 xl:h-60 "></div>
        </div>
        <div className="flex flex-col  xl:w-1/2 items-center text-center  lg:w-1/2 p-3">
          <FaBullseye className="text-blue-500 text-8xl mb-4 " />
          <h2 className="text-4xl font-bold mb-4">Mission</h2>
          <p className="text-[#5F5F5F] text-[18px]">
            Our mission at RBK Pay is to simplify international payments for
            businesses of all sizes, providing them with secure, fast and
            cost-effective solutions. We aim to help businesses navigate the
            global market with confidence, breaking down barriers to
            international growth and ensuring smooth, seamless transactions.
          </p>
        </div>
      </div>

      <div className="xl:px-12 lg:px-12">
        <div className="flex bg-blue-500 flex-col md:flex-row items-center  py-10 rounded-3xl mx-5 mb-10  ">
          <div className="text-left text-white space-y-5 w-full  px-5">
            <h2 className="text-3xl md:text-4xl w-4/5  font-bold">
              Interested in making a difference with us?
            </h2>
            <p className="text-base w-4/5 md:text-lg">
              Join our vibrant teams of professionals across the globe or become
              our partner in your local market.
            </p>
          </div>

          <div className="flex flex-col justify-end items-end w-full mb-10 mr-16 mt-10 md:w-1/2 space-y-4 px-5">
            <a
              href="https://www.linkedin.com/company/rbk-payments-limited/mycompany/verification/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="bg-white text-blue-500 px-6 py-3 rounded-full hover:bg-blue-500 hover:text-white border hover:border-white">
                Check career opportunities
              </button>
            </a>
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSceKWii05zADLycjJhmCEwQOdvKmtiJI5afS4SPetWHPLeHeg/viewform"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="bg-transparent text-white border border-white px-16 py-3 rounded-full hover:bg-white hover:text-blue-500">
                Partner with us
              </button>
            </a>
          </div>
        </div>
      </div>
    </>
  );
};
export default About;
