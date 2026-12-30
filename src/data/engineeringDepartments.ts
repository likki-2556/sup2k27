import { applyOfficialDepartment, OFFICIAL_DEPARTMENTS } from './officialEvents.ts';
export interface CompetitionEvent {
  id: string;
  name: string;
  category:
    | 'Flagship'
    | 'Technical'
    | 'Non-technical'
    | 'Hackathon'
    | 'Design & Build'
    | 'Robotics / Combat'
    | 'Management'
    | 'Cultural'
    | 'Legal';
  tagline: string;
  prizePool: string;
  schedule: string;
  venue: string;
  teamSize: string;
  about: string;
  rules: string[];
  coordinators: { name: string; contact: string; role?: string }[];
  eligibility?: string;
  format?: string;
  awards?: string;
  sourceDocument?: string;
  highlightBadge?: string;
}

export interface EngineeringDepartment {
  id: string;
  name: string;
  code: string;
  japaneseName: string;
  alphabeticalOrder: number;
  domain: string;
  themeColor: string;
  tagline: string;
  description: string;
  flagshipLab: string;
  totalPrizePool: string;
  studentStrength: string;
  facultyMentor: string;
  studentLead: { name: string; phone: string; email: string };
  events: CompetitionEvent[];
  publishedContacts?: CompetitionEvent['coordinators'];
}

export type DepartmentItem = EngineeringDepartment;

