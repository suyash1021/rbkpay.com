// components/Alert.js

import React from "react";

const Alert = ({ message, onClose }) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-blue-400 text-white rounded-lg shadow-lg p-6 max-w-sm mx-auto">
        <p className="text-center mb-4">{message}</p>
        <button
          onClick={onClose}
          className="bg-white text-blue-500 font-bold px-4 py-2 rounded hover:bg-gray-100 w-full"
        >
          OK
        </button>
      </div>
    </div>
  );
};

export default Alert;
