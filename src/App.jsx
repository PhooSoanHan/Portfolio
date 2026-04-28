import React, { useState } from "react";
import { motion } from "framer-motion";

const projects = [
  {
    title: "Automated Network Configuration & Deployment System",
    icon: "🌐",
    short: "Containerised network automation system using Python, REST APIs, and Ansible.",
    description:
      "Built a network automation platform that dynamically generates and deploys configurations across multiple devices. The project used Python, REST APIs, Docker, and Ansible to reduce repetitive manual setup work, improve deployment consistency, and simulate modern infrastructure automation workflows.",
    skills: ["Python", "Docker", "Ansible", "REST API", "Automation", "Networking"],
    image: "/photos/1.jpg",
  },
  {
    title: "Smart Vehicle Monitoring & Control System",
    icon: "🚗",
    short: "IoT-based Raspberry Pi system for real-time vehicle monitoring.",
    description:
      "Developed a Raspberry Pi solution integrated with sensors to capture vehicle data and transmit it to Firebase in real time. The project focused on reliable hardware-software communication, remote monitoring, and building practical IoT system integration skills.",
    skills: ["Raspberry Pi", "IoT", "Sensors", "Firebase", "Embedded Systems"],
    image: "/photos/2.png",
  },
/*  {
    title: "Data Analytics & Workflow Projects",
    icon: "📊",
    short: "Data processing and reporting using modern analytics tools.",
    description:
      "Worked with Python, SQL, Power BI, Excel, and KNIME to clean data, automate workflows, and present insights clearly. Strengthened practical skills in analytics and business-focused reporting.",
    skills: ["Python", "SQL", "Power BI", "Excel", "KNIME"],
    image: "/photos/3.jpg",
  },*/
  {
    title: "Digital Logic Game Box",
    icon: "🎮",
    short: "Interactive learning device that teaches logic gates through play.",
    description:
      "Built a hardware game box designed to introduce children to digital logic concepts such as logic gates through interactive gameplay. The project combined electronics, embedded control, and educational product thinking to support STEM learning.",
    skills: ["Arduino", "Hardware", "Embedded Systems", "STEM Design"],
    image: "/photos/4.jpg",
  },
  {
    title: "Medicine Delivery Robot Prototype",
    icon: "🤖",
    short: "Arduino-based prototype robot for hospital ward assistance.",
    description:
      "Developed a robot prototype capable of line-following, basic human detection, and automated dispensing simulation. The concept focused on how robotics could support medicine delivery workflows in hospital ward environments.",
    skills: ["Arduino", "C++", "Robotics", "Sensors", "Automation"],
    image: "/photos/5.png",
  },
  {
    title: "Waste Detection AI Vision Project",
    icon: "♻️",
    short: "Self-learning computer vision project for waste object detection.",
    description:
      "Built and trained a custom YOLOv5 object detection model to identify multiple categories of waste items. Created synthetic labelled training images by combining separate trash objects into composite scenes, then evaluated results using confusion matrix outputs and validation predictions. This project strengthened my practical understanding of computer vision workflows, dataset preparation, annotation, and model training.",
    skills: ["YOLOv5", "Python", "Computer Vision", "Object Detection", "Dataset Preparation"],
    image: "/photos/6.jpg",
  },
];

