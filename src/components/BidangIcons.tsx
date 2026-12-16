import {
  Activity,
  BarChart3,
  BookOpen,
  Box,
  Brain,
  Bug,
  Cable,
  Camera,
  Cloud,
  Code2,
  Container,
  Cpu,
  Database,
  Eye,
  FileCode2,
  Film,
  Gauge,
  GitBranch,
  Globe,
  HardDrive,
  Layers,
  Layout,
  Lock,
  Megaphone,
  MessageSquareText,
  Network,
  Palette,
  PenTool,
  Radio,
  Rocket,
  Router,
  ScanEye,
  Search,
  Server,
  Share2,
  ShieldAlert,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  Target,
  Terminal,
  UploadCloud,
  Users,
  Webhook,
  Wifi,
  type LucideIcon,
} from "lucide-react";

export const TOOL_LOGO_MAP: Record<string, string> = {
  "VS Code": "/tools/vscode.svg",
  GitHub: "/tools/github.svg",
  Laravel: "/tools/laravel.svg",
  MySQL: "/tools/mysql.svg",
  Postman: "/tools/postman.svg",
  Docker: "/tools/docker.svg",
  Linux: "/tools/linux.svg",
  Figma: "/tools/figma.svg",
  "Ubuntu Server": "/tools/ubuntu.svg",
  "Windows Server": "/tools/windows-server.svg",
  VMware: "/tools/vmware.svg",
  Proxmox: "/tools/proxmox.svg",
  VirtualBox: "/tools/virtualbox.svg",
  MikroTik: "/tools/mikrotik.svg",
  "Adobe Illustrator": "/tools/illustrator.svg",
  Photoshop: "/tools/photoshop.svg",
  InDesign: "/tools/indesign.svg",
  "After Effects": "/tools/aftereffects.svg",
  "Premiere Pro": "/tools/premierepro.svg",
  Lightroom: "/tools/lightroom.svg",
  Blender: "/tools/blender.svg",
  ESP32: "/tools/esp32.svg",
  MicroPython: "/tools/micropython.svg",
  "Thonny IDE": "/tools/thonny.svg",
  Flask: "/tools/flask.svg",
  SQLite: "/tools/sqlite.svg",
  "MQTT (Mosquitto)": "/tools/mosquitto.svg",
  "GitHub Actions": "/tools/github-actions.svg",
  Nginx: "/tools/nginx.svg",
  AWS: "/tools/aws.svg",
  "Google Cloud (GCP)": "/tools/gcp.svg",
  "Microsoft Azure": "/tools/azure.svg",
  Grafana: "/tools/grafana.svg",
  Prometheus: "/tools/prometheus.svg",
  Python: "/tools/python.svg",
  "Jupyter Notebook": "/tools/jupyter.svg",
  "Google Colab": "/tools/colab.svg",
  Pandas: "/tools/pandas.svg",
  NumPy: "/tools/numpy.svg",
  "Scikit-learn": "/tools/scikitlearn.svg",
  TensorFlow: "/tools/tensorflow.svg",
  PyTorch: "/tools/pytorch.svg",
  OpenCV: "/tools/opencv.svg",
  "Hugging Face": "/tools/huggingface.svg",
  "Google Analytics 4": "/tools/ga4.svg",
  "Google Search Console": "/tools/gsc.svg",
  "Google Ads": "/tools/google-ads.svg",
  "Meta Ads Manager": "/tools/meta.svg",
  "Looker Studio": "/tools/looker.svg",
  Canva: "/tools/canva.svg",
  CapCut: "/tools/capcut.svg",
  "HubSpot CRM": "/tools/hubspot.svg",
  "Kali Linux": "/tools/kali.svg",
  Wireshark: "/tools/wireshark.svg",
  Nmap: "/tools/nmap.svg",
  "Burp Suite": "/tools/burpsuite.svg",
  Metasploit: "/tools/metasploit.svg",
  "OWASP ZAP": "/tools/owasp.svg",
  Autopsy: "/tools/autopsy.svg",
  Splunk: "/tools/splunk.svg",
};

