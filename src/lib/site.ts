export const PHONE_DISPLAY = "+91 78018 84223";
export const PHONE_TEL = "tel:+917801884223";
export const WHATSAPP_URL =
  "https://wa.me/917801884223?text=" +
  encodeURIComponent("Hello Rudra Automation, I would like to discuss a requirement.");
export const ADDRESS_LINES = [
  "101, Snehvatika Society,",
  "Navagam, Kamrej,",
  "Surat, Gujarat – 394185",
];

export const SERVICE_OPTIONS = [
  "Industrial Automation",
  "Factory Automation",
  "PLC / HMI / SCADA",
  "Industrial Instrumentation",
  "Process & Safety Valves",
  "WQMS / CEMS / AQMS",
  "Industrial IoT",
  "Data Logger Systems",
  "Other",
] as const;

export type ServiceIcon =
  | "wrench"
  | "factory"
  | "cpu"
  | "gauge"
  | "valve"
  | "leaf"
  | "wifi"
  | "chart";

export interface Service {
  id: string;
  no: string;
  title: string;
  icon: ServiceIcon;
  summary: string;
  option: (typeof SERVICE_OPTIONS)[number];
  note?: string;
  tags?: string[];
  provide: string[];
  applications: string[];
  benefits: string[];
  help: string;
}

export const SERVICES: Service[] = [
  {
    id: "industrial-automation",
    no: "01",
    title: "Industrial Automation Services",
    icon: "wrench",
    option: "Industrial Automation",
    summary:
      "Troubleshooting, modification and optimization of existing control systems to improve reliability and reduce downtime.",
    provide: [
      "Troubleshooting of existing control systems",
      "Modification of control logic and panels",
      "Optimization of running automation systems",
    ],
    applications: ["Existing plant control systems", "Production and process equipment", "Automation upgrades"],
    benefits: ["Improved reliability", "Reduced downtime", "Better system performance"],
    help: "Share the issue you are facing with your current control system, and our engineers will assess it and recommend the right correction or upgrade.",
  },
  {
    id: "factory-automation",
    no: "02",
    title: "Factory Automation",
    icon: "factory",
    option: "Factory Automation",
    summary:
      "Design and implementation of automated solutions for production lines, material handling and process control.",
    provide: ["Automation design for production lines", "Material handling automation", "Process control implementation"],
    applications: ["Production lines", "Material handling", "Process control"],
    benefits: ["Consistent production", "Less manual intervention", "Improved efficiency"],
    help: "Tell us about the line or process you want to automate, and we will work with you from design through implementation.",
  },
  {
    id: "plc-hmi-scada",
    no: "03",
    title: "PLC, HMI & SCADA Systems",
    icon: "cpu",
    option: "PLC / HMI / SCADA",
    summary:
      "Programming, upgrades, migration, configuration, commissioning, maintenance and supply of PLC, HMI and SCADA systems.",
    note: "Authorized Channel Partner of Renu Electronics Pvt. Ltd., Pune, India",
    provide: [
      "PLC, HMI and SCADA programming",
      "Upgrades and migration of existing systems",
      "Configuration and commissioning",
      "Maintenance and supply",
    ],
    applications: ["Machine control", "Plant monitoring and supervision", "Legacy system migration"],
    benefits: ["Clear operator visibility", "Up-to-date control platforms", "Single partner for supply and service"],
    help: "Whether you need a new system, a migration or support on an existing one, our team can program, configure and commission it.",
  },
  {
    id: "instrumentation",
    no: "04",
    title: "Industrial Instrumentation",
    icon: "gauge",
    option: "Industrial Instrumentation",
    summary: "Supply, calibration, maintenance and servicing of field instruments.",
    tags: ["Transmitters", "Flowmeters", "Level", "Pressure", "Temperature", "Weighing balances", "Tank weighing"],
    provide: ["Supply of field instruments", "Calibration", "Maintenance and servicing"],
    applications: [
      "Transmitters and flowmeters",
      "Level, pressure and temperature instruments",
      "Weighing balances and tank weighing systems",
    ],
    benefits: ["Accurate measurement", "Dependable field instruments", "Planned maintenance"],
    help: "Send us your instrument list or service requirement and we will advise on supply, calibration or servicing.",
  },
  {
    id: "valves",
    no: "05",
    title: "Industrial Process & Safety Valves",
    icon: "valve",
    option: "Process & Safety Valves",
    summary: "Supply, testing, calibration and maintenance of process and safety valves.",
    note: "Safe • Leak-Free • Reliable Operation",
    tags: ["Gate", "Globe", "Ball", "Butterfly", "Control", "Safety / relief"],
    provide: ["Supply of valves", "Testing and calibration", "Maintenance"],
    applications: [
      "Gate, globe and ball valves",
      "Butterfly and control valves",
      "Safety / relief valves",
    ],
    benefits: ["Safe operation", "Leak-free performance", "Reliable process control"],
    help: "Let us know the valve types and service you need, from supply to testing and maintenance.",
  },
  {
    id: "monitoring",
    no: "06",
    title: "WQMS, CEMS & AQMS",
    icon: "leaf",
    option: "WQMS / CEMS / AQMS",
    summary:
      "Supply, installation and integration of water quality, continuous emission and ambient air quality monitoring systems.",
    tags: ["Plant SCADA", "DCS", "Data connectivity", "Regulatory reporting"],
    provide: [
      "Water Quality Monitoring Systems (WQMS)",
      "Continuous Emission Monitoring Systems (CEMS)",
      "Ambient Air Quality Monitoring Systems (AQMS)",
    ],
    applications: ["Environmental monitoring", "Integration with plant SCADA and DCS", "Regulatory reporting systems"],
    benefits: ["Continuous visibility of parameters", "Connected monitoring data", "Support for reporting needs"],
    help: "Tell us which parameters you must monitor and where data needs to go, and we will plan supply, installation and integration.",
  },
  {
    id: "iiot",
    no: "07",
    title: "Industrial IoT",
    icon: "wifi",
    option: "Industrial IoT",
    summary:
      "Remote monitoring, data logging, dashboards, analytics, predictive maintenance and performance optimization.",
    provide: ["Remote monitoring", "Data logging and dashboards", "Analytics"],
    applications: ["Predictive maintenance", "Performance optimization", "Multi-machine visibility"],
    benefits: ["Data-driven decisions", "Early warning of issues", "Visibility from anywhere"],
    help: "Share which machines or parameters you want to see remotely, and we will propose a suitable IoT setup.",
  },
  {
    id: "data-logger",
    no: "08",
    title: "Data Logger Systems",
    icon: "chart",
    option: "Data Logger Systems",
    summary: "Universal analog input data logger systems.",
    tags: ["4 Channel", "8 Channel", "16 Channel", "24 Channel"],
    provide: ["Universal analog input data loggers", "4, 8, 16 and 24 channel options"],
    applications: ["Process parameter recording", "Monitoring of analog signals", "Record keeping"],
    benefits: ["Recorded process history", "Flexible channel options", "Easier analysis"],
    help: "Tell us how many signals you need to record and we will suggest the right channel option.",
  },
];