const skills = [
  "Python",
  "Java",
  "C++",
  "React",
  "AWS",
  "SQL",
  "Docker",
  "Ansible",
  "Networking",
  "Raspberry Pi",
  "Arduino",
  "IoT",
  "YOLOv5",
  "Computer Vision",
  "Power BI",
];

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <div className="min-h-screen bg-[#fff7ec] text-[#2f261d] selection:bg-[#f7c873] selection:text-[#2f261d]">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -right-24 h-80 w-80 rounded-full bg-[#ffd166]/35 blur-3xl" />
        <div className="absolute top-72 -left-28 h-96 w-96 rounded-full bg-[#f4a261]/20 blur-3xl" />
        <div className="absolute bottom-0 right-20 h-72 w-72 rounded-full bg-[#8ecae6]/20 blur-3xl" />
      </div>

      <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-5 py-7">
        <a href="#top" className="text-2xl font-black tracking-tight text-[#2f261d] md:text-3xl">
          Phoo Soan Han
        </a>
        <nav className="hidden gap-7 rounded-full border border-[#e8c7a1] bg-white/70 px-6 py-3 text-sm font-semibold text-[#6f5846] shadow-sm backdrop-blur md:flex">
          <a href="#about" className="hover:text-[#d97706]">About</a>
          <a href="#projects" className="hover:text-[#d97706]">Projects</a>
          <a href="#testimonial" className="hover:text-[#d97706]">Testimonial</a>
          <a href="#contact" className="hover:text-[#d97706]">Contact</a>
        </nav>
      </header>

      <main id="top" className="relative z-10">
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-16 md:grid-cols-[0.95fr_1.05fr] md:pt-24">
          <div className="animate-slideLeft">
            <p className="mb-5 inline-flex rounded-full border border-[#e8b66d] bg-white/80 px-5 py-2 text-sm font-semibold text-[#b45309] shadow-sm">
              Computer Engineering · Cloud · Automation · AI
            </p>
            <h1 className="max-w-3xl text-4xl font-black leading-[1.08] tracking-tight text-[#2f261d] sm:text-5xl md:text-6xl">
              Practical tech,
              <span className="block text-[#d97706]">clean systems,</span>
              real impact.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-[#6f5846] md:text-lg">
              I’m a Computer Engineering graduate with interests in software, cloud systems, networking, automation, and emerging technologies. I enjoy building practical projects, solving technical problems, and learning through hands-on experience.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#projects" className="rounded-full bg-[#2f261d] px-7 py-4 text-center font-bold text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#4a3728]">
                View Projects
              </a>
              <a href="#contact" className="rounded-full border border-[#d6a86f] bg-white/80 px-7 py-4 text-center font-bold text-[#2f261d] shadow-sm transition hover:-translate-y-1 hover:bg-[#fff0d8]">
                Contact Me
              </a>
              <a href="/cv/PSH CV.pdf" download className="rounded-full border border-[#d6a86f] bg-[#f7c873] px-7 py-4 text-center font-bold text-[#2f261d] shadow-sm transition hover:-translate-y-1 hover:bg-[#ffd98d]">
                Download CV
              </a>
            </div>
          </div>

          <div className="relative min-h-[430px] animate-popUp">
            <div className="absolute left-4 top-0 w-64 rotate-[-4deg] rounded-[2rem] border-2 border-[#c08457] bg-white p-6 shadow-xl md:w-72">
              <div className="mb-5 h-36 rounded-[1.5rem] bg-[#ffe8bd] flex items-center justify-center text-6xl">🌞</div>
              <p className="font-black text-xl">Portfolio snapshot</p>
              <p className="mt-2 text-sm leading-6 text-[#7b6250]">Software, cloud, networking, AI, and hardware projects.</p>
            </div>

            <div className="absolute right-0 top-20 w-72 rotate-[3deg] rounded-[2rem] border-2 border-[#e0b17a] bg-[#fffaf2] p-6 shadow-xl md:w-80">
              <div className="mb-5 flex items-center gap-3">
                <span className="h-3 w-3 rounded-full bg-[#ff6b6b]" />
                <span className="h-3 w-3 rounded-full bg-[#ffd166]" />
                <span className="h-3 w-3 rounded-full bg-[#06d6a0]" />
              </div>
              <div className="space-y-4 font-mono text-sm text-[#5b4a3d]">
                <p><span className="text-[#d97706]">const</span> portfolio = {'{'}</p>
                <p className="pl-5">role: <span className="text-[#006d77]">{'"Computer Engineering"'}</span>,</p>
                <p className="pl-5">focus: <span className="text-[#006d77]">{'"Build & Learn"'}</span>,</p>
                <p className="pl-5">mood: <span className="text-[#006d77]">{'"summer tech"'}</span></p>
                <p>{'}'};</p>
              </div>
            </div>

            <div className="absolute bottom-0 left-12 rounded-full bg-[#f7c873] px-6 py-4 text-4xl shadow-lg">💻</div>
            <div className="absolute bottom-16 right-16 rounded-full bg-[#bde0fe] px-5 py-4 text-3xl shadow-lg">⚙️</div>
            <div className="absolute left-0 top-72 rounded-full bg-[#ffc8dd] px-5 py-4 text-3xl shadow-lg">🚀</div>
          </div>
        </section>

        <section id="about" className="mx-auto max-w-6xl px-5 py-16">
          <div className="grid gap-6 md:grid-cols-[1.4fr_0.8fr]">
            <motion.div
                initial={{ opacity: 0, x: -80 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true, amount: 0.3 }}
                className="rounded-[2rem] border-2 border-[#e8c7a1] bg-white/85 p-8 shadow-[0_18px_40px_rgba(89,57,33,0.10)] md:p-10"
              >
              <p className="mb-3 text-3x1 font-bold uppercase tracking-[0.22em] text-[#d97706] md:text-5x1">About Me</p>
              <p className="leading-8 text-[#6f5846]">
                I’m a Computer Engineering graduate with interests in software, cloud systems, networking, automation, and emerging technologies. I enjoy building practical projects, solving technical problems, and learning through hands-on experience. I’m especially interested in creating solutions that connect both hardware and software in meaningful ways.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 80 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              viewport={{ once: true, amount: 0.3 }}
              className="rounded-[2rem] border-2 border-[#e8c7a1] bg-[#fff0d8] p-8 shadow-[0_18px_40px_rgba(89,57,33,0.10)]"
            >
              <p className="mb-3 text-3x1 font-bold uppercase tracking-[0.22em] text-[#d97706] md:text-5x1">Core Skills</p>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span key={skill} className="rounded-full border border-[#e8c7a1] bg-white/80 px-4 py-2 text-sm font-semibold text-[#5b4a3d]">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        <section id="projects" className="mx-auto max-w-6xl px-5 py-20">
          <div className="mb-14 max-w-2xl">
            <p className="mb-3 text-3x1 font-bold uppercase tracking-[0.22em] text-[#d97706] md:text-5x1">Projects</p>
            <p className="mt-4 leading-7 text-[#6f5846]">A mix of software, cloud, automation, IoT, robotics, and AI projects I’ve built or explored hands-on.</p>
          </div>

          <div className="space-y-16">
            {projects.map((project, index) => {
              const textFromLeft = index % 2 === 0;

              return (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, x: textFromLeft ? -80 : 80 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true, amount: 0.25 }}
                  className={`grid items-center gap-8 md:grid-cols-2 ${
                    index % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
                  }`}
                >
                <div className="space-y-5">
                  <div className="inline-flex rounded-full border border-[#e8c7a1] bg-white px-4 py-2 text-sm font-bold text-[#d97706]">
                    0{index + 1}
                  </div>
                  <h3 className="max-w-md text-3xl font-black leading-tight md:text-4xl">{project.title}</h3>
                  <p className="max-w-lg leading-8 text-[#6f5846]">{project.short}</p>
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="rounded-full border-2 border-[#c08457] bg-white px-5 py-2 text-sm font-black text-[#2f261d] shadow-sm transition hover:-translate-y-1 hover:bg-[#fff0d8]"
                  >
                    Learn More
                  </button>
                </div>

                <button
                  onClick={() => setSelectedProject(project)}
                  className="group overflow-hidden rounded-[2rem] shadow-xl transition hover:-translate-y-1 md:h-[340px]"
                >
                  <div className="relative h-full overflow-hidden rounded-[1.5rem] bg-[#fff0d8] transition group-hover:bg-[#ffe8bd]">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                        e.currentTarget.nextSibling.style.display = "flex";
                      }}
                    />
                    <div className="hidden h-full w-full items-center justify-center text-7xl md:text-8xl">{project.icon}</div>
                  </div>
                </button>
              </motion.div>
              );
            })}
          </div>
        </section>

        <section id="testimonial" className="mx-auto max-w-6xl px-5 py-20">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, amount: 0.3 }}
            className="rounded-[2rem] border-2 border-[#e8c7a1] bg-white/85 p-8 shadow-[0_18px_40px_rgba(89,57,33,0.10)] md:p-10"
          >
            <p className="mb-3 text-3x1 font-bold uppercase tracking-[0.22em] text-[#d97706] md:text-5x1">
              Testimonial
            </p>

            <p className="mt-6 max-w-4xl text-2xl font-black leading-snug text-[#2f261d]">
              “Her strong sense of responsibility, attention to detail, and willingness to learn made her a reliable and proactive team member.”
            </p>

            <p className="mt-5 text-[#6f5846]">
              — Chen Aixue, Internship Supervisor
            </p>

            <a
              href="/testimonials/Testimonial for Phoo Soan Han.pdf"
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex rounded-full bg-[#2f261d] px-7 py-4 font-bold text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#4a3728]"
            >
              View Full Testimonial
            </a>
          </motion.div>
        </section>

        <section id="contact" className="mx-auto max-w-6xl px-5 py-20">
          <div className="rounded-[2rem] border-2 border-[#c08457] bg-white/90 p-8 shadow-[0_18px_40px_rgba(89,57,33,0.10)] md:p-10">
            <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="mb-3 text-3x1 font-bold uppercase tracking-[0.22em] text-[#d97706] md:text-5x1">Contact</p>
                <h2 className="text-4xl font-black">Let’s Connect!</h2>
                <p className="mt-4 leading-7 text-[#6f5846]">
                  Open to opportunities in software, cloud, data, AI, networking, and technical support roles.
                </p>
              </div>

              <div className="rounded-[1.5rem] bg-[#fff0d8] p-4 md:p-5">
                <div className="grid gap-4 md:grid-cols-3">
                  <a href="mailto:phoosoanhan61@gmail.com" className="rounded-2xl border border-[#e8c7a1] bg-white p-5 transition hover:-translate-y-1 hover:bg-[#fffaf2]">
                    <span className="mb-3 block text-3xl">✉️</span>
                    <p className="font-black">Email</p>
                    <p className="mt-1 break-words text-sm text-[#6f5846]">phoosoanhan61@gmail.com</p>
                  </a>
                  <a href="https://www.linkedin.com/in/phoo-soan-han/" target="_blank" rel="noreferrer" className="rounded-2xl border border-[#e8c7a1] bg-white p-5 transition hover:-translate-y-1 hover:bg-[#fffaf2]">
                    <span className="mb-3 block text-3xl">💼</span>
                    <p className="font-black">LinkedIn</p>
                    <p className="mt-1 break-words text-sm text-[#6f5846]">www.linkedin.com/in/phoo-soan-han/</p>
                  </a>
                  <a href="https://github.com/PhooSoanHan" target="_blank" rel="noreferrer" className="rounded-2xl border border-[#e8c7a1] bg-white p-5 transition hover:-translate-y-1 hover:bg-[#fffaf2]">
                    <span className="mb-3 block text-3xl">🐙</span>
                    <p className="font-black">GitHub</p>
                    <p className="mt-1 break-words text-sm text-[#6f5846]">https://github.com/PhooSoanHan</p>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-[#e8c7a1] px-5 py-8 text-center text-sm font-semibold text-[#6f5846]">
        © 2026 Phoo Soan Han. Built with React and Tailwind CSS.
      </footer>

      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#2f261d]/45 p-4 backdrop-blur-sm" onClick={() => setSelectedProject(null)}>
          <div className="w-full max-w-2xl rounded-[2rem] border-2 border-[#c08457] bg-[#fffaf2] p-7 text-[#2f261d] shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-[#fff0d8] text-3xl">
                  {selectedProject.icon}
                </div>
                <h3 className="text-2xl font-black md:text-3xl">{selectedProject.title}</h3>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className="rounded-full bg-white px-3 py-1 text-xl font-black transition hover:bg-[#fff0d8]"
                aria-label="Close project details"
              >
                ×
              </button>
            </div>

            <p className="leading-8 text-[#6f5846]">{selectedProject.description}</p>

            <div className="mt-6 flex flex-wrap gap-2">
              {selectedProject.skills.map((skill) => (
                <span key={skill} className="rounded-full border border-[#e8c7a1] bg-white px-3 py-2 text-sm font-semibold text-[#5b4a3d]">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
