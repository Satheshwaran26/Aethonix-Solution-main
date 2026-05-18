import React from "react";
import { Crown, Video, Users, Cpu, Code2, GraduationCap, CircuitBoard } from "lucide-react";
import GetInTouch from '../components/GetInTouch';
import Footer from '../components/Footer';

// Assets
import AnushImg from "../assets/employees/Anush.png";
import KarthikImg from "../assets/employees/Karthik.png";
import RahulImg from "../assets/employees/Rahul.png";
import SowreshImg from "../assets/employees/Sowresh.png";
import JoelImg from "../assets/employees/S.JOEL.png";
import PadmeshImg from "../assets/employees/padmesh.png";
import AneeshImg from "../assets/employees/Aneesh.png";

const employees = [
  {
    img: AnushImg,
    name: "Mr. Anush Raja Sekar G",
    role: "Founder & CEO",
    Icon: Crown,
    accent: "#ffbc0d", // Aethonix Yellow
    desc: "Driving the vision of Aethonix with strategic leadership and a passion for technological excellence.",
  },
  {
    img: KarthikImg,
    name: "Mr. Karthik E",
    role: "Head of Content Creation",
    Icon: Video,
    accent: "#a78bfa", // Purple
    desc: "Expertise in content writing, literature mining & AI-driven solutions.",
  },
  {
    img: RahulImg,
    name: "Mr. Rahul S",
    role: "Human Resources",
    Icon: Users,
    accent: "#34d399", // Green
    desc: "HR professional specializing in talent acquisition and employee management, leveraging data and AI to enhance efficiency and streamline processes.",
  },
  {
    img: SowreshImg,
    name: "Mr. Sowreshwar K",
    role: "Head of Research & Development",
    Icon: Cpu,
    accent: "#f87171", // Red
    desc: "Expertise in Electronic circuit design and testing, Soldering & Product development.",
  },
  {
    img: JoelImg,
    name: "Mr. S. Joel",
    role: "Hardware Team Head",
    Icon: CircuitBoard,
    accent: "#f97316", // Orange
    desc: "Expertise in robotics, PCB design, AI-driven solutions, embedded systems & IoT project development.",
  },
  {
    img: PadmeshImg,
    name: "Mr. Padmesh M",
    role: "Head of Software",
    Icon: Code2,
    accent: "#60a5fa", // Blue
    desc: "Directed the development of multiple web-based projects, coordinated team efforts, and delivered reliable, user-focused solutions.",
  },
  {
    img: AneeshImg,
    name: "Mr. Aneesh M",
    role: "Head of Student Bootcamp",
    Icon: GraduationCap,
    accent: "#fb923c", // Orange
    desc: "Empowering the next generation of tech leaders through comprehensive and hands-on educational programs.",
  },
];

const HeadsPage = () => {
  return (
    <main className="bg-white dark:bg-[#000] min-h-screen transition-colors duration-500 pt-32 fade-in">
      {/* ── HERO ── */}
      <section className="max-w-7xl mx-auto px-6 mb-20 text-center">
        <h4 className="text-[#ffbc0d] font-bold tracking-[0.3em] uppercase text-[10px] mb-6">
          Aethonix Solutions
        </h4>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white tracking-tight leading-tight mb-8">
          Meet the <span className="text-[#ffbc0d] ">Visionaries</span>
        </h1>
        <div className="w-16 h-1 bg-[#ffbc0d] mx-auto mb-8" />
        <p className="text-slate-500 dark:text-slate-400 text-lg font-medium leading-relaxed max-w-2xl mx-auto">
          The brilliant minds driving innovation, strategy, and technological excellence at Aethonix Solutions.
        </p>
      </section>

      {/* ── TEAM GRID ── */}
      <section className="max-w-7xl mx-auto px-6 mb-32">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
          {employees.map((emp) => (
            <div key={emp.name} className="group flex flex-col items-center text-center">
              
              {/* IMAGE WRAPPER */}
              <div className="relative w-44 h-44 mb-8">
                {/* Glow Effect on Hover */}
                <div 
                  className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-60 transition-opacity duration-700 blur-2xl"
                  style={{ backgroundColor: emp.accent }}
                />
                
                {/* Image */}
                <img
                  src={emp.img}
                  alt={emp.name}
                  className="w-full h-full object-cover rounded-full relative z-10 border-4 border-white dark:border-[#111] shadow-lg group-hover:scale-105 transition-transform duration-500 bg-slate-50 dark:bg-white/5"
                />
                
                {/* Role Icon Badge */}
                <div 
                  className="absolute -bottom-2 -right-2 z-20 p-3 rounded-full bg-white dark:bg-[#1a1a1a] shadow-xl border border-slate-100 dark:border-white/5 group-hover:-translate-y-2 transition-transform duration-500"
                  style={{ color: emp.accent }}
                >
                  <emp.Icon size={20} strokeWidth={2.5} />
                </div>
              </div>

              {/* DETAILS */}
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">
                {emp.name}
              </h3>
              <div 
                className="text-[10px] font-black uppercase tracking-[0.2em] mb-4"
                style={{ color: emp.accent }}
              >
                {emp.role}
              </div>
              <p className="text-slate-500 dark:text-slate-400 text-sm font-medium leading-relaxed px-2">
                {emp.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── FOOTER SECTIONS ── */}
      <div className="border-t border-slate-100 dark:border-white/5">
        <GetInTouch />
      </div>
   
    </main>
  );
};

export default HeadsPage;
