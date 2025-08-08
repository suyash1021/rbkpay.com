import React, { useState, useEffect } from "react";
import { IoLocationSharp } from "react-icons/io5";
import { CgMail, CgProfile } from "react-icons/cg";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Alert from "@/components/Alert";
import "react-phone-input-2/lib/style.css";
import PhoneInput from "react-phone-input-2";
import AOS from "aos";
import "aos/dist/aos.css";

const testimonials = [
  {
    image: "/elaf-global-nobacground.jpg",
    text: "'Exim world has been a game-changer for our import/export business. Their expertise in connecting us with reliable suppliers and buyers worldwide has increased our revenue by 30%. Their team's knowledge and support have been invaluable.'",
    author: "- Bizanjo Khuda Dad (Director)",
    title: " Elaf Global",
  },
  {
    image: "/OSG.png",
    text: "'As a new player in the import/export market, we needed guidance on navigating the complex global trade landscape. Exim world team provided us with invaluable insights and support, helping us establish a strong foothold in the market.'",
    author: " Omkar Gagare (Owner)",
    title: "- OSG International",
  },
  {
    image: "/RUBBEX.png",
    text: "'Exim world resource augmentation services have been a lifesaver for our company. Their team of experts has helped us streamline our import/export operations, reducing costs and increasing efficiency. We couldn't be happier with the results.'",
    author: "- Vinod Kumar Rajput (Director)",
    title: " Rubbex Conveyors",
  },
  {
    image: "/rbkInternational.png",
    text: "'Exim world monthly operational charges are a fraction of what we used to pay for similar services. Their team's expertise and efficiency have saved us thousands of dollars, allowing us to reinvest in our business and drive growth.'",
    author: "- Raviraj Kharmale (Owner)",
    title: " Rbk International",
  },
  {
    image: "/ARB-LOGO.png",
    text: "'We were struggling to find the right investors for our import/export venture. Exim world network and expertise helped us secure funding from a reputable investor. Their professionalism and dedication are unmatched.'",
    author: "- Abasaheb Banger (Director)",
    title: " ARB Impex",
  },
];

