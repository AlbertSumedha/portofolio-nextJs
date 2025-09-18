"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import './globals.css'
import ContactForm from "./components/ContactForm";

export default function PortfolioPage() {
  // ==== DATA SKILLS ====
  const skills = [
    { name: "Excel", level: 90, logo: "excel.jpeg" },
    { name: "Java", level: 85, logo: "java.png" },
    { name: "JavaFX", level: 92, logo: "javafx.jpeg" },
    { name: "MySQL", level: 96, logo: "mysql.jpeg" },
    { name: "MongoDB", level: 90, logo: "mongodb.jpeg" },
    { name: "Tableau", level: 92, logo: "tableau.png" },
    { name: "Figma", level: 86, logo: "figma.png" },
    { name: "Laravel", level: 90, logo: "laravel.png" },
    { name: "Accounting", level: 80, logo: "accounting.jpeg" },
    {
      name: "Information System Analysis & Design",
      level: 95,
      logo: "isad.jpeg",
    },
  ];

  // ==== DATA PROJECTS ====
  const projects = [
    {
      title: "Beenus Billiard Club",
      desc: "Full-stack web application built with Laravel.",
      github: "https://github.com/AlbertSumedha/Herd",
      image: "bbc.png",
    },
    {
      title: "JigiBoxZ",
      desc: "Relational database schema & manipulation using SSMS.",
      github: "https://github.com/AlbertSumedha/JigiBoxZ-SSMS-",
      image: "jigiboxz.png",
    },
    {
      title: "DollaBookShop",
      desc: "JavaFX desktop app with MySQL (XAMPP).",
      github: "https://github.com/AlbertSumedha/DollarBookShops-JavaFX-",
      image: "dbs.png",
    },
    {
      title: "Perpustakaan",
      desc: "Library database CRUD with MongoDB.",
      github:
        "https://docs.google.com/document/d/1ixqau-BE0UX0_OkB_IzxhlVErJ1_Mz8X/edit?usp=sharing",
      image: "perpustakaan.jpg",
    },
    {
      title: "DzKimline",
      desc: "Data cleansing & data warehouse for BI purposes.",
      github:
        "https://drive.google.com/drive/folders/1dsXa9zGI3NCB_oHGJ-cp8QXBwKINL_Mi?usp=sharing",
      image: "dzkimline.jpeg",
    },
  ];

  // ==== ANIMASI SKILLS ====
  useEffect(() => {
    const bars = document.querySelectorAll<HTMLElement>(".progress-bar");
    const counters = document.querySelectorAll<HTMLElement>(".counter");

    const animateCounter = (el: HTMLElement, target: number) => {
      let current = 0;
      const step = () => {
        current += 1;
        if (current <= target) {
          el.textContent = current + "%";
          requestAnimationFrame(step);
        }
      };
      step();
    };

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            bars.forEach((bar, i) => {
              const target = parseInt(bar.dataset.target || "0", 10);
              bar.style.transition = "width 1.5s ease";
              bar.style.width = target + "%";
              animateCounter(counters[i], target);
            });
            obs.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );

    const skillsSection = document.querySelector("#skills");
    if (skillsSection) observer.observe(skillsSection);
  }, []);

  // ==== TYPING NAME ====
  const [typedName, setTypedName] = useState("");
  useEffect(() => {
    const full = "Albert Sumedha Kusuma The";
    let i = 0;
    const timer = setInterval(() => {
      setTypedName(full.slice(0, i + 1));
      i++;
      if (i === full.length) clearInterval(timer);
    }, 150);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-gray-900 text-gray-300 font-sans">
      {/* ================= NAVBAR ================= */}
      <nav className="fixed w-full bg-gray-800/90 backdrop-blur-sm z-50 border-b border-gray-700">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
            Portfolio
          </div>
          <div className="hidden md:flex space-x-8">
            {["Home", "Skills", "Projects", "About", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="nav-link text-gray-300 hover:text-indigo-400 transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
          <a
            href="/cv.pdf"
            className="bg-indigo-500 text-white px-6 py-2 rounded-lg hover:bg-purple-600 transition-colors"
            target="_blank"
            rel="noopener noreferrer"
            download
          >
            Download CV
          </a>
        </div>
      </nav>

      {/* ================= HERO ================= */}
      <section id="home" className="pt-32 pb-20 px-6 bg-gray-900">
        <div className="max-w-6xl mx-auto text-center">
          <div className="mb-8">
            <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 p-1">
              <Image
                src="/pps.png"
                alt="Albert Sumedha KT"
                width={128}
                height={128}
                className="w-full h-full rounded-full object-cover"
              />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
                {typedName}
              </span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Undergraduate student at Binus University, Faculty of Information Systems (Business Analytics), 
              skilled in Excel, Java, JavaFX, and database management, passionate about building efficient and interactive applications.
            </p>
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
        <a
          href="#projects"
          className="bg-indigo-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
        >
          View My Work
        </a>
        <a
          href="#contact"
          className="border-2 border-gray-600 text-gray-300 px-8 py-3 rounded-lg font-semibold hover:border-indigo-500 hover:text-indigo-400 transition-colors"
        >
          Contact Me
        </a>
      </div>

      {/* ================= SKILLS ================= */}
      <section
        id="skills"
        className="py-20 px-6 bg-gradient-to-b from-gray-900 to-gray-800 text-white"
      >
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Skills & Expertise
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
            {skills.map((skill, i) => (
              <div
                key={i}
                className="bg-gray-800 p-6 rounded-2xl shadow-lg w-full max-w-md"
              >
                <div className="flex items-center mb-6 gap-4">
                  <Image
                    src={`/${skill.logo}`}
                    alt={`${skill.name} Logo`}
                    width={56}
                    height={56}
                    className="w-14 h-14 object-contain"
                  />
                  <div className="flex-1 flex items-center">
                    <h3 className="font-semibold text-xl">{skill.name}</h3>
                    <span
                      className="text-indigo-400 font-medium ml-auto text-lg counter"
                      data-target={skill.level}
                    >
                      0%
                    </span>
                  </div>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-3">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 progress-bar"
                    data-target={skill.level}
                    style={{ width: "0%" }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PROJECTS ================= */}
      <section
        id="projects"
        className="py-20 px-6 bg-gradient-to-b from-gray-900 to-gray-950"
      >
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
            Featured Projects
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
            {projects.map((p, i) => (
              <div
                key={i}
                className="group w-full max-w-xs bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="h-48 w-full bg-gray-900 flex items-center justify-center overflow-hidden">
                  <Image
                    src={`/${p.image}`}
                    alt={p.title}
                    width={300}
                    height={192}
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 text-center">
                  <h3 className="font-semibold text-xl mb-2 text-white group-hover:text-indigo-400 transition-colors">
                    {p.title}
                  </h3>
                  <p className="text-gray-400 mb-6">{p.desc}</p>
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block px-5 py-2 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium shadow-md hover:from-indigo-600 hover:to-purple-700 transition-all"
                  >
                    Click Me
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= ABOUT ================= */}
      <section id="about" className="py-20 px-6 bg-gray-800">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-start">
          {/* Kolom kiri */}
          <div className="flex flex-col items-center">
            <div className="w-full md:w-[28rem] aspect-square overflow-hidden rounded-2xl shadow-2xl">
              <Image
                src="/caffe.png"
                alt="Developer at desk"
                width={480}
                height={480}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4 w-full justify-items-center">
              <div className="bg-gray-700 border border-indigo-500 rounded-lg shadow-lg p-3 text-center">
                <p className="text-sm text-gray-400">GPA</p>
                <p className="text-xl font-bold text-white">3.76/4.00</p>
              </div>
              <div className="bg-gray-700 border border-indigo-500 rounded-lg shadow-lg p-3 text-center">
                <p className="text-sm text-gray-400">Indonesian</p>
                <p className="text-xl font-bold text-white">5/5</p>
              </div>
              <div className="bg-gray-700 border border-indigo-500 rounded-lg shadow-lg p-3 text-center">
                <p className="text-sm text-gray-400">English</p>
                <p className="text-xl font-bold text-white">4/5</p>
              </div>
              <div className="bg-gray-700 border border-indigo-500 rounded-lg shadow-lg p-3 text-center">
                <p className="text-sm text-gray-400">Mandarin</p>
                <p className="text-xl font-bold text-white">HSK 3/6</p>
              </div>
            </div>
          </div>

          {/* Kolom kanan */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
              About Me
            </h2>
            <p className="text-gray-400 mb-6">
              I am an undergraduate student passionate about software
              development and data management. I have hands-on experience
              building full-stack web applications with Laravel, developing
              desktop applications with JavaFX and MySQL (XAMPP), and designing
              databases using Microsoft SQL Server and MongoDB.
            </p>

            <p className="text-gray-400 mb-8">
              I enjoy exploring new technologies, applying analytical thinking
              to solve problems, and creating clean, user-friendly solutions.
              Currently, I am also learning{" "}
              <span className="text-indigo-400 font-semibold">
                Tableau, Excel, and Accounting
              </span>{" "}
              to strengthen my data analysis and business knowledge.
            </p>

            <div className="grid grid-cols-2 gap-6 mb-8">
              <div>
                <h4 className="font-semibold text-lg mb-2 text-white">
                  Full-Stack & Web
                </h4>
                <p className="text-gray-400">
                  Laravel, PHP, Tailwind, HTML/CSS
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-lg mb-2 text-white">
                  Desktop & Database
                </h4>
                <p className="text-gray-400">
                  JavaFX, MySQL, SQL Server, MongoDB
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-lg mb-2 text-white">
                  Data Analysis
                </h4>
                <p className="text-gray-400">Tableau, Excel</p>
              </div>
              <div>
                <h4 className="font-semibold text-lg mb-2 text-white">
                  Business Knowledge
                </h4>
                <p className="text-gray-400">Accounting (in progress)</p>
              </div>
            </div>

            <a
              href="Resume.pdf"
              download="AlbertSumedha_Resume.pdf"
              className="bg-indigo-500 hover:bg-purple-600 text-white px-8 py-3 rounded-lg font-semibold flex items-center gap-2 transition-colors"
            >
              Download Resume
            </a>
          </div>
        </div>
      </section>

    {/* ================= CONTACT ================= */}
<section id="contact" className="py-20 px-6">
  <div className="max-w-4xl mx-auto text-center">
    <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
      Get In Touch
    </h2>
    <p className="text-gray-400 max-w-2xl mx-auto mb-12">
      Have a project in mind or want to collaborate? I&apos;d love to hear
      from you!
    </p>

    <div className="grid md:grid-cols-2 gap-12 text-left">
      {/* Contact Info */}
      <div className="space-y-6">
        {/* Email */}
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-indigo-500 rounded-full flex items-center justify-center">
            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M4 4h16v16H4z" fill="none" />
              <path d="M4 4h16v16H4V4zm8 7L4 6v12h16V6l-8 5z" />
            </svg>
          </div>
          <div>
            <p className="font-medium text-white">Email</p>
            <p className="text-gray-400">albertsk2581@gmail.com</p>
          </div>
        </div>
        {/* Phone */}
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center">
            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6.6,10.8a15.1,15.1,0,0,0,6.6,6.6l2.2-2.2a1,1,0,0,1,1-.24A11.7,11.7,0,0,0,21,16a1,1,0,0,1,1,1v3a1,1,0,0,1-1,1A17,17,0,0,1,3,5a1,1,0,0,1,1-1H7a1,1,0,0,1,1,1,11.7,11.7,0,0,0,1.78,4.6,1,1,0,0,1-.24,1Z" />
            </svg>
          </div>
          <div>
            <p className="font-medium text-white">Phone</p>
            <p className="text-gray-400">+62 857 5322 0875</p>
          </div>
        </div>
        {/* LinkedIn */}
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M4.98 3.5a2.5 2.5 0 11-.01 5.01 2.5 2.5 0 01-.01-5.01zM4 9h2v12H4zM9 9h2v1.71h.03c.28-.53.98-1.09 2.02-1.09 2.16 0 2.95 1.42 2.95 3.26V21h-2v-6.16c0-1.47-.03-3.36-2.05-3.36-2.05 0-2.36 1.6-2.36 3.25V21H9V9z" />
            </svg>
          </div>
          <div>
            <p className="font-medium text-white">LinkedIn</p>
            <p className="text-gray-400">
              <a
                href="https://www.linkedin.com/in/albert-sumedha-kusuma-the"
                target="_blank"
                className="hover:underline"
              >
                linkedin.com/in/albert-sumedha-kusuma-the
              </a>
            </p>
          </div>
        </div>
        {/* GitHub */}
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-gray-700 rounded-full flex items-center justify-center">
            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.1 3.29 9.41 7.86 10.94.58.11.79-.25.79-.55v-2.02c-3.2.69-3.87-1.54-3.87-1.54-.53-1.34-1.28-1.7-1.28-1.7-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.76 2.68 1.25 3.34.95.1-.74.4-1.25.72-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.05 0 0 .96-.31 3.15 1.18a10.97 10.97 0 015.74 0c2.19-1.49 3.15-1.18 3.15-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.84 1.18 3.1 0 4.42-2.7 5.39-5.28 5.67.41.35.77 1.04.77 2.1v3.12c0 .31.21.67.8.55A10.52 10.52 0 0023.5 12C23.5 5.65 18.35.5 12 .5z" />
            </svg>
          </div>
          <div>
            <p className="font-medium text-white">GitHub</p>
            <p className="text-gray-400">
              <a
                href="https://github.com/AlbertSumedha"
                target="_blank"
                className="hover:underline"
              >
                github.com/AlbertSumedha
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* Contact Form pakai komponen */}
      <div className="space-y-6">
        <ContactForm />
      </div>
    </div>
  </div>
</section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-gray-950 text-gray-400 text-center py-6">
        © 2025 Albert Sumedha | Building reliable solutions, one project at a
        time.
      </footer>
    </div>
    
  );
  
}
