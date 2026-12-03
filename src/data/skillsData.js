import {
  FaBug,
  FaCss3Alt,
  FaCubes,
  FaDatabase,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaJava,
  FaKey,
  FaLayerGroup,
  FaLock,
  FaNodeJs,
  FaProjectDiagram,
  FaReact,
  FaServer,
  FaShieldAlt,
  FaSitemap,
  FaUserShield,
} from "react-icons/fa";
import { HiOutlineQueueList, HiOutlineSparkles } from "react-icons/hi2";
import {
  MdDevices,
  MdDragIndicator,
  MdEmail,
  MdOutlineCloudUpload,
  MdOutlineTextFields,
} from "react-icons/md";
import { RiCursorLine } from "react-icons/ri";
import {
  SiAxios,
  SiCloudinary,
  SiExpress,
  SiFirebase,
  SiFramer,
  SiGithubcopilot,
  SiGooglechrome,
  SiGooglemaps,
  SiGreensock,
  SiJavascript,
  SiJsonwebtokens,
  SiLinux,
  SiMongodb,
  SiMongoose,
  SiMysql,
  SiNginx,
  SiOpenai,
  SiOpenstreetmap,
  SiPm2,
  SiPostman,
  SiRazorpay,
  SiReacthookform,
  SiReactrouter,
  SiRedis,
  SiRedux,
  SiSocketdotio,
  SiTailwindcss,
} from "react-icons/si";
import { TbApi, TbDatabase } from "react-icons/tb";
import { VscVscode } from "react-icons/vsc";

export const skillCategories = [
  {
    id: "programming-languages",
    title: "Programming Languages",
    skills: [
      { name: "JavaScript (ES6+)", icon: SiJavascript, color: "#F7DF1E" },
      { name: "Java", icon: FaJava, color: "#F89820" },
      { name: "SQL", icon: FaDatabase, color: "#38BDF8" },
    ],
  },
  {
    id: "frontend-development",
    title: "Frontend Development",
    skills: [
      { name: "HTML5", icon: FaHtml5, color: "#E34F26" },
      { name: "CSS3", icon: FaCss3Alt, color: "#264DE4" },
      { name: "React.js", icon: FaReact, color: "#61DAFB" },
      { name: "React Hooks", icon: FaReact, color: "#38BDF8" },
      { name: "React Router", icon: SiReactrouter, color: "#CA4245" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
      { name: "Framer Motion", icon: SiFramer, color: "#E2E8F0" },
      { name: "GSAP", icon: SiGreensock, color: "#88CE02" },
    ],
  },
  {
    id: "state-management-forms",
    title: "State Management & Forms",
    skills: [
      { name: "Redux", icon: SiRedux, color: "#764ABC" },
      { name: "Zustand", icon: FaLayerGroup, color: "#F59E0B" },
      { name: "Context API", icon: FaSitemap, color: "#61DAFB" },
      { name: "React Hook Form", icon: SiReacthookform, color: "#EC5990" },
      { name: "Axios", icon: SiAxios, color: "#8B5CF6" },
    ],
  },
  {
    id: "backend-development",
    title: "Backend Development",
    skills: [
      { name: "Node.js", icon: FaNodeJs, color: "#68A063" },
      { name: "Express.js", icon: SiExpress, color: "#FFFFFF" },
      { name: "RESTful APIs", icon: TbApi, color: "#38BDF8" },
      { name: "Mongoose", icon: SiMongoose, color: "#E05252" },
      { name: "Nodemailer", icon: MdEmail, color: "#34D399" },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    skills: [
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "MySQL", icon: SiMysql, color: "#4EA8DE" },
      { name: "Redis", icon: SiRedis, color: "#DC382D" },
    ],
  },
  {
    id: "authentication-security",
    title: "Authentication & Security",
    skills: [
      { name: "JWT", icon: SiJsonwebtokens, color: "#FB015B" },
      { name: "Authentication", icon: FaKey, color: "#FBBF24" },
      { name: "Authorization", icon: FaShieldAlt, color: "#A78BFA" },
      { name: "Role-Based Access Control", icon: FaUserShield, color: "#34D399" },
    ],
  },
  {
    id: "realtime-queues",
    title: "Real-Time Communication & Queues",
    skills: [
      { name: "Socket.IO", icon: SiSocketdotio, color: "#FFFFFF" },
      { name: "BullMQ", icon: HiOutlineQueueList, color: "#F87171" },
    ],
  },
  {
    id: "file-handling-media",
    title: "File Handling & Media",
    skills: [
      { name: "Multer", icon: MdOutlineCloudUpload, color: "#F59E0B" },
      { name: "Cloudinary", icon: SiCloudinary, color: "#60A5FA" },
      { name: "Firebase Cloud Messaging", icon: SiFirebase, color: "#FFCA28" },
    ],
  },
  {
    id: "third-party-integrations",
    title: "Third-Party Integrations",
    skills: [
      { name: "Razorpay", icon: SiRazorpay, color: "#3395FF" },
      { name: "Google Maps API", icon: SiGooglemaps, color: "#4285F4" },
      { name: "OpenStreetMap API", icon: SiOpenstreetmap, color: "#7EBC6F" },
    ],
  },
  {
    id: "libraries-ui-tools",
    title: "Libraries & UI Tools",
    skills: [
      { name: "TipTap Editor", icon: MdOutlineTextFields, color: "#A78BFA" },
      { name: "dnd-kit", icon: MdDragIndicator, color: "#38BDF8" },
    ],
  },
  {
    id: "deployment-server-management",
    title: "Deployment & Server Management",
    skills: [
      { name: "Linux", icon: SiLinux, color: "#FCC624" },
      { name: "Nginx", icon: SiNginx, color: "#009639" },
      { name: "PM2", icon: SiPm2, color: "#A78BFA" },
      { name: "VPS Deployment", icon: FaServer, color: "#38BDF8" },
      { name: "SSL", icon: FaLock, color: "#34D399" },
    ],
  },
  {
    id: "developer-tools",
    title: "Developer Tools",
    skills: [
      { name: "Git", icon: FaGitAlt, color: "#F05032" },
      { name: "GitHub", icon: FaGithub, color: "#FFFFFF" },
      { name: "Postman", icon: SiPostman, color: "#FF6C37" },
      { name: "VS Code", icon: VscVscode, color: "#38BDF8" },
      { name: "Chrome DevTools", icon: SiGooglechrome, color: "#4285F4" },
      { name: "ChatGPT", icon: SiOpenai, color: "#10A37F" },
      { name: "Cursor", icon: RiCursorLine, color: "#E2E8F0" },
      { name: "GitHub Copilot", icon: SiGithubcopilot, color: "#A78BFA" },
      { name: "Antigravity", icon: HiOutlineSparkles, color: "#C084FC" },
    ],
  },
  {
    id: "core-concepts",
    title: "Core Concepts",
    fullWidthOnDesktop: true,
    skills: [
      { name: "OOP", icon: FaCubes, color: "#C084FC" },
      { name: "Data Structures and Algorithms", icon: FaProjectDiagram, color: "#38BDF8" },
      { name: "DBMS", icon: TbDatabase, color: "#34D399" },
      { name: "Responsive Design", icon: MdDevices, color: "#F472B6" },
      { name: "Debugging", icon: FaBug, color: "#FB7185" },
    ],
  },
];