export const engineeringDepartmentsData: EngineeringDepartment[] = ([
  {
    id: "ai",
    name: "Artificial Intelligence",
    code: "AI",
    japaneseName: "人工知能学科",
    alphabeticalOrder: 1,
    domain: "Computing & Cognitive Systems",
    themeColor: "#e67e22",
    tagline: "Advancing Artificial Intelligence, Machine Learning & Modern Data Systems",
    description: "At the leading edge of modern cognitive engineering, AI & DS encompasses generative models, intelligent autonomous systems, computer vision, and large-scale predictive analytics.",
    flagshipLab: "NVIDIA Deep Learning & AI Center of Excellence",
    totalPrizePool: "₹85,000",
    studentStrength: "480+ Students",
    facultyMentor: "Dr. K. Srinivas, Ph.D.",
    studentLead: {
      name: "Aditya Varma",
      phone: "+91 98480 22311",
      email: "ai.supragna2k27@vrsiddhartha.ac.in",
    },
    events: OFFICIAL_DEPARTMENTS["ai"].events
  },
  {
    id: "ce",
    name: "Civil Engineering",
    code: "CE",
    japaneseName: "土木工学科",
    alphabeticalOrder: 2,
    domain: "Structural & Environmental Engineering",
    themeColor: "#27ae60",
    tagline: "Constructing Resilient Foundations & Sustainable Horizons",
    description: "Focusing on sustainable structural engineering, earthquake-resistant design, modern urban infrastructure planning, and environmental hydraulics.",
    flagshipLab: "Heavy Structures & Material Testing Bay",
    totalPrizePool: "₹65,000",
    studentStrength: "360+ Students",
    facultyMentor: "Dr. N. R. K. Murthy, Ph.D.",
    studentLead: {
      name: "Tarun Chowdary",
      phone: "+91 97011 88922",
      email: "ce.supragna2k27@vrsiddhartha.ac.in",
    },
    events: OFFICIAL_DEPARTMENTS["ce"].events
  },
  {
    id: "cse",
    name: "Computer Science & Engineering",
    code: "CSE",
    japaneseName: "計算機工学科",
    alphabeticalOrder: 3,
    domain: "Software & Distributed Computing",
    themeColor: "#8e44ad",
    tagline: "Innovating Software Architectures, Algorithms & Modern Cloud Platforms",
    description: "The core computing division addressing high-performance distributed systems, algorithm design, system security, and full-stack software development.",
    flagshipLab: "High Performance Computing & Cloud Lab",
    totalPrizePool: "₹1,05,000",
    studentStrength: "720+ Students",
    facultyMentor: "Dr. Ch. Anuradha, Ph.D.",
    studentLead: {
      name: "Gautham Krishna",
      phone: "+91 94901 33455",
      email: "cse.supragna2k27@vrsiddhartha.ac.in",
    },
    events: OFFICIAL_DEPARTMENTS["cse"].events
  },
  {
    id: "ece",
    name: "Electronics & Communication Engineering",
    code: "ECE",
    japaneseName: "電子通信学科",
    alphabeticalOrder: 5,
    domain: "VLSI, Embedded Systems & Telecommunications",
    themeColor: "#c0392b",
    tagline: "Connecting Silicon Microelectronics, Wireless Communications & Robotics",
    description: "Covering advanced VLSI circuit design, high-frequency antenna systems, embedded robotics, signal processing, and next-generation telecommunications.",
    flagshipLab: "Cadence VLSI Design & Robotics Prototyping Bay",
    totalPrizePool: "₹95,000",
    studentStrength: "600+ Students",
    facultyMentor: "Dr. P. V. Subbaiah, Ph.D.",
    studentLead: {
      name: "Sanjay Namburi",
      phone: "+91 96180 77123",
      email: "ece.supragna2k27@vrsiddhartha.ac.in",
    },
    events: OFFICIAL_DEPARTMENTS["ece"].events
  },
  {
    id: "eee",
    name: "Electrical & Electronics Engineering",
    code: "EEE",
    japaneseName: "電気工学科",
    alphabeticalOrder: 4,
    domain: "Power Systems & Renewable Energy",
    themeColor: "#d35400",
    tagline: "Powering Smart Grids, Electric Mobility & Sustainable Energy",
    description: "Dedicated to power electronic converters, smart microgrids, electric vehicle powertrain technologies, and renewable power integration.",
    flagshipLab: "Power Systems Simulation & Electric Drives Center",
    totalPrizePool: "₹60,000",
    studentStrength: "400+ Students",
    facultyMentor: "Dr. M. Suman, Ph.D.",
    studentLead: {
      name: "B. Venkatesh",
      phone: "+91 98492 55677",
      email: "eee.supragna2k27@vrsiddhartha.ac.in",
    },
    events: OFFICIAL_DEPARTMENTS["eee"].events
  },
  {
    id: "eie",
    name: "Electronics & Instrumentation Engineering",
    code: "EIE",
    japaneseName: "電子計測工学科",
    alphabeticalOrder: 6,
    domain: "Sensors, Automation & Industrial IoT",
    themeColor: "#16a085",
    tagline: "Sensors, Automation, Biomedical Telemetry & Industrial IoT",
    description: "Bridging physical sensor transducers with intelligent digital automation, process control loops, PLC/SCADA architecture, and biomedical instrumentation.",
    flagshipLab: "Process Control & Industrial Automation Center",
    totalPrizePool: "₹65,000",
    studentStrength: "320+ Students",
    facultyMentor: "Dr. G. N. Swamy, Ph.D.",
    studentLead: {
      name: "K. Sai Praneeth",
      phone: "+91 95022 11844",
      email: "eie.supragna2k27@vrsiddhartha.ac.in",
    },
    events: OFFICIAL_DEPARTMENTS["eie"].events
  },
  {
    id: "me",
    name: "Mechanical Engineering",
    code: "ME",
    japaneseName: "機械工学科",
    alphabeticalOrder: 7,
    domain: "Aerospace, Manufacturing & Robotics",
    themeColor: "#c0392b",
    tagline: "Shaping Advanced Manufacturing, Dynamics & Thermal Systems",
    description: "Advancing mechanical design, computational fluid dynamics, aerodynamics, automated CNC manufacturing, and automotive mobility.",
    flagshipLab: "Central Production Workshops & Wind Tunnel Facility",
    totalPrizePool: "₹75,000",
    studentStrength: "500+ Students",
    facultyMentor: "Dr. K. Ravindra, Ph.D.",
    studentLead: {
      name: "Chaitanya Sai",
      phone: "+91 97033 44566",
      email: "me.supragna2k27@vrsiddhartha.ac.in",
    },
    events: OFFICIAL_DEPARTMENTS["me"].events
  }
] satisfies EngineeringDepartment[]).map(applyOfficialDepartment);
