/* ==========================================================================
   EDIT ME — this is the only file you need to touch to update the site.
   Everything below is rendered automatically by script.js.

   ADD A PROJECT  → copy one { ... } block inside `projects` and change the text.
   ADD A SKILL    → copy one { ... } line inside a `techStack` group.
   ADD A CATEGORY → copy a whole { category, items } group.
   ========================================================================== */

const PORTFOLIO = {
  /* ---------- Contact + links ---------- */
  site: {
    name: "Muhammad Ishaque",
    email: "muhammadishaquememon3@gmail.com",
    githubUser: "ishaque-01",
    linkedin: "https://www.linkedin.com/in/muhammad-ishaque-05b2113a2",
    resume: "assets/docs/resume.pdf",
    // Optional: paste a Formspree (or similar) endpoint to send messages without
    // opening the visitor's email app. Leave "" to use the email app (mailto).
    formEndpoint: "",
  },

  /* ---------- Experience & Certifications ---------- */
  experience: [
    {
      role: "Data Science & Analytics Intern",
      company: "DevelopersHub Corporation",
      companyUrl: "https://www.developershubcorp.com",
      badge: "Best Award • 5★",
      period: "March 2026 – April 2026",
      type: "6-Week Intensive Internship",
      location: "Islamabad, Pakistan (Remote)",
      credentialId: "DHC-1411",
      description:
        "Completed a rigorous 6-week program in Data Science & Analytics with exceptional performance recognition. Conducted end-to-end data pipelines, exploratory data analysis (EDA), predictive statistical modeling, and visual reporting.",
      highlights: [
        "Honored with the prestigious 'Best Award' (5-Star Recognition) for outstanding technical performance and project execution.",
        "Engineered statistical models and data processing pipelines using Python, Pandas, NumPy, and Scikit-learn.",
        "Constructed automated exploratory data analysis routines and presentation-ready executive visual dashboards.",
        "Officially approved and certified under Verified Credential ID: DHC-1411.",
      ],
      tags: ["Python", "Data Science", "Pandas", "NumPy", "Scikit-learn", "EDA", "Machine Learning"],
      certificatePdf: "assets/docs/DHC Interns Completion Certificate.pdf",
      offerLetterPdf: "assets/docs/DevelopersHub Interns Offer letter-55.pdf",
    },
  ],

  /* ---------- Tech stack ----------
     color : accent colour of the tech badge
     mark  : fallback text shown in the badge mark
     icon  : optional SVG path shown instead of the text mark                      */

  svgPaths: [
    { python: "assets/icons/python.svg" },
  ],
  /* ---------- Education & Coursework ---------- */
  education: {
    university: "Sukkur IBA University",
    degree: "Bachelor of Science in Software Engineering (BS SE)",
    period: "2023 – Present",
    status: "7th Semester / Senior",
    location: "Sukkur, Pakistan",
    description:
      "Rigorous computer science and software engineering program emphasizing clean software architecture, algorithmic rigor, network infrastructure, and enterprise data management.",
    subjects: [
      {
        code: "OOP",
        name: "Object-Oriented Programming",
        icon: "⚡",
        color: "#3179C6",
        description:
          "Designing modular, extensible, and reusable software architectures through clean object paradigms and design patterns.",
        learned: [
          "SOLID Design Principles & Clean Architecture",
          "Encapsulation, Inheritance, Polymorphism & Abstraction",
          "Design Patterns: Factory, Singleton, Observer & Strategy",
          "Robust exception handling & modular code hierarchy",
        ],
        tags: ["Java", "C++", "OOP Design", "Design Patterns"],
      },
      {
        code: "DSA",
        name: "Data Structures & Algorithms",
        icon: "🧩",
        color: "#88BDDF",
        description:
          "Developing optimal algorithms, analyzing asymptotic efficiency, and implementing advanced data structures.",
        learned: [
          "Arrays, Linked Lists, Stacks, Queues, Binary Trees & Graphs",
          "Sorting & Searching (Quicksort, Mergesort, Binary Search)",
          "Dynamic Programming, Recursion & Greedy Algorithms",
          "Big-O Time & Space Complexity analysis & optimization",
        ],
        tags: ["Algorithms", "Data Structures", "Big-O", "Problem Solving"],
      },
      {
        code: "DBMS",
        name: "Database Management Systems",
        icon: "🗄️",
        color: "#3179C6",
        description:
          "Architecting high-integrity relational schemas, ACID-compliant transactions, and high-performance SQL query design.",
        learned: [
          "Relational Schema Design & Entity-Relationship (ER) Modeling",
          "Database Normalization (1NF through BCNF) to eliminate redundancy",
          "Complex SQL queries: Joins, Subqueries, Aggregations, Views & Triggers",
          "ACID transaction management, indexing strategies & concurrency control",
        ],
        tags: ["MySQL", "SQLite", "Relational Schemas", "Query Optimization"],
      },
      {
        code: "CN",
        name: "Computer Networks",
        icon: "🌐",
        color: "#88BDDF",
        description:
          "Engineering end-to-end communication protocols, routing architectures, and enterprise network topologies.",
        learned: [
          "OSI 7-Layer & TCP/IP protocol suite (TCP, UDP, IP, DNS, HTTP)",
          "IPv4 Subnetting, VLSM & DHCP Relay configurations",
          "Dynamic Routing Protocols (OSPF) & NAT/PAT translation",
          "VLAN segmentation & inter-VLAN routing network simulations",
        ],
        tags: ["Cisco Packet Tracer", "OSPF", "VLANs", "TCP/IP"],
      },
      {
        code: "SE",
        name: "Software Engineering & SDLC",
        icon: "📐",
        color: "#3179C6",
        description:
          "Applying disciplined software methodologies, formal requirements analysis, and system architecture modeling.",
        learned: [
          "Agile, Scrum & Waterfall development methodologies",
          "Software Requirements Specification (SRS) & IEEE guidelines",
          "UML Modeling: Use Case, Class, Sequence & Activity diagrams",
          "Software quality assurance, testing strategies & Git workflows",
        ],
        tags: ["Agile/Scrum", "UML Modeling", "SDLC", "Software QA"],
      },
      {
        code: "OS",
        name: "Operating Systems",
        icon: "⚙️",
        color: "#737369",
        description:
          "Understanding system-level operations, concurrent multi-threading, and hardware resource virtualization.",
        learned: [
          "Process lifecycle, threads, context switching & CPU scheduling",
          "Concurrency, race conditions, semaphores & mutex locks",
          "Virtual memory architecture, paging, segmentation & caching",
          "Deadlock detection, prevention & avoidance algorithms",
        ],
        tags: ["Concurrency", "Multithreading", "Memory Management", "CPU Scheduling"],
      },
    ],
  },

  techStack: [
    {
      category: "Languages",
      items: [
        { name: "Java", mark: "Ja", icon: "assets/icons/java.svg", color: "#3179C6", level: 80 },
        { name: "Python", mark: "Py", icon: "assets/icons/python.svg", color: "#3179C6", level: 75 },
        { name: "JavaScript", mark: "JS", icon: "assets/icons/javascript.svg", color: "#88BDDF", level: 70 },
        { name: "Dart", mark: "Da", icon: "assets/icons/dart.svg", color: "#3179C6", level: 75 },
        { name: "Go", mark: "Go", icon: "assets/icons/go.svg", color: "#88BDDF", level: 25, label: "Learning" },
      ],
    },
    {
      category: "Web & Mobile",
      items: [
        { name: "HTML", mark: "H5", icon: "assets/icons/html.svg", color: "#3179C6", level: 85 },
        { name: "CSS", mark: "C3", icon: "assets/icons/css.svg", color: "#88BDDF", level: 80 },
        { name: "Flutter", mark: "Fl", icon: "assets/icons/flutter.svg", color: "#88BDDF", level: 70 },
        { name: "Android SDK", mark: "An", icon: "assets/icons/android.svg", color: "#3179C6", level: 70 },
      ],
    },
    {
      category: "Data & ML",
      items: [
        { name: "NumPy", mark: "Np", icon: "assets/icons/numpy.svg", color: "#3179C6", level: 65 },
        { name: "Pandas", mark: "Pd", icon: "assets/icons/pandas.svg", color: "#88BDDF", level: 65 },
        { name: "Scikit-learn", mark: "Sk", icon: "assets/icons/scikit-learn.svg", color: "#3179C6", level: 60 },
      ],
    },
    {
      category: "Databases & Tools",
      items: [
        { name: "SQLite", mark: "Sq", icon: "assets/icons/sqlite.svg", color: "#88BDDF", level: 75 },
        { name: "MySQL", mark: "My", icon: "assets/icons/mysql.svg", color: "#3179C6", level: 70 },
        { name: "Firebase", mark: "Fb", icon: "assets/icons/firebase.svg", color: "#CEBC98", level: 60 },
        { name: "Git & GitHub", mark: "Git", icon: "assets/icons/git.svg", color: "#737369", level: 80 },
      ],
    },
  ],

  /* ---------- Projects ---------- */
  projects: [
    {
      id: "inventory",
      title: "Inventory & Sales",
      fullTitle: "Inventory & Sales Management App",
      type: "Android application",
      category: "Mobile",
      artTag: "JAVA / SQLITE",
      artSubtitle: "APP SCREENSHOTS",
      artIndexLabel: "01 — ANDROID",
      artWord: "organize.",
      artMode: "phones",
      artCta: "VIEW ALL 4 SCREENS",
      description:
        "An Android application for managing products, customers, and sales records. Full CRUD operations run on a local SQLite database, with Fragments and Bottom Navigation keeping the interface organized.",
      tags: ["Java", "SQLite", "Android Studio"],
      github:
        "https://github.com/ishaque-01/Inventory-Management-Android-App",
      live: "",
      featured: true,
      architecture:
        "Offline-first native Android architecture leveraging embedded SQLite to ensure immediate ACID transaction guarantees and zero dependency on cloud or internet access.",
      highlights: [
        "Products, customers & sales records with full CRUD on local SQLite storage.",
        "Organized multi-screen interface built with Android Fragments and Bottom Navigation.",
        "ACID-compliant relational schema with real-time stock tracking and transaction totals.",
        "Offline-first retail workflow with local backup safety and zero cloud dependency.",
      ],
      media: {
        label: "Inventory & Sales",
        layout: "portrait",
        screens: [
          {
            title: "Inventory",
            src: "assets/inventory/inventory_page.jpeg",
            width: 702,
            height: 1600,
            alt: "Inventory app showing product names, prices, stock quantities, and bottom navigation.",
          },
          {
            title: "Customers",
            src: "assets/inventory/customers_page.jpeg",
            width: 702,
            height: 1600,
            alt: "Inventory and Sales app customer management screen.",
          },
          {
            title: "Sales",
            src: "assets/inventory/sales_page.jpeg",
            width: 702,
            height: 1600,
            alt: "Inventory and Sales app sales records screen.",
          },
          {
            title: "Sale details",
            src: "assets/inventory/sales_details_page.jpeg",
            width: 702,
            height: 1600,
            alt: "Sale details showing purchased items, quantities, prices, and the transaction total.",
          },
        ],
      },
    },
    {
      id: "ride",
      title: "Ride Price Prediction",
      fullTitle: "Ride Price Prediction System",
      type: "Machine learning application",
      category: "Data & ML",
      artTag: "PYTHON / RANDOM FOREST",
      artSubtitle: "APPLICATION SCREENSHOTS",
      artIndexLabel: "02 — MACHINE LEARNING",
      artMode: "desktop",
      chromeTitle: "AI Ride Fare Estimator",
      artCta: "VIEW ALL 3 SCREENS",
      description:
        "An end-to-end ride fare prediction application powered by Random Forest Regression. A Streamlit interface provides real-time predictions, while interactive Folium maps let users choose pickup and drop-off locations.",
      tags: ["Python", "Random Forest", "Streamlit", "Folium", "Pandas", "NumPy"],
      github: "",
      live: "",
      architecture:
        "End-to-end ML inference pipeline combining Pandas/NumPy geospatial feature engineering, a trained Random Forest Regressor, and an interactive Streamlit + Folium map interface.",
      highlights: [
        "Random Forest Regression model predicting ride fares from spatial and temporal trip features.",
        "Interactive Folium maps allowing users to select pickup and drop-off coordinates visually.",
        "Automated data cleaning and feature preprocessing pipeline built with Pandas and NumPy.",
        "Real-time Streamlit web application displaying instant fare estimates and trip summaries.",
      ],
      media: {
        label: "Ride Price Prediction",
        layout: "landscape",
        screens: [
          {
            title: "Overview",
            src: "assets/ride/overview.png",
            width: 1355,
            height: 653,
            alt: "AI Ride Fare Estimator showing trip location inputs and an interactive map.",
          },
          {
            title: "Trip details",
            src: "assets/ride/trip-details.png",
            width: 1349,
            height: 656,
            alt: "Ride prediction app with pickup and drop-off markers, date, time, and Predict Fare action.",
          },
          {
            title: "Prediction result",
            src: "assets/ride/prediction-result.png",
            width: 1358,
            height: 654,
            alt: "Ride prediction result showing the estimated fare and expanded trip details.",
          },
        ],
      },
    },
    {
      id: "network",
      title: "Scalable ISP Network",
      fullTitle: "Scalable ISP Routing Simulation",
      type: "Network simulation",
      category: "Networking",
      artTag: "CISCO / OSPF",
      artSubtitle: "PACKET TRACER TOPOLOGY",
      artIndexLabel: "03 — NETWORKS",
      artMode: "desktop",
      chromeTitle: "ISP Network Architecture",
      artCta: "EXPLORE THE DIAGRAM",
      description:
        "A three-tier ISP network simulation connecting housing, organizational, and public mall networks to a shared backbone. Dynamic OSPF routing, NAT Overload, and DHCP relay support multiple customer segments.",
      tags: ["Cisco Packet Tracer", "OSPF", "NAT", "DHCP", "VLANs"],
      github:
        "https://github.com/ishaque-01/Scalable-ISP-Routing-Simulation",
      live: "",
      architecture:
        "Hierarchical three-tier network topology modeled after enterprise ISP infrastructure, featuring Core, Distribution, and Customer Access tiers for resilient routing across diverse customer segments.",
      highlights: [
        "Three-tier ISP architecture connecting housing, enterprise, and public mall networks to a shared backbone.",
        "Dynamic multi-area OSPF routing configuration for scalable inter-domain path computation.",
        "NAT Overload (PAT) enabling large-scale private subnet translation to public WAN.",
        "DHCP Relay agents, IEEE 802.1Q VLAN segmentation, and wireless access integration.",
      ],
      media: {
        label: "Scalable ISP Network",
        layout: "landscape",
        screens: [
          {
            title: "Network topology",
            src: "assets/network/topology.png",
            width: 910,
            height: 408,
            alt: "Cisco Packet Tracer topology connecting DNS, web, mail, and DHCP servers through core and distribution routers to customer networks.",
          },
        ],
      },
    },
  ],
};
