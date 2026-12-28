import Head from "next/head";
import { useEffect, useState, useRef } from "react";
import Footer from "./footer";
import ChatBot from "./ChatBot";

export default function Home() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRefs = useRef([]);
  const [showVideo, setShowVideo] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      { threshold: 0.1 }
    );

    const hiddenElements = document.querySelectorAll(".animation");
    hiddenElements.forEach((el) => observer.observe(el));

    // Cleanup
    return () => {
      hiddenElements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToContacts = () => {
    const contactsSection = document.getElementById("contacts");
    if (contactsSection) {
      contactsSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToSolution = () => {
    const solutionSection = document.getElementById("solution");
    if (solutionSection) {
      solutionSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToKit = () => {
    const kitSection = document.getElementById("kit");
    if (kitSection) {
      kitSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="overflow-x-hidden">
      <Head>
        <title>HEALCONNECT - Remote Health Monitoring System</title>
        <meta
          name="description"
          content="Virtual platform to monitor health anytime and anywhere"
        />
        <link rel="icon" href="data:image/jpeg;base64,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" />
      </Head>

      <main
        className="bg-gray-50 dark:bg-gray-900 transition-colors duration-300"
        style={{
          backgroundImage: "url('/home.png')",
          backgroundSize: "cover",
          WebkitBackgroundSize: "cover",
          backgroundPosition: "center center",
          backgroundRepeat: "no-repeat",
          minHeight: "100vh",
          width: "100vw",
          backgroundAttachment: "fixed"
        }}
      >
        <ChatBot />

        {/* Hero Section */}
        <section className="min-h-screen flex flex-col justify-center relative overflow-hidden">
          {/* Animated background elements */}
          <div className="absolute top-0 left-0 w-full h-full z-0 opacity-10">
            <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-2000"></div>
            <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-yellow-400 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-1000"></div>
            <div className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-pink-400 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-3000"></div>
          </div>

          <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between relative z-10">
            <div className="md:w-1/2 mb-10 md:mb-0 transform transition-all duration-700 ease-out opacity-0 translate-y-10 animate-fade-in-up">
              <div className="flex flex-col justify-center items-center md:items-start">
                <article className="flex flex-col prose lg:prose-xl dark:prose-invert text-center md:text-left">
                  <h1 className="mb-6">
                    HealConnect{" "}
                    <span className="gradient-text bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
                      System
                    </span>
                  </h1>
                  <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                    A revolutionary{" "}
                    <span className="text-yellow-500 font-semibold">virtual</span>{" "}
                    platform to{" "}
                    <span className="text-pink-500 font-semibold">monitor</span>{" "}
                    health anytime and anywhere.
                  </p>
                  <div className="flex gap-4 justify-center md:justify-start">
                    <button
                      onClick={() => window.open('/dashboard-3d', '_blank', 'noopener,noreferrer')}
                      className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 transform hover:-translate-y-1 shadow-lg"
                    >
                      Get Started
                    </button>
                    <button
                      onClick={scrollToSolution}
                      className="border border-blue-500 text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 font-bold py-3 px-6 rounded-lg transition-all duration-300"
                    >
                      Learn More
                    </button>
                  </div>
                </article>
              </div>
            </div>

            <div className="md:w-1/2 flex justify-center transform transition-all duration-700 ease-out opacity-0 translate-y-10 animate-fade-in-up animation-delay-300">
              <div className="relative">
                <div
                  className="w-64 h-64 md:w-80 md:h-80 rounded-full border-8 border-gray-200 dark:border-gray-700 flex items-center justify-center overflow-hidden bg-white shadow-2xl"
                  style={{
                    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
                  }}
                >
                  <img
                    src="dashboard.svg"
                    alt="Health Monitoring Dashboard"
                    className="animate-zoom w-4/5 h-4/5 object-contain"
                  />
                </div>

                {/* Floating decorative elements */}
                <div className="absolute -top-4 -right-4 bg-blue-100 dark:bg-blue-900 p-3 rounded-full shadow-lg animate-float">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6 text-blue-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
                <div className="absolute -bottom-4 -left-4 bg-green-100 dark:bg-green-900 p-3 rounded-full shadow-lg animate-float animation-delay-2000">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6 text-green-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-16 mb-10 animate-bounce">
            <a href="#problem" className="no-underline">
              <div className="inline-flex items-center justify-center bg-gradient-to-r from-red-500 to-orange-500 text-white px-6 py-4 rounded-full text-lg font-semibold shadow-lg transform transition-transform hover:scale-105">
                Today's Healthcare
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 ml-2"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 14l-7 7m0 0l-7-7m7 7V3"
                  />
                </svg>
              </div>
            </a>
          </div>
        </section>

        {/* Problem Section */}
        <section
          id="problem"
          className="py-20 bg-white dark:bg-gray-800 relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-1/2 bg-gray-50 dark:bg-gray-900"></div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-3xl mx-auto text-center animation opacity-0 transform translate-y-10 transition-all duration-700">
              <div className="inline-block bg-gradient-to-r from-green-500 to-teal-500 text-white px-6 py-3 rounded-full text-lg font-bold shadow-lg mb-12">
                Problem
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl">
                <p className="text-xl text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                  Getting real-time health{" "}
                  <span className="text-orange-500 font-semibold animate-pulse">
                    parameters
                  </span>{" "}
                  at no time ensures treatment as quick as possible.
                </p>
                <p className="text-xl text-gray-700 dark:text-gray-300 leading-relaxed">
                  It's not possible to get{" "}
                  <span className="text-blue-500 font-semibold">patients' history</span>{" "}
                  for further handling of treatment as soon as possible.
                </p>
              </div>
              <a
                href="#solution"
                className="inline-flex items-center mt-12 text-blue-500 dark:text-blue-400 font-semibold no-underline transition-transform hover:scale-105"
              >
                How can we solve this?
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 ml-2"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </a>
            </div>
          </div>
        </section>

        {/* Solution Section */}
        <section
          id="solution"
          className="py-20 bg-gray-50 dark:bg-gray-900 relative overflow-hidden"
        >
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center animation opacity-0 transform translate-y-10 transition-all duration-700">
              <div className="inline-block bg-gradient-to-r from-yellow-500 to-amber-500 text-white px-6 py-3 rounded-full text-lg font-bold shadow-lg mb-12">
                Solution
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl mb-12">
                <p className="text-xl text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                  This system will let organizations measure patient{" "}
                  <span className="text-yellow-500 font-semibold">health parameters</span>{" "}
                  and make this data available to doctors remotely{" "}
                  <span className="text-orange-500 font-semibold">anytime anywhere</span>.
                </p>
                <p className="text-xl text-gray-700 dark:text-gray-300 leading-relaxed">
                  This system will let organizations manage their{" "}
                  <span className="text-blue-500 font-semibold">doctors and patients</span>{" "}
                  data while maintaining end-to-end security.
                </p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl">
                <h3 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">
                  How it works
                </h3>
                <div className="flex flex-wrap justify-center gap-6">
                  <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-xl w-64 transform transition-all hover:scale-105">
                    <div className="bg-blue-100 dark:bg-blue-800 w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-8 w-8 text-blue-500"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                        />
                      </svg>
                    </div>
                    <h4 className="font-semibold text-lg mb-2">Secure Monitoring</h4>
                    <p className="text-gray-600 dark:text-gray-400">
                      Real-time health tracking with end-to-end encryption
                    </p>
                  </div>
                  <div className="bg-green-50 dark:bg-green-900/20 p-6 rounded-xl w-64 transform transition-all hover:scale-105">
                    <div className="bg-green-100 dark:bg-green-800 w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-8 w-8 text-green-500"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                        />
                      </svg>
                    </div>
                    <h4 className="font-semibold text-lg mb-2">Historical Data</h4>
                    <p className="text-gray-600 dark:text-gray-400">
                      Access complete patient history for better diagnosis
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Kit Section */}
        <section
          id="kit"
          className="py-20 bg-white dark:bg-gray-800 relative overflow-hidden"
        >
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center animation opacity-0 transform translate-y-10 transition-all duration-700">
              <div className="inline-block bg-gradient-to-r from-blue-500 to-indigo-500 text-white px-6 py-3 rounded-full text-lg font-bold shadow-lg mb-12">
                Our Kit
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl mb-8">
                <p className="text-xl text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                  This system includes a health monitoring Kit which enables
                  doctors to measure{" "}
                  <span className="text-blue-500 font-semibold">
                    body temperature, heart rate and pulse rate
                  </span>{" "}
                  in a single device.
                </p>
                <p className="text-xl text-gray-700 dark:text-gray-300 mb-8 leading-relaxed">
                  The parameters measured using the kit are shown to the
                  appropriate doctor through our platform. Both{" "}
                  <span className="text-green-500 font-semibold">
                    doctors and patients
                  </span>{" "}
                  can monitor the information by visiting the website.
                </p>
                <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-6 mb-8">
                  <img
                    src="/logokit.jpg"
                    alt="Health Monitoring Device"
                    className="mx-auto w-64 h-64 object-contain transform transition-transform hover:scale-105"
                  />
                </div>
                <button
                  onClick={() => window.open('/monitoring-3d', '_blank', 'noopener,noreferrer')}
                  className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-3 px-8 rounded-full transition-all duration-300 transform hover:-translate-y-1 shadow-lg"
                >
                  Learn More About Our Kit
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-blue-500 to-purple-600 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl mb-10 max-w-2xl mx-auto opacity-90">
              Join thousands of healthcare providers using HealConnect to
              improve patient outcomes
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button
                className="bg-white text-blue-600 hover:bg-gray-100 font-bold py-3 px-8 rounded-full transition-all duration-300 transform hover:-translate-y-1 shadow-lg"
                onClick={() => setShowVideo(true)}
              >
                Request a Demo
              </button>
              {showVideo && (
                <div
                  style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '100vw',
                    height: '100vh',
                    background: 'rgba(0,0,0,0.7)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 1000,
                  }}
                  onClick={() => setShowVideo(false)}
                >
                  <div
                    style={{ position: 'relative', background: '#fff', borderRadius: '16px', padding: '24px', boxShadow: '0 8px 32px rgba(0,0,0,0.2)' }}
                    onClick={e => e.stopPropagation()}
                  >
                    <button
                      style={{ position: 'absolute', top: 8, right: 8, background: 'transparent', border: 'none', fontSize: 24, cursor: 'pointer' }}
                      onClick={() => setShowVideo(false)}
                      aria-label="Close"
                    >
                      &times;
                    </button>
                    <video width="560" height="315" controls autoPlay>
                      <source src="videos/videoplayback.mp4" type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  </div>
                </div>
              )}
              <button
                onClick={() =>
                  window.location.href =
                  "mailto:connectheal84@gmail.com?subject=Sales Inquiry&body=Hello HealConnect team, I would like to learn more about your services."
                }
                className="bg-transparent border-2 border-white hover:bg-white/10 font-bold py-3 px-8 rounded-full transition-all duration-300"
              >
                Contact Sales
              </button>
            </div>
          </div>
        </section>

        <Footer />
      </main>

      <style jsx global>{`
        @keyframes zoomInOut {
          0% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.1);
          }
          100% {
            transform: scale(1);
          }
        }
        @keyframes float {
          0% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
          100% {
            transform: translateY(0px);
          }
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-zoom {
          animation: zoomInOut 4s ease-in-out infinite;
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
        }
        .animation-delay-500 {
          animation-delay: 0.5s;
        }
        .animation-delay-1000 {
          animation-delay: 1s;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-3000 {
          animation-delay: 3s;
        }
        .animation {
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.8s ease, transform 0.8s ease;
        }
        .animation.show {
          opacity: 1;
          transform: translateY(0);
        }
        .gradient-text {
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
      `}</style>
    </div>
  );
}
