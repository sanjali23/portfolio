import React from "react";
import propertyApp from "../../assets/prop.png";
import browserAssistant from "../../assets/projects/browser-assistant.svg";
import jiraAgent from "../../assets/projects/jira-agent.svg";
import mcpEcosystem from "../../assets/projects/mcp-ecosystem.svg";
import indiaaiPortal from "../../assets/projects/indiaai-portal.svg";
import tvsxMotion from "../../assets/projects/tvsx-motion.svg";
import "./projects.css";

// Projects in resume order; shown 2 per row on large screens.
const projects = [
  {
    title: "AI-Powered Browser Assistant",
    tech: "Playwright · LLMs · Node.js",
    image: browserAssistant,
    alt: "Illustration of a browser being driven by an AI chat prompt",
    description:
      "A natural language browser automation system that lets users interact with web applications through prompts. LLMs are integrated with Playwright to perform autonomous web navigation, form filling, data extraction, and workflow execution, with reusable automation workflows that reduce manual effort and improve operational efficiency.",
  },
  {
    title: "Jira AI Agent",
    tech: "LangGraph · LLMs · APIs",
    image: jiraAgent,
    alt: "Illustration of a kanban board with an AI agent summarizing a ticket",
    description:
      "An AI-powered agent integrated with Jira for ticket retrieval, issue summarization, and workflow automation. Tool-calling capabilities allow the agent to perform actions across enterprise systems, reducing manual project tracking through intelligent task management and information retrieval.",
  },
  {
    title: "MCP Tool Ecosystem",
    tech: "FastMCP · Python",
    image: mcpEcosystem,
    alt: "Illustration of an MCP hub connecting an LLM to tools and services",
    description:
      "MCP servers built with FastMCP that expose enterprise tools and services to AI agents. Reusable MCP tools enable secure communication between LLM-powered applications and business systems, improving the interoperability and extensibility of AI-driven workflows.",
  },
  {
    title: "Property Management Application",
    tech: "Next.js · React · Node.js",
    image: propertyApp,
    alt: "Screenshot of the property management application",
    description:
      "A modern property management platform that simplifies real estate transactions for buyers, sellers, and agents. It features immersive 3D property viewing for virtual exploration, advanced search and filtering by location, price range, and property type, and responsive, user-friendly interfaces that improve customer engagement and property discovery.",
  },
  {
    title: "INDIAai Government Portal",
    tech: "React · Next.js · Database Management",
    image: indiaaiPortal,
    alt: "Illustration of a news and publications portal layout",
    link: "https://indiaai.gov.in/",
    description:
      "A large-scale government platform delivering real-time articles, publications, and AI-related news. Built complex nested workflows, content-rich pages, sliders, and pagination systems, with real-time database integration for timely, accurate content and a focus on performance, accessibility, and responsive design.",
  },
  {
    title: "TVS-X Website",
    tech: "React · GSAP · AOS",
    image: tvsxMotion,
    alt: "Abstract illustration of motion design with speed lines and a custom cursor",
    description:
      "A highly interactive, animated website developed independently with seamless cross-device responsiveness. GSAP and AOS power advanced animations and transitions, with performance optimized to keep visually rich interactions and navigation smooth.",
  },
];

const ProjectText = ({ title, tech, description, link, headClass }) => (
  <>
    <p
      className={`font-syne project-head text-white lg:font-extrabold md:font-extrabold font-semibold text-3xl ${headClass}`}
    >
      {title}
    </p>
    <p className="font-syne text-sm uppercase tracking-widest text-greywhite">
      {tech}
    </p>
    <p className="text-grey text-lg mt-2">{description}</p>
    {link && (
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="anchor-hover self-start justify-self-start font-syne uppercase tracking-widest text-sm mt-2"
      >
        {/* .anchor-hover sets color: inherit, so the colour goes on the span */}
        <span className="text-white">Try it here ↗</span>
      </a>
    )}
  </>
);

const Project = () => {
  return (
    <section className="project-section grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-12 lg:gap-y-0 lg:py-16 lg:px-16 md:py-12 md:px-12">
      {projects.map((project, i) => (
        <div
          key={project.title}
          data-aos="fade-up"
          data-aos-delay={i % 2 === 1 ? 150 : 0}
          // lg+: subgrid shares row lines across each pair, so title/tech/description start at the same height
          className="flex flex-col lg:grid lg:row-span-5 lg:[grid-template-rows:subgrid] lg:pb-16"
        >
          <div
            className="cards"
            role="img"
            aria-label={project.alt}
            style={{ backgroundImage: `url(${project.image})` }}
          ></div>
          <ProjectText {...project} headClass="mt-8" />
        </div>
      ))}
    </section>
  );
};

export default Project;
