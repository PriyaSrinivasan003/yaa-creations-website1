// Service details for the Services page, adapted from yaacreations.com/software-development-services.
// offers: [title, text]; steps: the way we work; perks: short extra points (label shown above them in `perksLabel`).
export const SERVICES = [
  {
    id: 'ai', name: 'AI & Machine Learning', tagline: 'Unlock the power of intelligent automation.',
    intro: 'We help businesses use Artificial Intelligence and Machine Learning to make smarter decisions, automate complex processes, improve customer experience and gain a competitive edge, from the first model to live deployment.',
    offers: [
      ['Custom AI solutions', 'AI applications built around your challenge, from smart assistants and fraud detection to predictive modelling.'],
      ['Machine learning models', 'Supervised, unsupervised and reinforcement learning models that find patterns in complex data.'],
      ['Natural language processing', 'Text understanding, voice recognition, chatbots, translation and sentiment analysis.'],
      ['Computer vision', 'Facial recognition, object detection and visual inspection from images and video.'],
      ['Predictive analytics', 'Use historical data to forecast demand, behaviour and outcomes.'],
      ['Integration and deployment', 'From model training to real-time deployment, joined into your business systems.'],
    ],
    perksLabel: 'Tools and platforms we work with',
    perks: ['OpenAI', 'ChatGPT', 'Gemini', 'Copilot', 'LangChain', 'Ollama', 'Meta AI', 'TensorFlow', 'Snowflake', 'Databricks', 'Alteryx', 'Cursor'],
  },
  {
    id: 'custom', name: 'Custom Software', tagline: 'Turn your vision into innovative digital solutions.',
    intro: 'We do not just develop software, we craft tailored digital experiences. Our team takes the time to understand your business, goals and workflow, then builds software that is precisely aligned, innovative and scalable.',
    offers: [
      ['Enterprise applications', 'Business process optimisation, integration of separate systems, and custom ERP and CRM systems.'],
      ['Web applications', 'Responsive, cloud-native platforms with the advanced functionality your business needs.'],
      ['Mobile applications', 'Native and cross-platform apps, and enterprise mobility tools for your workforce.'],
      ['Legacy modernisation', 'Assess your current systems, migrate without disrupting operations, and improve speed and security.'],
    ],
    steps: ['Discovery', 'Strategy', 'Development', 'Testing', 'Deployment', 'Support'],
    stepNotes: ['A deep conversation about your vision', 'Solution design and technology choices', 'Agile, iterative building', 'Quality assurance and performance checks', 'Smooth rollout and integration', 'Ongoing maintenance and improvement'],
  },
  {
    id: 'web', name: 'Web Applications', tagline: 'Powerful online solutions that grow with you.',
    intro: 'We build dynamic, robust web applications that drive business growth, improve user experience and solve complex problems, combining current technology with considered design.',
    offers: [
      ['Tailored web applications', 'Engineered to your requirements, on architectures that scale as you grow.'],
      ['Enterprise web platforms', 'Custom tools to streamline operations, connect existing systems and show live dashboards.'],
      ['E-commerce applications', 'Custom online stores, secure payment gateway integration and customer management.'],
      ['SaaS development', 'Multi-tenant architectures, subscription and billing management on reliable infrastructure.'],
    ],
    steps: ['Discovery and consultation', 'Design and prototyping', 'Agile development', 'Rigorous testing', 'Deployment and integration', 'Ongoing support'],
    stepNotes: ['Requirements and opportunities mapped', 'UX design and interactive prototypes', 'Short cycles with you involved', 'Quality, performance and security checks', 'Cloud deployment and set-up', 'Maintenance and monitoring'],
    perksLabel: 'Security and compliance',
    perks: ['Advanced security protocols', 'GDPR compliance', 'Data protection standards', 'Regular security audits'],
  },
  {
    id: 'mobile', name: 'Mobile Apps', tagline: 'Mobile experiences people enjoy using.',
    intro: 'We design and build mobile apps that drive engagement, streamline operations and open new opportunities, combining creative design, robust technology and strategic thinking, from the first idea to the app store.',
    offers: [
      ['Native apps', 'iOS (Swift) and Android (Kotlin), tuned for each platform with native UI and UX.'],
      ['Cross-platform apps', 'React Native, Flutter and Xamarin: one codebase with near-native performance.'],
      ['Enterprise mobile apps', 'Custom business tools, secure mobility, backend integration, strong authentication and data protection.'],
    ],
    steps: ['Deep discovery', 'User-centric design', 'Scalable architecture', 'Continuous innovation'],
    stepNotes: ['A close look at your business needs', 'Interfaces that drive engagement', 'Apps built to last', 'Development that adapts as you do'],
    perksLabel: 'What you get',
    perks: ['Concept to app store launch', 'Efficient, lightweight apps', 'Security-first approach', 'Ongoing updates and support'],
  },
  {
    id: 'uiux', name: 'UI/UX Design', tagline: 'Digital experiences that inspire, engage and convert.',
    intro: 'We do not just design interfaces. We create meaningful experiences that connect your brand with users, blending creativity, user psychology and sound design principles.',
    offers: [
      ['User experience design', 'User research, journey mapping, interaction design and usability testing.'],
      ['User interface design', 'Brand-aligned visual design, responsive layouts, design systems, prototypes and accessible interfaces.'],
      ['Product design strategy', 'Turning ideas into viable products with design sprints and competitive analysis.'],
    ],
    steps: ['Discovery and research', 'Strategy and concepts', 'Design and prototyping', 'Validation and iteration'],
    stepNotes: ['Stakeholder interviews, user research, market analysis', 'User journeys and first concepts', 'Information architecture, wireframes, visual design', 'Usability tests, feedback and refinement'],
    perksLabel: 'What we hand over',
    perks: ['User research reports', 'User journey maps', 'Wireframes', 'Interactive prototypes', 'High-fidelity designs', 'Design systems', 'Design specifications'],
  },
  {
    id: 'support', name: 'Maintenance & Support', tagline: 'Systems that run smoothly, efficiently and securely.',
    intro: 'Our proactive approach keeps your digital systems at peak performance, secure and aligned with your business, with fast resolution of issues to keep downtime low.',
    offers: [
      ['System maintenance', 'Round-the-clock health monitoring, performance tuning, regular health checks and infrastructure care.'],
      ['Technical support', 'A dedicated team by phone, email and live chat, with rapid response and clear escalation.'],
      ['Updates and patches', 'Security patches, version upgrades and compatibility checks with minimal downtime.'],
      ['Cybersecurity', 'Continuous monitoring, threat detection, security audits, vulnerability assessments and compliance.'],
    ],
    steps: ['Initial assessment', 'Custom maintenance plan', 'Continuous monitoring', 'Proactive resolution', 'Periodic reporting'],
    stepNotes: ['A full technical audit and performance baseline', 'Risk planning and an optimisation roadmap', 'Real-time tracking and automated alerts', 'Problems caught early, with little disruption', 'Performance analytics and recommendations'],
  },
  {
    id: 'staff', name: 'Staff Augmentation', tagline: 'Top-tier tech talent for your team.',
    intro: 'We bridge the talent gap with carefully matched professionals who fit into your existing teams, giving you flexible, expert capacity exactly when you need it.',
    offers: [
      ['Software development', 'Full-stack, frontend, backend and mobile developers, and DevOps engineers.'],
      ['Design and UX', 'UX/UI designers, product designers, interaction designers and design system experts.'],
      ['Quality assurance', 'Manual testers, automation engineers, performance and security testing specialists.'],
      ['Cloud and infrastructure', 'Architects, cloud engineers, network security specialists and system administrators.'],
      ['Data and analytics', 'Data scientists, machine learning engineers, BI analysts and data visualisation experts.'],
    ],
    steps: ['Skill assessment', 'Cultural matching', 'Performance monitoring'],
    stepNotes: ['Technical ability, past work and communication', 'Fit with your culture and team dynamics', 'Regular reviews and client satisfaction checks'],
    perksLabel: 'Why teams choose it',
    perks: ['Flexible engagement', 'Expert matching', 'Rapid deployment', 'Lower recruitment overhead'],
  },
];

// [group, [[name, icon file in public/tech], ...]]
export const TECH_GROUPS = [
  ['Backend', [['Java', 'java'], ['Python', 'python'], ['.NET', 'dotnet'], ['Node.js', 'nodejs']]],
  ['Frontend', [['React', 'react'], ['Next.js', 'nextjs'], ['Angular', 'angular'], ['Vue.js', 'vuejs']]],
  ['Mobile', [['Swift', 'swift'], ['Kotlin', 'kotlin'], ['React Native', 'react-native'], ['Flutter', 'flutter']]],
  ['Cloud', [['AWS', 'aws'], ['Azure', 'azure'], ['Google Cloud', 'googlecloud']]],
  ['Databases', [['MySQL', 'mysql'], ['PostgreSQL', 'postgresql'], ['MongoDB', 'mongodb']]],
  ['DevOps', [['Docker', 'docker'], ['Kubernetes', 'kubernetes'], ['Jenkins', 'jenkins']]],
];
