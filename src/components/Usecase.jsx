import React from "react";

function Usecase() {
  return (
    <>
      {/* <div>
        <img className="mt-16 w-full h-full" src="/case-study.png" />
      </div> */}

      <div className="bg-[#ECECEA] md:py-20 py-12 px-8">
        <h2 className="md:text-5xl text-2xl mt-20 font-bold text-center md:mb-20 mb-10">
          Use Case
        </h2>
        <div className="xl:grid lg:grid xl:gap-8 lg:gap-8 space-y-10 md:space-y-0 xl:space-y-0 lg:space-y-0 xl:grid-cols-3 md:grid md:grid-cols-2 md:gap-10 lg:grid-cols-3 xl:px-10 lg:px-10 2xl:px-48">
          <div className="bg-white rounded-lg shadow-md hover:text-blue-500 overflow-hidden transition-transform transform hover:scale-105">
            <a href="/freelancers">
              <img
                src="/Remote-employees.jpg"
                alt="Operational Efficiency"
                className="w-full h-60 object-cover px-2 py-2"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2"> Freelancers</h3>
                <p className="text-blue-500 hover:text-blue-700">
                  {" "}
                  Learn more{" "}
                </p>
              </div>
            </a>
          </div>
          <div className="bg-white rounded-lg shadow-md hover:text-blue-500 overflow-hidden transition-transform transform hover:scale-105">
            <a href="/importers">
              <img
                src="/Import.JPG"
                alt="Risk Mitigation"
                className="w-full h-60 object-cover px-2 py-2 "
              />
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">
                  Import international Trade
                </h3>

                <p className="text-blue-500 hover:text-blue-700">
                  {" "}
                  Learn more{" "}
                </p>
              </div>
            </a>
          </div>
          <div className="bg-white rounded-lg shadow-md hover:text-blue-500 overflow-hidden transition-transform transform hover:scale-105">
            <a href="/export"> 
              <img
                src="/Export.jpg"
                alt="Working Capital Optimization"
                className="w-full h-60 object-cover px-2 py-2"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">
                  Export international Trade
                </h3>
                <p className="text-blue-500 hover:text-blue-700">
                  {" "}
                  Learn more{" "}
                </p>
              </div>
            </a>
          </div>

          <div className="bg-white rounded-lg shadow-md hover:text-blue-500 overflow-hidden transition-transform transform hover:scale-105">
          <a href="/It-companies"> 
            <img
              src="/itcompany.jpg"
              alt="Operational Efficiency"
              className="w-full h-60 object-cover px-2 py-2"
            />
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2"> IT Companies </h3>
              <button className="text-blue-500 hover:text-blue-700">
                Learn more
              </button>
            </div>
            </a>
          </div>

          <div className="bg-white rounded-lg shadow-md hover:text-blue-500 overflow-hidden transition-transform transform hover:scale-105">
          <a href="/consultancy"> 
            <img
              src="/consulting.jpg"
              alt="Operational Efficiency"
              className="w-full h-60 object-cover px-2 py-2"
            />
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2">Consultancy</h3>
              <button className="text-blue-500 hover:text-blue-700">
                Learn more
              </button>
            </div>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

export default Usecase;