const SKILL_ICON_MAP: Record<string, LucideIcon> = {
  // DEV-01
  "Algoritma, HTML, CSS & JavaScript": Code2,
  "PHP / Laravel & Database": Database,
  "REST API & Integrasi Data": Webhook,
  "Git, Docker & Linux": Container,
  "Deployment Aplikasi": Rocket,
  // NSA-01
  "Linux Server & Windows Server": Server,
  "Virtualization (VMware / Proxmox)": Layers,
  "Active Directory": Users,
  "DNS & DHCP Services": Globe,
  "Web & Database Server": HardDrive,
  "Backup, Recovery & Server Security": ShieldCheck,
  // NIE-01
  "Desain Infrastruktur Jaringan": Network,
  "Terminasi Jaringan Fiber Optic": Cable,
  "Konfigurasi OLT, ONT, MikroTik, AP & IP CCTV": Router,
  "Pengujian, Analisis & Evaluasi Fiber Optic": Activity,
  // VCD-01
  "Graphic Design & Branding Visual Identity": Palette,
  "Editorial & Packaging Design": BookOpen,
  "UI Design & Prototype": Layout,
  "Motion Graphic": Film,
  "Photography, Videography & Film Production": Camera,
  "Digital Illustration": PenTool,
  // IOT-01
  "ESP32 & MicroPython Programming": Cpu,
  "Sensor & Actuator Integration": Radio,
  "IoT Communication (HTTP & MQTT)": Wifi,
  "IoT Dashboard & Flask Web Development": Gauge,
  "SQLite Database, PLC & HMI": SlidersHorizontal,
  // CLD-01
  "Dasar Cloud Computing & Linux Server": Cloud,
  "Virtualisasi, Docker & Containerization": Box,
  "Cloud Storage & Cloud Deployment": UploadCloud,
  "CI/CD Dasar & Monitoring Server": GitBranch,
  "Infrastructure as Code & Cloud Security Dasar": FileCode2,
  // AIS-01
  "Python & Data Collection / EDA": BarChart3,
  "Machine Learning & Deep Learning Dasar": Brain,
  "Natural Language Processing (NLP)": MessageSquareText,
  "Computer Vision": ScanEye,
  "Model Training, Evaluation & Deployment": Gauge,
  // DMS-01
  "Market Research & Buyer Persona": Target,
  "Branding, Copywriting & Content Marketing": Megaphone,
  "Social Media & Video Marketing": Share2,
  "SEO, SEM & Digital Advertising": Search,
  "Marketplace Management & Analytics": ShoppingBag,
  // SEC-01
  "Linux & Network Security": Lock,
  "Infrastructure Hardening & Firewall": ShieldAlert,
  "Vulnerability Assessment & Penetration Testing": Bug,
  "Web Security & Digital Forensics": Terminal,
  "SOC Monitoring & Incident Response": Eye,
};

export function SkillBadgeIcon({ skill }: { skill: string }) {
  const Icon = SKILL_ICON_MAP[skill] ?? Code2;
  return (
    <span className="w-6 h-6 rounded-md bg-red-50/90 text-[#D6001C] flex items-center justify-center shrink-0 mt-0.5">
      <Icon className="w-3.5 h-3.5" strokeWidth={2} />
    </span>
  );
}

export function ToolChip({ tool }: { tool: string }) {
  const logoSrc = TOOL_LOGO_MAP[tool];
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white text-zinc-700 ring-1 ring-zinc-200/80 shadow-[0_1px_2px_rgba(0,0,0,0.03)] text-xs font-medium">
      {logoSrc && (
        <img
          src={logoSrc}
          alt=""
          aria-hidden="true"
          className="w-3.5 h-3.5 object-contain shrink-0"
        />
      )}
      <span>{tool}</span>
    </span>
  );
}
