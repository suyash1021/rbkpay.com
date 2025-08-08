import React from "react";

function Career() {
  const cards = [
    {
      title: "Customers First",
      content:
        "Our primary focus is to provide customers with exceptional value through professional services and innovative solutions.",
      icon: "fas fa-users",
    },
    {
      title: "Teamwork",
      content:
        "Unlock your full potential within a diverse and trusting community that values teamwork and cooperation.",
      icon: "fas fa-handshake",
    },
    {
      title: "Pioneering Spirit",
      content:
        "Embrace challenges as opportunities for innovation and take ownership of your work with courage and determination.",
      icon: "fas fa-lightbulb",
    },
    {
      title: "Commitment to Excellence",
      content:
        "Join a team of top talents dedicated to achieving perfection and delivering outstanding results.",
      icon: "fas fa-trophy",
    },
    {
      title: "Optimistic Outlook",
      content:
        "Maintain a positive, passionate and persistent mindset, fostering resilience in the face of challenges and uncertainties.",
    },
    {
      title: "Integrity and Transparency",
      content:
        "Our commitment to integrity and honesty ensures that we uphold every promise we make, building trust with our stakeholders.",
      icon: "fas fa-balance-scale",
    },
  ];

  return (
    <>
      <div className="xl:mt-32 lg:mt-32 mt-20 xl:flex lg:flex justify-between xl:px-20 lg:px-20 xl:space-x-20 lg:space-x-20 px-2 2xl:px-40">
        <div className="xl:w-1/2 lg:w-1/2 space-y-5 mt-14 mb-10">
          <h1 className="xl:text-4xl lg:text-4xl md:text-4xl text-2xl font-bold">
            Join Our Team
          </h1>
          <p>
            Seeking more than just a job? Become a part of RBK PAY and join our
            dynamic team to lead the way in the global trade payment industry.
            Experience personal and professional growth in an environment filled
            with innovation and endless opportunities.
          </p>
          <div className="flex space-x-5">
            <a
              href="https://www.linkedin.com/company/rbk-payments-limited/mycompany/verification/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="bg-blue-500 hover:bg-white border hover:border-blue-500 hover:text-blue-500 font-semibold py-2.5 px-4 rounded-full text-white">
                Linkedin
              </button>
            </a>
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSceKWii05zADLycjJhmCEwQOdvKmtiJI5afS4SPetWHPLeHeg/viewform"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="bg-white border border-blue-500 text-blue-500 font-semibold hover:bg-blue-500 hover:text-white hover:border-white py-2.5 px-4 rounded-full">
                Interested In
              </button>
            </a>
          </div>
        </div>
        <div className="relative xl:w-1/2 lg:w-1/2 xl:h-80 lg:h-80 2xl:h-[500px] mt-10 h-60 ring ring-blue-500 ring-offset-0 rounded-xl">
          <img
            src="/career.jpg"
            className="absolute w-full  rounded-xl xl:right-4 xl:bottom-4 "
            alt="Career"
          />
        </div>
      </div>

      <div className="xl:py-32 lg:py-32 xl:px-14 lg:px-14">
        <p className="xl:text-4xl lg:text-4xl mt-10 xl:pb-10 lg:pb-10 text-2xl md:text-4xl font-bold text-black flex justify-center items-center text-center">
          <span className="mr-2 text-[#2575fc]"></span>
          How we work together
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
          <div className="flex flex-col items-left shadow-2xl transform border transition-transform duration-500 hover:scale-105 hover:shadow-2xlt p-4 bg-blue-50 rounded-lg ">
            <img
              src="/image.png"
              alt="Global Presence justify-left"
              className="w-12 h-12 mb-4"
            />
            <h3 className="text-xl font-semibold text-black">
              Customers First
            </h3>
            <p className="text-gray-600  text-left">
              We prioritize delivering exceptional value through our services
              and solutions.
            </p>
          </div>

          <div className="flex flex-col items-left shadow-2xl transform border transition-transform duration-500 hover:scale-105 hover:shadow-2xlt p-4 bg-blue-50 rounded-lg ">
            <img
              src="/image copy 9.png"
              alt="Quality Assurance"
              className="w-12 h-12 mb-4"
            />
            <h3 className="text-xl font-semibold text-black">Teamwork</h3>
            <p className="text-gray-600 text-left">
              Grow within a supportive and collaborative community.
            </p>
          </div>

          <div className="flex flex-col items-left p-4 shadow-2xl border transform transition-transform duration-500 hover:scale-105 hover:shadow-2xlt bg-blue-50 rounded-lg ">
            <img
              src="/image copy 10.png"
              alt="Wide Range of Products"
              className="w-12 h-12 mb-4"
            />
            <h3 className="text-xl font-semibold text-black">
              Pioneering Spirit
            </h3>
            <p className="text-gray-600 text-left">
              Face challenges with innovation, courage and determination.
            </p>
          </div>

          <div className="flex flex-col items-left p-4 shadow-2xl border transform transition-transform duration-500 hover:scale-105 hover:shadow-2xlt bg-blue-50 rounded-lg ">
            <img
              src="/image copy 8.png"
              alt="Global Logistics Expertise"
              className="w-12 h-12 mb-4"
            />
            <h3 className="text-xl font-semibold text-black">
              Commitment to Excellence
            </h3>
            <p className="text-gray-600 text-left">
              Work with top talent to achieve outstanding results.
            </p>
          </div>

          <div className="flex flex-col items-left p-4 shadow-2xl border transform transition-transform duration-500 hover:scale-105 hover:shadow-2xlt bg-blue-50 rounded-lg ">
            <img
              src="/image copy 5.png"
              alt="Sustainable Practices"
              className="w-12 h-12 mb-4"
            />
            <h3 className="text-xl font-semibold text-black">
              Optimistic Outlook
            </h3>
            <p className="text-gray-600 text-left">
              Stay positive and resilient, even in challenging times.
            </p>
          </div>

          <div className="flex flex-col items-left p-4  shadow-2xl transform border transition-transform duration-500 hover:scale-105 hover:shadow-2xlt bg-blue-50 rounded-lg ">
            <img
              src="/image copy 2.png
 "
              alt="Client-Centric Approach"
              className="w-12 h-12 mb-4"
            />
            <h3 className="text-xl font-semibold text-black">
              Integrity and Transparency
            </h3>
            <p className="text-gray-600 text-left">
              We build trust by keeping our promises with honesty.
            </p>
          </div>
        </div>
      </div>
      <div className="bg-blue-500 xl:py-10 lg:py-10 py-5 rounded-3xl xl:mr-10 xl:ml-10  lg:mr-10 lg:ml-10  mr-5 ml-5 mb-10">
        <div className="text-center xl:text-2xl lg:text-2xl text-white space-y-5">
          <h2 className="text-4xl font-bold">Join Our Team. </h2>
          <p>
            Get in touch with us by sending your resume to RBK Payments Limited.
          </p>
          <a
            href="https://www.linkedin.com/company/rbk-payments-limited/mycompany/verification/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className="bg-white text-blue-500 px-5 py-3 mt-6 rounded-full hover:text-white hover:bg-blue-500 border hover:border-white">
              Interested In
            </button>
          </a>
        </div>
      </div>
    </>
  );
}

export default Career;
