import React from "react";
import "./work.css";
import ThankYou from "../../Components/Thankyou/ThankYou";
const Work = () => {
  return (
    <>
      <section class="faqs-wrapper flex justify-center w-full text-white">
        <div class="div-wrap lg:w-4/5 md:w-4/5 w-11/12 xs:w-ninetyFive">
          <div class="container">
            <div className="position-relative work-head flex lg:flex-row md:flex-row flex-col  justify-between lg:py-8 md:py-4 py-4 px-[calc(0.8rem+1px)] min-[641px]:px-[calc(2.5rem+1px)] lg:text-3xl md:text-xl text-xl">
              <p className="position-absolute  font-russo leading-8 font-bold uppercase tracking-wider ">
                <span>Work </span>
                <br />
                <br /> Experience
              </p>
              {/* <p className='font-russo leading-8 font-light uppercase'>Years of experience → 1.5</p> */}
            </div>
            <div class="accordions">
              <details>
                <summary>
                  <div className="flex flex-col gap-2 py-4">
                    <span className="font-roboto lg:text-2xl md:text-xl text-lg font-light uppercase whitespace-nowrap">
                      Ericsson
                    </span>
                    <span className="text-grey font-syne uppercase lining-nums lg:text-xl md:text-lg text-md font-normal">
                      Software Engineer · Jan 2025 – Present
                    </span>
                  </div>
                  <div className="py-6">
                    <svg
                      width="50"
                      height="50"
                      viewBox="0 0 50 50"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle
                        cx="25"
                        cy="25"
                        r="24"
                        stroke="#C8C8C8"
                        stroke-width="2"
                      />
                      <path
                        id="horizontal"
                        d="M23.625 25.8125L19.125 25.8125C18.8432 25.8125 18.573 25.7006 18.3737 25.5013C18.1744 25.302 18.0625 25.0318 18.0625 24.75C18.0625 24.4682 18.1744 24.198 18.3737 23.9987C18.573 23.7994 18.8432 23.6875 19.125 23.6875L23.625 23.6875L25.8095 23.6875L30.375 23.6875C30.6568 23.6875 30.927 23.7994 31.1263 23.9987C31.3256 24.198 31.4375 24.4682 31.4375 24.75C31.4375 25.0318 31.3256 25.302 31.1263 25.5013C30.927 25.7006 30.6568 25.8125 30.375 25.8125L23.625 25.8125Z"
                        fill="white"
                        stroke="#fff"
                        stroke-width="0.125"
                      />
                      <path
                        id="vertical"
                        d="M23.6875 23.625L23.6875 19.125C23.6875 18.8432 23.7994 18.573 23.9987 18.3737C24.1979 18.1744 24.4682 18.0625 24.75 18.0625C25.0318 18.0625 25.302 18.1744 25.5013 18.3737C25.7005 18.573 25.8125 18.8432 25.8125 19.125L25.8125 22.4693L25.8125 23.625L25.8125 25.8135L25.8125 30.375C25.8125 30.6568 25.7005 30.927 25.5013 31.1263C25.302 31.3256 25.0318 31.4375 24.75 31.4375C24.4682 31.4375 24.1979 31.3256 23.9987 31.1263C23.7994 30.927 23.6875 30.6568 23.6875 30.375L23.6875 25.8135L23.6875 24.7193L23.6875 23.625Z"
                        fill="white"
                        stroke="#fff"
                        stroke-width="0.125"
                      />
                    </svg>
                  </div>
                </summary>
                <div className="work-desc font-roboto text-xl font-light">
                  <p>
                    - Developed and maintained end-to-end MERN stack
                    applications using React.js, Node.js, Express.js, MongoDB,
                    and MySQL for enterprise use cases.
                  </p>
                  <p>
                    - Built scalable REST APIs, responsive user interfaces,
                    authentication workflows, and database integrations while
                    ensuring application performance and reliability.
                  </p>
                  <p>
                    - Designed and developed AI-powered agents using LangGraph
                    and Large Language Models (LLMs) to automate business
                    processes and developer workflows.
                  </p>
                  <p>
                    - Built and integrated MCP (Model Context Protocol) servers
                    and tools using FastMCP, enabling AI agents to securely
                    interact with enterprise systems.
                  </p>
                  <p>
                    - Developed reusable AI skills and tool ecosystems to
                    improve agent capabilities, maintainability, and
                    scalability.
                  </p>
                  <p>
                    - Implemented browser automation workflows including
                    navigation, form filling, data extraction, and end-to-end
                    task execution.
                  </p>
                  <p>
                    - Developed and maintained automated testing frameworks
                    using Playwright, improving software quality and reducing
                    manual testing efforts.
                  </p>
                  <p>
                    - Built Jira-integrated AI agents capable of retrieving
                    tickets, summarizing issues, and automating project
                    management workflows.
                  </p>
                </div>
              </details>
              <details>
                <summary>
                  <div className="flex flex-col gap-2 py-4">
                    <span className="font-roboto lg:text-2xl md:text-xl text-lg font-light uppercase">
                      OneThing Design
                    </span>
                    <span className="text-grey font-syne uppercase lining-nums lg:text-xl md:text-lg text-md  font-normal">
                      Full Stack Developer · Jan 2023 – Dec 2024
                    </span>
                  </div>
                  <div className="py-6">
                    <svg
                      width="50"
                      height="50"
                      viewBox="0 0 50 50"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle
                        cx="25"
                        cy="25"
                        r="24"
                        stroke="#C8C8C8"
                        stroke-width="2"
                      />
                      <path
                        id="horizontal"
                        d="M23.625 25.8125L19.125 25.8125C18.8432 25.8125 18.573 25.7006 18.3737 25.5013C18.1744 25.302 18.0625 25.0318 18.0625 24.75C18.0625 24.4682 18.1744 24.198 18.3737 23.9987C18.573 23.7994 18.8432 23.6875 19.125 23.6875L23.625 23.6875L25.8095 23.6875L30.375 23.6875C30.6568 23.6875 30.927 23.7994 31.1263 23.9987C31.3256 24.198 31.4375 24.4682 31.4375 24.75C31.4375 25.0318 31.3256 25.302 31.1263 25.5013C30.927 25.7006 30.6568 25.8125 30.375 25.8125L23.625 25.8125Z"
                        fill="white"
                        stroke="#fff"
                        stroke-width="0.125"
                      />
                      <path
                        id="vertical"
                        d="M23.6875 23.625L23.6875 19.125C23.6875 18.8432 23.7994 18.573 23.9987 18.3737C24.1979 18.1744 24.4682 18.0625 24.75 18.0625C25.0318 18.0625 25.302 18.1744 25.5013 18.3737C25.7005 18.573 25.8125 18.8432 25.8125 19.125L25.8125 22.4693L25.8125 23.625L25.8125 25.8135L25.8125 30.375C25.8125 30.6568 25.7005 30.927 25.5013 31.1263C25.302 31.3256 25.0318 31.4375 24.75 31.4375C24.4682 31.4375 24.1979 31.3256 23.9987 31.1263C23.7994 30.927 23.6875 30.6568 23.6875 30.375L23.6875 25.8135L23.6875 24.7193L23.6875 23.625Z"
                        fill="white"
                        stroke="#fff"
                        stroke-width="0.125"
                      />
                    </svg>
                  </div>
                </summary>
                <div className="work-desc font-roboto text-xl font-light">
                  <p>
                    - Spearheaded the development of the{" "}
                    <a
                      href="https://indiaai.gov.in/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline"
                    >
                      INDIAai
                    </a>{" "}
                    government platform, managing real-time news, articles,
                    publications, and content-rich user experiences.
                  </p>
                  <p>
                    - Developed and maintained scalable full-stack applications
                    using React.js, Next.js, Node.js, and modern frontend
                    technologies.
                  </p>
                  <p>
                    - Directed the development of the TVS-X website, delivering
                    highly interactive and visually engaging user experiences
                    through advanced animation techniques.
                  </p>
                  <p>
                    - Leveraged GSAP, AOS, and Cuberto Cursor libraries to
                    create immersive animations and improve user engagement.
                  </p>
                  <p>
                    - Implemented SEO best practices, improving website
                    visibility, accessibility, and search engine rankings.
                  </p>
                  <p>
                    - Optimized application performance and responsiveness
                    across devices, enhancing user retention and overall user
                    satisfaction.
                  </p>
                  <p>
                    - Collaborated with stakeholders during planning, design,
                    and requirement-gathering phases to deliver user-centric
                    product features.
                  </p>
                  <p>
                    - Developed responsive interfaces and reusable UI components
                    while maintaining high standards of design consistency and
                    accessibility.
                  </p>
                </div>
              </details>
              <details>
                <summary>
                  <div className="flex flex-col gap-2 py-4">
                    <span className="font-roboto lg:text-2xl md:text-xl text-lg font-light uppercase">
                      Sipnotech Solutions
                    </span>
                    <span className="text-grey font-syne uppercase lining-nums lg:text-xl md:text-lg text-md font-normal">
                      Full Stack Developer · Jan 2022 – Jan 2023
                    </span>
                  </div>
                  <div className="py-6">
                    <svg
                      width="50"
                      height="50"
                      viewBox="0 0 50 50"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle
                        cx="25"
                        cy="25"
                        r="24"
                        stroke="#C8C8C8"
                        stroke-width="2"
                      />
                      <path
                        id="horizontal"
                        d="M23.625 25.8125L19.125 25.8125C18.8432 25.8125 18.573 25.7006 18.3737 25.5013C18.1744 25.302 18.0625 25.0318 18.0625 24.75C18.0625 24.4682 18.1744 24.198 18.3737 23.9987C18.573 23.7994 18.8432 23.6875 19.125 23.6875L23.625 23.6875L25.8095 23.6875L30.375 23.6875C30.6568 23.6875 30.927 23.7994 31.1263 23.9987C31.3256 24.198 31.4375 24.4682 31.4375 24.75C31.4375 25.0318 31.3256 25.302 31.1263 25.5013C30.927 25.7006 30.6568 25.8125 30.375 25.8125L23.625 25.8125Z"
                        fill="white"
                        stroke="#fff"
                        stroke-width="0.125"
                      />
                      <path
                        id="vertical"
                        d="M23.6875 23.625L23.6875 19.125C23.6875 18.8432 23.7994 18.573 23.9987 18.3737C24.1979 18.1744 24.4682 18.0625 24.75 18.0625C25.0318 18.0625 25.302 18.1744 25.5013 18.3737C25.7005 18.573 25.8125 18.8432 25.8125 19.125L25.8125 22.4693L25.8125 23.625L25.8125 25.8135L25.8125 30.375C25.8125 30.6568 25.7005 30.927 25.5013 31.1263C25.302 31.3256 25.0318 31.4375 24.75 31.4375C24.4682 31.4375 24.1979 31.3256 23.9987 31.1263C23.7994 30.927 23.6875 30.6568 23.6875 30.375L23.6875 25.8135L23.6875 24.7193L23.6875 23.625Z"
                        fill="white"
                        stroke="#fff"
                        stroke-width="0.125"
                      />
                    </svg>
                  </div>
                </summary>
                <div className="work-desc font-roboto text-xl font-light">
                  <p>
                    - Developed scalable web applications using React.js,
                    Next.js, Node.js, and modern JavaScript technologies.
                  </p>
                  <p>
                    - Leveraged React's component-based architecture to build
                    reusable UI components, improving development efficiency and
                    maintainability.
                  </p>
                  <p>
                    - Designed and implemented responsive user interfaces using
                    Tailwind CSS while adhering to modern design principles.
                  </p>
                  <p>
                    - Led development of a property management platform
                    featuring property listings, advanced filtering, and
                    immersive 3D property viewing experiences.
                  </p>
                  <p>
                    - Integrated Firebase Authentication and Realtime Database
                    to support secure authentication and real-time application
                    functionality.
                  </p>
                  <p>
                    - Designed and developed REST APIs to facilitate seamless
                    communication between frontend and backend systems.
                  </p>
                </div>
              </details>
            </div>
          </div>
        </div>
      </section>
      <ThankYou />
    </>
  );
};

export default Work;
