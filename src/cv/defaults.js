// The CV's wording as of January 2027, copied from public/CV_WILLIAM.pdf.
//
// These are starting values only. An entry uses them until any of its CV fields has
// been saved in the admin; from then on the database is the source of truth.

export const CV_PROFILE = {
  name: "Jeremiah William Sebastian",
  email: "j.sebastian.2025@mitb.smu.edu.sg",
  phone: "+65 83175248",
  linkedin: "https://www.linkedin.com/in/jeremiah-williamsebastian/",
  skills:
    "Python, SQL, PostgreSQL, Power BI, KNIME, Machine Learning, Statistical Analysis, Git, AI-Assisted Development (Claude Code), Microsoft Excel (Advanced)",
  languages: "English (Professional, IELTS 7.5), Indonesian (Native), Mandarin (Elementary)",
  workAuthorization: "Singapore (Student Pass), Indonesia (Citizen)",
};

export const CV_DEFAULTS = {
  education: {
    "smu-master-it-business": {
      cvSchool: "Singapore Management University",
      cvPeriod: "Jan 2026 - Apr 2027",
      cvNote: "(Data Science and Analytics Track)",
    },
    "binus-bs-computer-science": {
      cvSchool: "Bina Nusantara University - Indonesia",
      cvPeriod: "Aug 2021 - Aug 2025",
      cvNote: "(Major in Software Engineering, Minor in Mobile Development)",
    },
  },

  project: {
    "machine-learning": {
      showOnCv: false,
      cvTitle: "Customer Churn Prediction for E-Commerce",
      cvBullets: [
        "Building an end-to-end supervised ML pipeline to predict customer churn from behavioural and transactional data using Python and NumPy, with data cleaning and feature engineering completed.",
        "Applying predictive modelling techniques including classification algorithms to identify at-risk customer segments and surface actionable retention insights.",
      ],
    },
    "fraud-detection": {
      showOnCv: true,
      cvTitle: "Fraud Detection Using Supervised Machine Learning Model (KNIME)",
      cvBullets: [
        "Designed custom performance indicators (Behavior Score, Risk Intensity, Average Item Value and Velocity Ratio) to flag anomalies, mirroring real-world KPI design for monitoring business risk",
        "Addressed a 4.4% class imbalance in the dataset using SMOTE, ensuring reliable and consistent model outputs",
        "Evaluated multiple predictive models, identifying the best performer with 92.3% recall, successfully catching 12 of 13 risk cases",
      ],
    },
    "hdb-resale": {
      showOnCv: true,
      cvTitle: "Statistical Reassessment of Value Drivers for HDB In POST-COVID Singapore (SQL, Python, 70K rows)",
      cvBullets: [
        "Conducted data analysis to quantify how an accessibility-based \"Convenience Score\" drove a S$183K valuation gap, translating statistical findings into a clear business narrative for faculty review",
        "Applied ANOVA, Tukey HSD, correlation, and regression techniques to test and validate which value drivers most influenced market outcomes",
        "Presented methodology and findings to faculty, demonstrating ability to turn complex analysis into actionable, stakeholder-ready insights",
      ],
    },
    "query-optimization": {
      showOnCv: false,
      cvTitle: "Query Processing Optimization",
      cvBullets: [
        "Automated extraction of birth-month data from raw date fields via a STORED Generated Column strategy, removing manual calculation overhead while ensuring 100% data accuracy",
        "Redesigned non-SARGable queries into indexed, SARGable predicates, shifting execution from full table scans to efficient index range scans",
        "Achieved a ~15x reduction in logical reads and ~70% reduction in query cost (208,580 to 62,686), demonstrating scalable data-processing efficiency",
      ],
    },
  },

  experience: {
    "essilor-luxottica-planning-intern": {
      cvCompany: "EssilorLuxottica",
      cvTitle: "Regional Business Planning and Analyst Intern (SEAK)",
      cvPeriod: "Jul 2026 - Dec 2026",
      cvBullets: [
        "Diagnosed a wearables double-counting error during weekly Net Sales and orders/shipment trend analysis across 9 markets, partnering with country managers and commercial teams to validate findings; the adopted fix evolved into a standardized reporting framework for process owners",
        "Produced monthly SKU bestseller demand-planning reports and new-launch volume forecasts (e.g., Meta Ray-Bans) by benchmarking comparable product performance, informing supply allocation and factory-planning decisions across 9 markets",
        "Tracked average daily sales trends to anticipate demand shifts and strengthen allocation planning; built a custom back-order report for the Regional Director that improved order-fulfilment visibility and KPI attainment",
        "Presented weekly, monthly and quarterly performance insights to the Director and country managers via PowerPoint decks and live Power BI walkthroughs, iterating design based on stakeholder feedback",
        "Extended a multi-line Power BI reporting platform (Frames, Lens, Instruments) with cross-table data models and DAX measures, cutting regional dashboard cold-refresh time from 20 to 10 minutes",
      ],
    },
    "wisely-software-engineer": {
      cvCompany: "Wisely.id",
      cvLink: "https://www.wisely.id",
      cvTitle: "Founder and Full Stack Engineer",
      cvPeriod: "Feb 2025 - Nov 2025",
      cvBullets: [
        "Designed and built the web application in React with a Supabase backend, including the database schema, database functions and Row Level Security",
        "Created reusable table components and input forms for users to record and review business data",
        "Built a business performance dashboard that converted transactional data into trend reports, enabling owners to identify high-turnover products and inform forward-looking purchasing decisions",
        "Designed automated alerts to flag inventory risk ahead of time, improving timeliness of operational reporting and reducing reactive decision-making",
        "Maintained the underlying data structure to ensure accuracy and consistency of reporting across the business",
      ],
    },
    // The CV lists the two BCA internships as one entry, carried by the backend one.
    "bca-backend-intern": {
      cvCompany: "Bank Central Asia",
      cvTitle: "Software Engineer Intern",
      cvPeriod: "Feb 2024 - Feb 2025",
      cvBullets: [
        "Designed and implemented backend services with Spring Boot 3, building RESTful APIs that support core application features",
        "Built an internationalisation API and a filtering feature",
        "Supported a cross-functional migration of existing BCA services, coordinating with senior engineers to modernise a core system while maintaining business continuity",
        "Improved authentication by moving it from a stateful to a stateless architecture",
        "Developed and refactored web interfaces and input features in AngularJS with Bootstrap during the frontend internship",
      ],
    },
    "bca-frontend-intern": { showOnCv: false },
    "dev4you-thesis": { showOnCv: false },
  },
};
