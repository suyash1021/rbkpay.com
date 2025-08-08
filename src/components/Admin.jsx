import { useState,useEffect} from "react";
import "animate.css";

const Admin = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("email_inquiry");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    const adminCredentials = {
      username: "admin@rbkpay",
      password: "Rbkpay@124",
    };

    if (
      username !== adminCredentials.username &&
      password !== adminCredentials.password
    ) {
      setError("Invalid username or password.");
    } else if (username !== adminCredentials.username) {
      setError("Invalid username.");
    } else if (password !== adminCredentials.password) {
      setError("Invalid password.");
    } else {
      setIsAuthenticated(true);
      fetchEmailInquiry();
    }
  };

  const fetchEmailInquiry = async () => {
    setLoading(true);
    try {
      const res = await fetch("https://rbkpay.in/api/getPopupData.php");
      const data = await res.json();
      setRecords(data);
      setActiveTab("email_inquiry");
    } catch (error) {
      console.error("Error fetching email inquiry data:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchContactInquiry = async () => {
    setLoading(true);
    try {
      const res = await fetch("https://www.rbkpay.in/api/getData.php");
      const data = await res.json();
      setRecords(data);
      setActiveTab("contact_inquiry");
    } catch (error) {
      console.error("Error fetching contact inquiry data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Disable right-click
    document.addEventListener("contextmenu", (e) => e.preventDefault());

    // Optional: Remove the event listener on cleanup
    return () => {
      document.removeEventListener("contextmenu", (e) => e.preventDefault());
    };
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-500 via-blue-900 to-blue-600">
      {!isAuthenticated ? (
        <div
          className="bg-white shadow-lg rounded-lg p-8 max-w-md w-full animate__animated animate__zoomIn"
          style={{ animationDuration: "5s" }}
        >
          <div className="w-40">
            {" "}
            <img src="logo.jpg" className="ml-28" />{" "}
          </div>

          <h2 className="text-3xl font-bold text-center text-blue-500 mb-6 mt-2">
            Admin Login
          </h2>
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700">
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="mt-1 p-3 w-full border border-gray-300 rounded-lg "
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="mt-1 p-3 w-full border border-gray-300 rounded-lg "
              />
            </div>
            {error && (
              <p className="text-red-600 text-sm text-center">{error}</p>
            )}
            <button
              type="submit"
              className="w-full bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-600 transition duration-300"
            >
              Login
            </button>
          </form>
        </div>
      ) : (
        <div className="bg-white w-full max-w-7xl">
          <h2 className="text-3xl font-bold text-center text-gray-800 py-6">
            RbkPay Admin Panel
          </h2>
          <div className="flex justify-evenly mb-6">
            <button
              onClick={fetchEmailInquiry}
              className={`px-4 py-2 rounded-lg mx-2 ${
                activeTab === "email_inquiry"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 text-gray-700"
              }`}
            >
              Email Inquiry
            </button>
            <button
              onClick={fetchContactInquiry}
              className={`px-4 py-2 rounded-lg mx-2 ${
                activeTab === "contact_inquiry"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 text-gray-700"
              }`}
            >
              Contact Inquiry
            </button>

            <button
              onClick={() => setIsAuthenticated(false)}
              className="bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-700"
            >
              <img src="logout.gif" className="w-9 h-8" />
              <p className="text-[12px] font-inter font-semibold text-white">
                logout
              </p>
            </button>
          </div>
          {loading ? (
            <div className="flex justify-center py-10">
              <div className="loader ease-linear rounded-full border-8 border-t-8 border-gray-200 h-32 w-32"></div>
            </div>
          ) : (
            <div className="overflow-x-auto px-3">
              <table className="min-w-full bg-white border border-gray-200">
                <thead>
                  <tr className="bg-gray-100 text-gray-600 text-base leading-normal border-b-2">
                    <th className="py-3 px-6 text-left">No.</th>
                    {activeTab === "email_inquiry" ? (
                      <>
                        <th className="py-3 px-6 text-left">Name</th>
                        <th className="py-3 px-6 text-left">Email</th>
                        <th className="py-3 px-6 text-left">Phone</th>
                        <th className="py-3 px-6 text-left">Account Type</th>
                        <th className="py-3 px-6 text-left">Message</th>
                        <th className="py-3 px-6 text-left">Date</th>
                      </>
                    ) : (
                      <>
                        <th className="py-3 px-6 text-left">Full Name</th>
                        <th className="py-3 px-6 text-left">Email</th>
                        <th className="py-3 px-6 text-left">Phone</th>
                        <th className="py-3 px-6 text-left">Company Name</th>
                        <th className="py-3 px-6 text-left">Products</th>
                        <th className="py-3 px-6 text-left">Message</th>
                        <th className="py-3 px-6 text-left">Date</th>
                      </>
                    )}
                  </tr>
                </thead>
                <tbody className="text-gray-600 text-sm font-light">
                  {records.length > 0 ? (
                    records.map((record, index) => (
                      <tr
                        key={index}
                        className="border-b border-gray-200 hover:bg-gray-100"
                      >
                        <td className="py-3 px-6">{index + 1}</td>
                        {activeTab === "email_inquiry" ? (
                          <>
                            <td className="py-3 px-6">{record.name}</td>
                            <td className="py-3 px-6">{record.email}</td>
                            <td className="py-3 px-6">{record.phone}</td>
                            <td className="py-3 px-6">{record.accountType}</td>
                            <td className="py-3 px-6">{record.message}</td>
                            <td className="py-3 px-6">
                              {new Date(record.datetime).toLocaleString()}
                            </td>
                          </>
                        ) : (
                          <>
                            <td className="py-3 px-6">{record.fullName}</td>
                            <td className="py-3 px-6">{record.email}</td>
                            <td className="py-3 px-6">{record.phone}</td>
                            <td className="py-3 px-6">{record.companyName}</td>
                            <td className="py-3 px-6">{record.products}</td>
                            <td className="py-3 px-6">{record.message}</td>
                            <td className="py-3 px-6">
                              {new Date(record.datetime).toLocaleString()}
                            </td>
                          </>
                        )}
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan={6}
                        className="py-3 px-6 text-center text-gray-500"
                      >
                        No records found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Admin;
