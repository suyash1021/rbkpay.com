import React, { useRef, useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Transition } from "@headlessui/react";

export default function Blog10() {
  const IntroductionRef = useRef(null);
  const FiverrServicesRef = useRef(null);
  const ChargesRef = useRef(null);
  const KeyFeaturesRef = useRef(null);
  const JourneyGrowthRef = useRef(null);
  const PlanningFinancesRef = useRef(null);
  const FAQRef = useRef(null);

  const [highlightedSection, setHighlightedSection] = useState(null);

  const scrollToSection = (ref, section) => {
    const headerHeight = document.querySelector("header")?.offsetHeight || 0;
    const offsetTop = ref.current.offsetTop - headerHeight;

    window.scrollTo({
      top: offsetTop,
      behavior: "smooth",
    });

    setHighlightedSection(section);
  };

  useEffect(() => {
    if (highlightedSection) {
      const timer = setTimeout(() => {
        setHighlightedSection(null);
      }, 2000); // Remove highlight after 2 seconds

      return () => clearTimeout(timer);
    }
  }, [highlightedSection]);

  const getHighlightStyle = (section) => {
    return highlightedSection === section ? { backgroundColor: "yellow" } : {};
  };

  const sections = [
    {
      title: "1. Is Fiverr worth it for sellers?",
      content: (
        <div>
          <p>
            Yes! Fiverr offers different gig packages (Basic, Standard,
            Premium), providing freelancers with upselling opportunities. It
            eliminates the need for rate negotiations, making it easier to offer
            your services.
          </p>
        </div>
      ),
    },
    {
      title: "2. Which is better, Upwork or Fiverr?",
      content: (
        <div>
          <p>
            For quick, one-off services, Fiverr is ideal. For larger, long-term
            projects, Upwork might be a better platform. It depends on the type
            of work you're seeking.
          </p>
        </div>
      ),
    },
  ];

  const FAQComponent = () => {
    const [openSectionIndex, setOpenSectionIndex] = useState(null);

    const toggleSection = (index) => {
      setOpenSectionIndex(openSectionIndex === index ? null : index);
    };

    return (
      <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-gray-50 to-gray-100 mt-20 mb-20">
        <div className="bg-gradient-to-r from-gray-100 to-gray-200 p-8 rounded-lg shadow-lg w-full max-w-4xl mx-4 sm:mx-6 md:mx-8 lg:mx-10 xl:mx-12 my-10">
          <h2 className="text-4xl font-bold text-center text-blue-500 mb-8">
            General FAQs
          </h2>
          {sections.map((item, index) => (
            <div key={index} className="mb-4">
              <div
                className={`flex justify-between items-center cursor-pointer p-4 rounded-md transition-all ${
                  openSectionIndex === index ? "bg-blue-200" : "bg-white"
                } shadow-md hover:shadow-lg`}
                onClick={() => toggleSection(index)}
              >
                <h3 className="text-xl font-medium text-blue-500">
                  {item.title}
                </h3>
                <span className="text-3xl text-blue-500">
                  {openSectionIndex === index ? "-" : "+"}
                </span>
              </div>
              <Transition
                show={openSectionIndex === index}
                enter="transition-opacity duration-300"
                enterFrom="opacity-0"
                enterTo="opacity-100"
                leave="transition-opacity duration-300"
                leaveFrom="opacity-100"
                leaveTo="opacity-0"
              >
                <div className="p-4 bg-white rounded-md mt-2 shadow-inner">
                  <span className="text-gray-700 text-lg">{item.content}</span>
                </div>
              </Transition>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <>
      <Header />
      <div className="text-left ml-5 mt-20 mb-5 md:mt-20 md:mb-0 md:text-left">
        <a
          href="/"
          className="inline-block w-auto max-w-xs md:w-auto h-5 text-sm md:text-lg lg:text-xl text-black hover:font-bold hover:text-blue-500 rounded-full font-medium py-1 md:py-2 px-2 md:px-4 focus:outline-none focus:shadow-outline"
        >
          ← Home
        </a>
        <span className="mx-2">|</span>
        <a
          href="/blogs"
          className="inline-block w-auto max-w-xs md:w-auto h-5 text-sm md:text-lg lg:text-xl text-black hover:font-bold hover:text-blue-500 rounded-full font-medium py-1 md:py-2 px-2 md:px-4 focus:outline-none focus:shadow-outline"
        >
          Blogs
        </a>
      </div>
      <div className=" font-sans font-bold text-[20px] flex justify-center items-center">
        <h1>News and Blog</h1>
      </div>

      <div className="flex flex-col items-center">
        <h2 className="xl:pt-4 font-sans font-bold xl:text-[35px] text-center text-[22px] xl:ml-32 xl:mr-32 ml-5 mr-5">
          Selling on Fiverr: Important Things Every Freelancer Should Understand
        </h2>
        <img
          src="/Fiver.jpg"
          className="xl:pt-0 xl:w-96 lg:pt-0 lg:w-96 md:pt-0 md:w-96"
        />
      </div>

      <div className="ml-5 pt-10 flex xl:justify-start lg:justify-start md:justify-start justify-center xl:ml-32">
        <ul className="space-y-2 list-decimal list-inside">
          <li
            className="cursor-pointer text-blue-500 hover:translate-x-2 transform transition-transform duration-300"
            onClick={() => scrollToSection(IntroductionRef, "Introduction")}
          >
            Introduction
          </li>
          <li
            className="cursor-pointer text-blue-500 hover:translate-x-2 transform transition-transform duration-300"
            onClick={() => scrollToSection(FiverrServicesRef, "FiverrServices")}
          >
            Fiverr Services
          </li>
          <li
            className="cursor-pointer text-blue-500 hover:translate-x-2 transform transition-transform duration-300"
            onClick={() => scrollToSection(ChargesRef, "Charges")}
          >
            How Much Does Fiverr Charge Sellers?
          </li>
          <li
            className="cursor-pointer text-blue-500 hover:translate-x-2 transform transition-transform duration-300"
            onClick={() => scrollToSection(KeyFeaturesRef, "KeyFeatures")}
          >
            Fiverr's Key Features
          </li>
          <li
            className="cursor-pointer text-blue-500 hover:translate-x-2 transform transition-transform duration-300"
            onClick={() => scrollToSection(JourneyGrowthRef, "JourneyGrowth")}
          >
            Fiverr's Journey and Growth
          </li>
          <li
            className="cursor-pointer text-blue-500 hover:translate-x-2 transform transition-transform duration-300"
            onClick={() =>
              scrollToSection(PlanningFinancesRef, "PlanningFinances")
            }
          >
            Planning Your Finances on Fiverr
          </li>
          <li
            className="cursor-pointer text-blue-500 hover:translate-x-2 transform transition-transform duration-300"
            onClick={() => scrollToSection(FAQRef, "FAQ")}
          >
            Frequently Asked Questions (FAQs)
          </li>
        </ul>
      </div>

      <div className="xl:ml-20 xl:mr-20 ml-5 mr-5 pt-10 flex flex-col space-y-4">
        <div ref={IntroductionRef}>
          <h1 className="font-bold text-[20px]">
            <span style={getHighlightStyle("Introduction")}>Introduction</span>
          </h1>
          <p className="pt-3">
            Looking for maximum flexibility and a platform to reach clients?
            Fiverr could be the solution! Fiverr connects freelancers with
            businesses in need of digital services. Whether it’s graphic design,
            content writing, web development or digital marketing, Fiverr
            offers a wide range of opportunities. But how much does Fiverr
            charge sellers? Understanding the platform's fees is essential to
            managing costs, maximizing profits and pricing your services
            competitively.
          </p>
        </div>

        <div ref={FiverrServicesRef}>
          <h1 className="font-bold text-[20px]">
            <span style={getHighlightStyle("FiverrServices")}>
              Fiverr Services
            </span>
          </h1>
          <div>
            <h2 className="font-bold mt-5">Offering Your Services on Fiverr</h2>
            <p>
              Fiverr allows freelancers to offer a wide range of services across
              numerous categories, making it an ideal platform for many digital
              professionals. Some of the key service areas include:
            </p>
            <ol className="list-decimal space-y-3 mt-5 pl-5">
              <li>
                <strong>Graphic Design</strong>
                <ul className="list-disc pl-5">
                  <li>
                    Logo design, illustrations, web design, packaging design,
                    business cards and branding materials.
                  </li>
                  <li>
                    Specialized services like 3D modeling, t-shirt designs and
                    book covers.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Writing & Translation</strong>
                <ul className="list-disc pl-5">
                  <li>
                    Content writing, blog posts, copywriting, proofreading and
                    editing.
                  </li>
                  <li>
                    Niche writing services such as resume writing, technical
                    writing, scriptwriting and grant writing.
                  </li>
                  <li>
                    Translation services for multiple languages and localization
                    for websites and apps.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Digital Marketing</strong>
                <ul className="list-disc pl-5">
                  <li>
                    SEO (Search Engine Optimization), social media marketing,
                    email marketing and PPC (Pay-Per-Click) campaigns.
                  </li>
                  <li>
                    Content strategy, influencer marketing and growth hacking.
                  </li>
                  <li>
                    Niche marketing services like crowdfunding, affiliate
                    marketing and podcast promotion.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Programming & Tech</strong>
                <ul className="list-disc pl-5">
                  <li>
                    Web development (front-end, back-end, full-stack), app
                    development and custom software solutions.
                  </li>
                  <li>IT support, database management and cybersecurity.</li>
                  <li>
                    Niche services like blockchain development, AI integration,
                    and IoT (Internet of Things) programming.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Video & Animation</strong>
                <ul className="list-disc pl-5">
                  <li>
                    Video editing, animation, whiteboard explainer videos and
                    motion graphics.
                  </li>
                  <li>
                    3D animation, VFX (Visual Effects), video intros and outros,
                    and promotional videos.
                  </li>
                  <li>
                    Niche services such as stop-motion animation, video ads and
                    AR/VR (Augmented Reality/Virtual Reality) content creation.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Music & Audio</strong>
                <ul className="list-disc pl-5">
                  <li>Music composition, songwriting and jingle creation.</li>
                  <li>
                    Audio editing, mixing and mastering, voiceovers and podcast
                    editing.
                  </li>
                  <li>
                    Specialized services like sound design, audio restoration,
                    and production of royalty-free music tracks.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Business</strong>
                <ul className="list-disc pl-5">
                  <li>
                    Business consulting, financial planning, business plan
                    writing and market research.
                  </li>
                  <li>
                    Virtual assistants for administrative support, project
                    management and data entry.
                  </li>
                  <li>
                    HR consulting, business naming services, legal consulting,
                    and tax preparation.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Lifestyle</strong>
                <ul className="list-disc pl-5">
                  <li>Health, fitness and wellness coaching.</li>
                  <li>
                    Personal stylists, travel planners and relationship advice.
                  </li>
                  <li>
                    Spiritual guidance, tarot readings and astrology services.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Photography</strong>
                <ul className="list-disc pl-5">
                  <li>
                    Product photography, lifestyle photography and event
                    photography.
                  </li>
                  <li>
                    Image retouching, background removal and photo restoration.
                  </li>
                  <li>
                    Services for 360-degree photography and drone photography.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Data</strong>
                <ul className="list-disc pl-5">
                  <li>Data entry, data processing and data analysis.</li>
                  <li>
                    Market research, lead generation and CRM (Customer
                    Relationship Management) setup.
                  </li>
                  <li>
                    Specialized services like machine learning models, data
                    visualization and big data management.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Gaming</strong>
                <ul className="list-disc pl-5">
                  <li>
                    Game design, character modeling and 2D/3D animation for
                    games.
                  </li>
                  <li>
                    Game development (mobile, desktop and console platforms).
                  </li>
                  <li>
                    Specialized services such as game testing, UI/UX design for
                    gaming and virtual asset creation for games.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Architecture & Interior Design</strong>
                <ul className="list-disc pl-5">
                  <li>
                    Architectural visualization, 3D modeling for buildings and
                    blueprint drafting.
                  </li>
                  <li>
                    Interior design consultations, 3D rendering for interiors,
                    and space planning.
                  </li>
                  <li>
                    Landscape design, urban planning and virtual staging for
                    real estate.
                  </li>
                </ul>
              </li>
              <li>
                <strong>NFT & Crypto Services</strong>
                <ul className="list-disc pl-5">
                  <li>
                    NFT (Non-Fungible Token) creation, smart contract
                    development and blockchain consulting.
                  </li>
                  <li>
                    NFT art design, minting services and promotional strategies
                    for NFT projects.
                  </li>
                  <li>
                    Cryptocurrency advisory, ICO (Initial Coin Offering)
                    marketing and tokenomics consulting.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Education & Coaching</strong>
                <ul className="list-disc pl-5">
                  <li>
                    Online tutoring, test preparation and language lessons.
                  </li>
                  <li>
                    Life coaching, career coaching and business mentorship.
                  </li>
                  <li>
                    Niche education services like e-learning content development
                    and course creation.
                  </li>
                </ul>
              </li>
              <a>
                These additional categories offer freelancers even more
                opportunities to showcase their talents and attract clients. No
                matter your skill set, Fiverr provides a broad spectrum of
                services that can cater to almost any business need!
              </a>
            </ol>
          </div>
        </div>

        <div ref={ChargesRef}>
          <h1 className="font-bold text-[20px]">
            <span style={getHighlightStyle("Charges")}>
              How Much Does Fiverr Charge Sellers?
            </span>
          </h1>
          <p>
            Fiverr charges sellers a service fee ranging from 5% to 20% of the
            total order value. Here's how it works:
          </p>
          <ul className="list-disc space-y-3 pl-5">
            <li>
              <strong>Orders up to $500:</strong> Fiverr takes a 20% commission.
            </li>
            <li>
              <strong>Orders exceeding $500:</strong> Fiverr charges an
              additional 5% commission on the portion above $500.
            </li>
          </ul>
          <p>For example, if you sell a gig for $1,000, Fiverr will charge:</p>
          <ul className="list-disc pl-5">
            <li>$100 (20%) for the first $500.</li>
            <li>$25 (5%) for the remaining $500.</li>
          </ul>
          <p>
            Additionally, Fiverr charges withdrawal fees, depending on your
            payment method. These fees can add up, so it's important to manage
            your pricing to maintain profitability.
          </p>
        </div>

        <div ref={KeyFeaturesRef}>
          <h1 className="font-bold text-[20px]">
            <span style={getHighlightStyle("KeyFeatures")}>
              Fiverr's Key Features
            </span>
          </h1>
          <p>
            Fiverr is known for continuously innovating and enhancing its
            platform with features like:
          </p>
          <ul className="list-disc space-y-3 pl-5">
            <li>
              <strong>User-Friendly Interface:</strong> Making it easy for
              freelancers and clients to connect.
            </li>
            <li>
              <strong>Technology & Tools:</strong> Integrating AI and automation
              to streamline workflows. For example, the{" "}
              <a href="https://www.fiverr.com/logo-maker">Fiverr Logo Maker</a>{" "}
              and{" "}
              <a href="https://www.fiverr.com/categories/music-audio/ai-auditions">
                AI Auditions
              </a>{" "}
              help freelancers offer services more efficiently.
            </li>
            <li>
              <strong>Community Support:</strong> Fiverr fosters a strong
              community of freelancers, providing resources and forums to help
              sellers grow.
            </li>
            <li>
              <strong>Trust & Safety:</strong> Fiverr updates its policies
              regularly to ensure safe transactions.
            </li>
            <li>
              <strong>Global Expansion:</strong> Fiverr has expanded into new
              markets, offering services in multiple languages like French and
              Spanish.
            </li>
          </ul>
        </div>

        <div ref={JourneyGrowthRef}>
          <h1 className="font-bold text-[20px]">
            <span style={getHighlightStyle("JourneyGrowth")}>
              Fiverr's Journey and Growth
            </span>
          </h1>
          {/* Fiverr's Journey and Growth content */}
          <p>
            Fiverr began in 2010 with the concept of offering quick, affordable
            digital services known as "gigs." Initially, all services were
            priced at $5, but the platform has since evolved, offering 300+
            service categories by 2019 and 600+ categories by 2022, including AI
            services.
          </p>
          <p>
            Fiverr has introduced specialized services like Fiverr Pro, Fiverr
            Certified Fiverr Enterprise to cater to different business needs.
            The Seller Plus program offers premium services for freelancers,
            helping them scale their offerings.
          </p>
        </div>

        <div ref={PlanningFinancesRef}>
          <h1 className="font-bold text-[20px]">
            <span style={getHighlightStyle("PlanningFinances")}>
              Planning Your Finances on Fiverr
            </span>
          </h1>
          {/* Planning Your Finances on Fiverr content */}
          <p>
            Understanding Fiverr's fee structure is crucial for managing your
            business finances and setting competitive prices. With Fiverr's
            global reach, you can access a diverse clientele, but you need to be
            strategic about how you handle your earnings and fees.
          </p>
          <p>
            If you're considering expanding globally, RBK Pay can help. RBK Pay
            enables freelancers and businesses to receive international payments
            in multiple currencies within 24 hours—much faster than traditional
            banking methods. This helps freelancers maintain cash flow while
            working with international clients.
          </p>
        </div>

        <div ref={FAQRef}>
          <h1 className="font-bold text-[20px]">
            <span style={getHighlightStyle("FAQ")}>
              Frequently Asked Questions (FAQs)
            </span>
          </h1>
          <FAQComponent />
        </div>
      </div>

      <Footer />
    </>
  );
}