const Internationalbankaccount = () => {
  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: "ease-in-out",
      offset: 150,
      once: false,
    });
  }, []);

  const [formData, setFormData] = useState({
    Name: "",
    phone: "",
    email: "",
    companyName: "",
    message: "",
    Products: [],
  });

  const [showAlert, setShowAlert] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [alertMessage, setAlertMessage] = useState("");

  const ProductsList = [
    "Inward Payments",
    "Outward Payments",
    "Supply Chain Funding",
    "Co-lending Platform",
    "Payment Gateway",
    "Lc discounting ",
    "Trade finance ",
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleProductsChange = (e) => {
    const { value, checked } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      Products: checked
        ? [...prevState.Products, value]
        : prevState.Products.filter((products) => products !== value),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate at least one service is selected
    if (formData.Products.length === 0) {
      setErrorMessage("Please select  products.");
      return;
    }

    // Clear error message
    setErrorMessage("");

    // Format services for email
    const formattedProducts = formData.Products.join(", ");

    const data = new FormData();
    data.append("fullName", formData.fullName);
    data.append("email", formData.email);
    data.append("phone", formData.phone);
    data.append("companyName", formData.companyName);
    data.append("products", formattedProducts);
    data.append("message", formData.message);

    fetch("https://rbkpay.in/api/send-email.php", {
      method: "POST",
      body: data,
    })
      .then((response) => response.text())
      .then((result) => {
        setAlertMessage(
          "Thank you for submitting the form. We will get back to you shortly!"
        );
        console.log(result);
        setShowAlert(true);
        setFormData({
          fullName: "",
          phone: "",
          email: "",
          Products: [],
          message: "",
        });
      })
      .catch((error) => {
        console.error("Error:", error);
      });
  };

  const closeAlert = () => {
    setShowAlert(false);
  };

  const [activeSection, setActiveSection] = useState("");
  const handleScroll = () => {
    const sections = document.querySelectorAll("section");
    let scrollPosition = window.scrollY + 150; // Adjust offset for header height

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute("id");

      if (
        scrollPosition >= sectionTop &&
        scrollPosition < sectionTop + sectionHeight
      ) {
        setActiveSection(sectionId);
      }
    });
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      window.scrollTo({
        top: section.offsetTop - 70, // Adjust for header height
        behavior: "smooth",
      });
    }
  };

  const sliderRef = React.useRef(null);

  const settings = {
    dots: true,
    infinite: true,
    pauseOnHover: false,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    arrows: false,
    autoplaySpeed: 3000,
    responsive: [
      {
        breakpoint: 1536,
        settings: {
          slidesToShow: 1,
        },
      },
      {
        breakpoint: 1280,
        settings: {
          slidesToShow: 1,
        },
      },
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 1,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
    appendDots: (dots) => (
      <div>
        <style jsx>{`
          ul {
            display: flex;
            justify-content: center;
            align-items: center;
          }

          li {
            margin: 0 1rem;
          }

          .slick-active h2 {
            background-color: #2b6cb0;
          }

          h2 {
            display: flex;
            justify-content: center;
            align-items: center;
            margin: 0 1rem; /* This ensures some space between the dots */
          }
        `}</style>
        <ul>
          {dots.slice(0, 5).map((dot, index) => (
            <h2
              key={index}
              className={`w-4 h-4 rounded-full ${
                dot.props.className.includes("slick-active")
                  ? "bg-[#FF8064]"
                  : "bg-black"
              }`}
            >
              {dot}
            </h2>
          ))}
        </ul>
      </div>
    ),
    customPaging: () => <div className="w-3 h-3 rounded-full "></div>,
  };
  return (
    <div className="font-sans bg-gradient-to-tr from-[#DFE9FD] via-[#f2f2f4] to-[#DFE9FD] ">
      <header className="fixed top-0 left-0 w-full bg-white  shadow-md z-50">
        <div className="flex overflow-x-auto justify-between items-center p-1.5 px-6  max-w-7xl mx-auto">
          <a href="/">
            <div className=" w-40 py-2">
              <img src="/logo.jpg" />
            </div>
          </a>
          <nav>
            <ul className="flex space-x-4 px-10 ">
              {["home", "about", "services", "Testimonials", "contact"].map(
                (section) => (
                  <li key={section}>
                    <button
                      onClick={() => scrollToSection(section)}
                      className={`capitalize font-medium px-3 py-2 ${
                        activeSection === section
                          ? "text-blue-500 border-b-2 border-blue-500"
                          : "text-gray-700"
                      }`}
                    >
                      {section}
                    </button>
                  </li>
                )
              )}
            </ul>
          </nav>
        </div>
      </header>

      <main className="mt-16">
        <section id="home" className="text-center">
          <img src="freelance.jpg" className="absolute" />
          <div className="relative flex xl:flex-row lg:flex-row flex-col items-center justify-center">
            <div
              data-aos="fade-up"
              className="xl:w-1/2 lg:w-1/2 w-full flex flex-col items-center text-[#0641D7] mt-10"
            >
              <form
                onSubmit={handleSubmit}
                className="w-full xl:w-[900px] lg:w-[500px] bg-white opacity-70  p-6 rounded-3xl shadow-2xl mt-10 "
              >
                <div className="mb-4">
                  <p className="text-4xl font-semibold text-[#0641D7] font-inter">
                    Ready to Transform your <br></br> Cross-Border Payments?
                  </p>
                  <p className="text-lg  text-[#141414] mt-3 font-inter">
                    Talk to our team now to understand <br></br>how RBKPay can
                    help
                  </p>
                  <label
                    htmlFor="Name"
                    className="block text-left font-semibold mt-1 mb-1"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    placeholder="Full Name"
                    value={formData.fullName}
                    onChange={handleChange}
                    className="w-full border border-gray-300 p-2 rounded-lg text-black"
                    required
                  />
                </div>

                <div className="mb-4 w-full">
                  <label
                    htmlFor="phone"
                    className="block text-left font-semibold mb-1"
                  >
                    Phone
                  </label>
                  <PhoneInput
                    country={"ae"}
                    value={formData.phone}
                    onChange={(phone) => setFormData({ ...formData, phone })}
                    inputProps={{
                      name: "phone",
                      required: true,
                      autoFocus: true,
                    }}
                    className="flex text-left text-black"
                    inputStyle={{
                      width: "100%",
                    }}
                  />
                </div>

                <div className="mb-4">
                  <label
                    htmlFor="email"
                    className="block text-left font-semibold mb-1"
                  >
                    Gmail
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Your Email"
                    className="w-full border border-gray-300 p-2 rounded-lg text-black"
                    required
                  />
                </div>

                <div className="mb-4">
                  <label
                    htmlFor="companyName"
                    className="block text-left font-semibold mb-1"
                  >
                    Company Name
                  </label>
                  <input
                    type="companyName"
                    id="companyName"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleChange}
                    placeholder="companyName"
                    className="w-full border border-gray-300 p-2 rounded-lg text-black"
                    required
                  />
                </div>

                <h3 className="text-xl font-semibold mb-4 text-[#0641D7] font-inter">
                  Select Services
                </h3>
                <div className="xl:grid lg:grid grid-cols-3 gap-2 gap-x-4 mb-4">
                  {ProductsList.map((products, index) => (
                    <label
                      key={index}
                      className="flex text-start space-x-2 text-[15px] text-slate-950 font:w-[30%] font-inter"
                    >
                      <input
                        type="checkbox"
                        value={products}
                        checked={formData.Products.includes(products)}
                        onChange={handleProductsChange}
                        className="form-checkbox h-4 w-4"
                      />
                      <span>{products}</span>
                    </label>
                  ))}
                </div>

                {errorMessage && (
                  <p className="text-red-500 mb-4">{errorMessage}</p>
                )}

                <div className="mb-4">
                  <label
                    htmlFor="message"
                    className="block text-left font-semibold mb-1"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Your Message"
                    className="w-full border border-gray-300 p-2 rounded-lg text-black"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-500 text-white p-2 rounded-lg font-bold hover:bg-blue-600"
                >
                  Submit
                </button>
                {showAlert && (
                  <Alert message={alertMessage} onClose={closeAlert} />
                )}
              </form>
            </div>
          </div>
        </section>

        <section id="about" className=" text-black 2xl:px-20 xl:mt-20 lg:mt-20">
          <div className="flex flex-col lg:flex-row  xl:flex-row items-center 2xl:justify-center xl:h-screen lg:h-screen  w-full py-5 xl:px-16 lg:px-16 px-4 xl:space-x-5 lg:space-x-5 md:space-x-5 xl:space-y-0 lg:space-y-0  mf:space-y-0 space-y-5 ">
            <div className="xl:w-1/2 lg:w-1/2 ">
              <h1
                data-aos="fade-up"
                className="text-3xl xl:text-6xl lg:text-6xl md:text-4xl  font-inter font-semibold mb-4 "
              >
                What <strong className="text-blue-600">We Do</strong>
              </h1>
              <h1 className="text-xl font-semibold mb-2 font-inter">
                {" "}
                Experience Hassle-Free International Banking with RBK PAY{" "}
              </h1>
              <p className="font-semibold text-slate-600 mb-2 font-inter">
                {" "}
                RBK PAY simplifies cross-border payments with unmatched features
                tailored for your business{" "}
              </p>
              <ui className="font-inter">
                <li>
                  {" "}
                  <strong>International Payments Made Easy: </strong>Send and
                  receive payments globally without delays.
                </li>
                <li>
                  <strong>Local Multi-Currency Bank Accounts:</strong> Enjoy the
                  convenience of holding and managing funds in multiple
                  currencies.{" "}
                </li>
                <li>
                  <strong>Better Than Banks:</strong> Transparent, fast and
                  secure services designed for your growth.{" "}
                </li>
                <li>
                  <strong>Zero FX Markups:</strong> Competitive foreign exchange
                  rates without extra charges.{" "}
                </li>
                <li>
                  <strong>No Maintenance Fees:</strong> Save more with zero
                  account maintenance costs.{" "}
                </li>
                <li>
                  <strong>No Hidden Charges:</strong> Full transparency in every
                  transaction.{" "}
                </li>
                <li>
                  <strong>Trade Finance Solutions:</strong> Empower your
                  business with expert trade finance services.{" "}
                </li>
              </ui>
              <p className="font-semibold text-slate-600 mt-2 font-inter">
                Choose RBK PAY for smarter, faster and cost-effective
                international banking solutions.{" "}
              </p>
            </div>

            <div className="">
              <img
                src="/gateway.jpg"
                alt="About Us Background"
                className="xl:h-full xl:w-[550px] lg:h-full lg:w-full object-cover rounded-3xl "
              />
            </div>
          </div>
        </section>

        <section
          id="services"
          className="xl:p-8 lg:p-8  p-2  text-center xl:mt-20 lg:mt-20"
        >
          <h2 className="text-3xl xl:text-6xl lg:text-6xl md:text-4xl text-[#0F0F27] font-arimo font-semibold font-inter mb-4  ">
            Our <strong className="text-[#0641D7]">Services </strong>
          </h2>

          <div className="xl:p-8 lg:p-8 xl:px-10 lg:px-10 font-inter">
            <div className="grid grid-cols-1 xl:grid-cols-3 lg:grid-cols-3 md:grid-cols-2 gap-8 text-start">
              {[
                {
                  title: "Inward Payments",
                  description:
                    "Streamline your global transactions with fast, secure inward payments from RBK Payments Ltd, designed to boost your business efficiency.",
                  link: "/contact",
                },
                {
                  title: "Outward Payments",
                  description:
                    "Effortlessly manage global Outward Payments with RBK Payments Ltd’s secure, efficient platform for borderless business growth.",
                  link: "/contact",
                },
                {
                  title: "Co-lending Platform",
                  description:
                    "Explore RBK Payments Ltd's comprehensive Colanding Platform for collaborative financial growth.",
                  link: "/colandingplatform",
                },
                {
                  title: "Supply Chain Funding",
                  description:
                    "Optimize your business operations with Supply Chain Funding solutions from RBK Payments Ltd.",
                  link: "/supplychain",
                },
                {
                  title: "Payment Gateway",
                  description:
                    "Seamless transactions with RBK Payments Ltd’s advanced Payment Gateway services for secure payments.",
                  link: "/paymentgateway ",
                },
              ].map((box, index) => (
                <div
                  data-aos="fade-up"
                  key={index}
                  className="border-2 border-black font-arimo rounded-3xl p-6 xl:h-60 xl:w-full lg:h-60 lg:w-full flex flex-col justify-between"
                >
                  <div>
                    <h3 className="text-xl font-bold mb-3">{box.title}</h3>
                    <p className="text-base">{box.description}</p>
                  </div>
                  <a
                    href={box.link}
                    className="text-lg font-bold text-black-600 hover:text-blue-500"
                  >
                    Learn more →
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="Testimonials"
          className="xl:py-24 lg:py-24 py-10  text-center"
        >
          <h2
            data-aos="fade-up"
            className="xl:text-6xl lg:text-6xl text-3xl md:text-4xl text-[#0F0F27] font-semibold font-inter xl:mb-8 px-0.5"
          >
            Clients are always{" "}
            <strong className="text-[#0641D7]"> Satisfied </strong> With Us
          </h2>
          <div
            data-aos="fade-up"
            className="relative w-full mx-auto p-4 text-blue-950 pt-4 justify-center items-center xl:px-40 lg:px-40 px-10"
            onMouseEnter={() => sliderRef.current.slickPause()}
            onMouseLeave={() => sliderRef.current.slickPlay()}
          >
            <Slider ref={sliderRef} {...settings}>
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center text-center "
                >
                  <img
                    src={testimonial.image}
                    alt={testimonial.title}
                    className=" w-[50%] xl:w-[20%] lg:w-[20%] md:w-[18%]  mx-auto"
                    style={{
                      aspectRatio: "3 / 2",
                      objectFit: "contain",
                    }}
                  />
                  <div className="xl:max-w-full lg:w-max-w-full ">
                    <p className="text-lg mt-4 font-inter">
                      {testimonial.text}
                    </p>
                  </div>
                  <h3 className="text-lg font-semibold text-blue-900 mt-4  font-inter">
                    {testimonial.author}
                  </h3>
                  <h3 className="text-lg font-semibold text-[#FF8064]  mb-3 font-inter">
                    {testimonial.title}
                  </h3>
                </div>
              ))}
            </Slider>
          </div>
        </section>

        <section id="contact" className=" text-center ">
          <h1
            data-aos="fade-up"
            className="xl:text-6xl lg:text-6xl text-3xl font-semibold font-inter "
          >
            {" "}
            Contact <strong className="text-[#0641D7]">Us </strong>
          </h1>
          <div
            data-aos="fade-up"
            className="flex justify-center xl:py-20 lg:py-20 py-10 static xl:px-0 lg:px-0 px-2"
          >
            <div className="space-y-2  xl:text-[18px] lg:text-[18px] text-sm font-inter text-slate-700 border-2 rounded-tr-[90px] rounded-bl-[90px] border-[#FF8064] p-10 flex flex-col  items-center ">
              <div className="xl:flex md:flex md:space-x-10 xl:space-x-32 lg:flex lg:space-x-32 ">
                <div className="flex flex-col space-y-4">
                  <a
                    href="https://www.google.com/maps?q=244+5th+Ave,+New+York,+NY+10001"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    <li className="flex  items-center text-start">
                      <IoLocationSharp className="w-8 h-8 text-blue-500 mr-5" />
                      615-06 Platinum Square Opp. Weikfield IT Park, <br></br>
                      Sakore Nagar, Viman Nagar,
                      <br></br> Pune, Maharashtra 411014.
                    </li>{" "}
                  </a>

                  <li className="flex items-center">
                    <CgProfile className="w-8 h-8 mr-5 text-blue-500" />
                    +91 7499416823
                  </li>
                </div>

                <div className="flex flex-col  space-y-4">
                  <a
                    href="https://www.google.com/maps?q=#1414,+Tamani+Arts+Office,+Business+Bay,+Dubai,+United+Arab+Emirates"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    <li className="flex  items-center text-start ">
                      <IoLocationSharp className="w-8 h-8 text-blue-500 mr-5" />
                      704-07 Maker Chambers - V, <br></br>
                      Nariman Point Mumbai 400 021.
                    </li>
                  </a>

                  <li className="flex items-center">
                    <CgProfile className="w-8 h-8 mr-5 text-blue-500" />
                    +91 7499416823
                  </li>
                </div>
              </div>

              <a href="mailto:info@rbkpay.in" className="hover:underline">
                <li className="flex items-center mt-4">
                  <CgMail className="w-8 h-8 xl:mr-5 lg:mr-5 text-blue-500" />
                  info@rbkpay.in
                </li>
              </a>
            </div>
          </div>

          <div className="  h-96 bg-gradient-to-br from-[#073fd7] to-[#1313c7]">
            <div className="flex justify-evenly ">
              <div className="py-9">
                <img
                  src="/WhiteLogo.png"
                  alt="Logo"
                  className="xl:h-10 lg:h-10 h-8 mb-10"
                />

                <ui className="text-white text-start list-none space-y-2">
                  <a href="/about">
                    {" "}
                    <li> About Us </li>{" "}
                  </a>
                  <hr className="border-white border-dotted pb-2" />
                  <a href="/contact">
                    {" "}
                    <li> Contact Us </li>{" "}
                  </a>
                  <hr className="border-white border-dotted pb-2" />
                  <a href="/use-case">
                    {" "}
                    <li> Use Case</li>{" "}
                  </a>
                  <hr className="border-white border-dotted pb-2" />
                  <a href="/privacypolicy">
                    {" "}
                    <li> Privacy Policy </li>{" "}
                  </a>
                  <hr className="border-white border-dotted pb-2" />
                  <a href="/termservices">
                    {" "}
                    <li> Terms and Conditions </li>{" "}
                  </a>
                  <hr className="border-white border-dotted " />
                </ui>
              </div>

              <div className=" space-y-4 mt-28">
                <li className="flex items-center text-white">
                  <CgProfile className="w-8 h-8 mr-2 text-white" />
                  +91 7499416823
                </li>
                <hr className="border-white border-dotted my-6" />
                <a
                  href="mailto:info@rbkpay.in"
                  className="hover:underline text-white"
                >
                  <li className="flex items-center mt-4">
                    <CgMail className="w-8 h-8 mr-2" />
                    info@rbkpay.in
                  </li>
                  <hr className="border-white border-dotted my-4" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Internationalbankaccount;
