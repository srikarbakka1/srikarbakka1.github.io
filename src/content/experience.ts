interface ProductArea {
  title?: string;
  href?: string;
  description: string;
  skills: string[];
}

interface Role {
  dates: string;
  title: string;
  company: string;
  href: string;
  areas: ProductArea[];
}

const serviceNow = { company: 'ServiceNow', href: 'https://www.servicenow.com/' };

export const experience: Role[] = [
  {
    ...serviceNow,
    dates: 'March 2025 – Present',
    title: 'Principal Product Manager',
    areas: [
      {
        title: 'Autonomous Agents',
        href: 'https://www.servicenow.com/platform/autonomous-workforce.html',
        description: 'Lead product development and enterprise adoption of autonomous AI agents for IT service operations. Own the agent onboarding and evaluation experience, helping enterprises identify where agents can act reliably and progressively expand their autonomy. Work directly with global enterprises to turn deployment challenges into scalable product capabilities.',
        skills: ['Agentic AI', 'LLM Evals', 'Agent Memory', 'Enterprise Adoption', 'Product Strategy'],
      },
      {
        title: 'Digital Employee Experience',
        description: "One of the first product managers on a new product line focused on improving employees' digital experiences. Built the reference customer program and go-to-market playbook, expanded the product into the US federal market, and led the development of proactive issue detection capabilities.",
        skills: ['0→1 Products', 'Go-to-Market', 'Time-Series Analytics', 'FedRAMP', 'Business Growth'],
      },
    ],
  },
  {
    ...serviceNow,
    dates: 'March 2022 – March 2025',
    title: 'Senior Product Manager',
    areas: [
      {
        title: 'Generative AI & IT Service Management',
        description: "Led the development of some of ServiceNow's earliest generative AI capabilities for IT service professionals, including incident summarization, resolution note generation, and automated knowledge creation. Established evaluation frameworks to measure effectiveness and hallucinations before launch. Also led Workforce Optimization capabilities for enterprise IT service desks.",
        skills: ['Generative AI', 'LLM Evals', 'ITSM', 'Workforce Optimization'],
      },
    ],
  },
  {
    ...serviceNow,
    dates: 'August 2020 – March 2022',
    title: 'Product Manager',
    areas: [
      {
        title: 'Platform Localization',
        description: 'Transitioned from engineering to product management to bring two products I had originally prototyped to market — Dynamic Translation and the Localization Framework. Took both from hackathon prototypes to generally available products within a year, reaching over 1,000 enterprise customers within two years. This work resulted in three granted US patents.',
        skills: ['Machine Translation', '0→1 Products', 'Platform Strategy', 'Patents'],
      },
    ],
  },
  {
    ...serviceNow,
    dates: 'January 2018 – August 2020',
    title: 'Software Engineer',
    areas: [
      {
        description: "Developed capabilities for ServiceNow's core platform, including Service Catalog, and built the original prototypes for Dynamic Translation and the Localization Framework. Started as an engineering intern, building an IoT solution that connected device-reported faults to automated remediation workflows.",
        skills: ['JavaScript', 'C++', 'REST APIs', 'IoT', 'Prototyping'],
      },
    ],
  },
  {
    dates: 'July 2017 – December 2017',
    title: 'System Software Engineering Intern',
    company: 'NVIDIA',
    href: 'https://www.nvidia.com/',
    areas: [
      {
        description: 'Worked on Linux kernel storage drivers across NVIDIA platforms, developing SD card hot-plug support, dynamic mode switching for eMMC, and porting storage capabilities across Linux kernel versions.',
        skills: ['Linux Kernel', 'Device Drivers', 'Systems Engineering'],
      },
    ],
  },
];
