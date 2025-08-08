import React, { useState } from "react";
import "react-phone-input-2/lib/style.css";
import PhoneInput from "react-phone-input-2";
import Alert from "./Alert";

const PopUpForm = ({ onClose }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    accountType: "",
    message: "",
  });
  const [showAlert, setShowAlert] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("name", formData.name);
    data.append("email", formData.email);
    data.append("phone", formData.phone);
    data.append("accountType", formData.accountType);
    data.append("message", formData.message);
//api
    fetch("https://rbkpay.in/api/submit_popup_form.php", {
      method: "POST",
      body: data,
    })
      .then((response) => response.text())
      .then((result) => {
        console.log(result);
        setShowAlert(true);
      })
      .catch((error) => {
        console.error("Error:", error);
      });
  };

  const closeAlert = () => {
    setShowAlert(false);
    onClose(true);
  };

  return (
    <div className="fixed inset-0 flex justify-center items-center bg-black bg-opacity-50 z-50 px-4 sm:px-5">
      <div className="bg-white p-6 rounded shadow-lg max-h-full w-full max-w-lg sm:max-w-xl md:max-w-2xl lg:max-w-3xl xl:max-w-4xl overflow-y-auto flex flex-col md:flex-row relative mt-7">
        <div className="w-full md:w-1/2 md:pr-4">
          <h2 className="xl:text-2xl text-xl font-bold mb-4">Get Started</h2>
          <div className="mb-8 md:mb-14">
            <button
              onClick={() => onClose(false)}
              className="absolute top-0 right-0 p-2 text-[10px] mt-2 mr-2 text-gray-600 font-bold bg-blue-400 hover:bg-white rounded-lg"
            >
              ✖
            </button>
          </div>
          <ul className="list-none list-inside space-y-6 sm:space-y-8 md:space-y-10">
            <li className="flex items-center">
              <img
                className="h-10 w-10 mr-4"
                src="/account.png"
                alt="account icon"
              />
              Discover how you can save over 50% on fees with RBK Payment's
              business banking platform compared to traditional banks and other
              foreign exchange platforms.
            </li>
            <li className="flex items-center">
              <span className="h-10 w-10 mr-4 bg-[#1193EF] text-center rounded-lg text-white">
                <p className="pt-2">0%</p>
              </span>
              Cross border payments with Zero FX rates
            </li>
            <li className="flex items-center">
              <span className="h-10 w-10 mr-4 bg-[#1193EF] text-center rounded-lg text-white">
                <p className="pt-2">TR</p>
              </span>
              Trade Finance Services
            </li>
            <li className="flex items-center">
              <span className="h-10 w-10 mr-4 bg-[#1193EF] text-center rounded-lg text-white">
                <p className="pt-2">FA</p>
              </span>
              Free FIRA
            </li>
          </ul>
        </div>

        <div className="hidden md:block border-l border-gray-300 mx-4"></div>

        <div className="w-full md:w-1/2 md:pl-4 relative max-h-full">
          <form
            className="space-y-4 sm:space-y-5 mt-4 sm:mt-8 overflow-y-auto max-h-[80vh]"
            onSubmit={handleSubmit}
          >
            <input
              className="w-full p-2 border border-gray-300 rounded"
              type="text"
              placeholder="Enter Your Name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              required
            />
            <input
              className="w-full p-2 border border-gray-300 rounded"
              type="email"
              placeholder="Enter Your Email Address"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
             
              required
            />

            <PhoneInput
              country={"in"}
              value={formData.phone}
              onChange={(value, countryData) => {
                setFormData({ ...formData, phone: value });
              }}
              inputProps={{
                name: "phone",
                required: true,
                autoFocus: true,
              }}
              className="peer"
            />

            <select
              className="w-full p-2 border border-gray-300 rounded"
              value={formData.accountType}
              onChange={(e) =>
                setFormData({ ...formData, accountType: e.target.value })
              }
             
              required
            >
              <option value="">Please Select Account Type</option>
              <option value="personal">Personal</option>
              <option value="business">Business</option>
            </select>
            <textarea
              className="w-full p-2 border border-gray-300 rounded"
              placeholder="Message"
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
             
            />
            <button
              type="submit"
              className="w-full bg-blue-500 hover:bg-white border hover:border-blue-500 hover:text-blue-500 text-white p-2 rounded"
            >
              Submit
            </button>
          </form>
        </div>
      </div>

      {showAlert && (
        <Alert
          message="Thank you for contacting us! Our team will connect with you shortly."
          onClose={closeAlert}
        />
      )}
    </div>
  );
};

export default PopUpForm;
