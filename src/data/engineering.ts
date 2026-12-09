export const engineering = {
  title: "Senior Database Engineer",
  tagline:
    "7+ years across database engineering, cloud data platforms, data engineering, and business intelligence.",
  currentRole: {
    company: "Manulife",
    summary:
      "I focus on building, modernizing, and optimizing enterprise database platforms across SQL Server, PostgreSQL, MongoDB Atlas, Redis, Azure SQL, and Azure Cosmos DB.",
    scope:
      "My work spans performance engineering, cloud modernization, database migrations, high availability and disaster recovery, observability, automation, capacity optimization, and production reliability.",
  },
  focus: {
    intro: "I'm particularly interested in making database platforms smarter and more efficient.",
    items: [
      "Telemetry-driven database optimization",
      "Cosmos DB throughput and capacity optimization",
      "MongoDB Atlas Search",
      "Indexing strategies",
      "Vector search",
      "Automation",
    ],
    closing:
      "I enjoy working at the intersection of database engineering, cloud platforms, FinOps, and emerging AI-driven data technologies.",
  },
  earlier:
    "My earlier experience in Data Engineering and Business Intelligence, including Azure Data Factory, Databricks, Apache Spark, Python, Power BI, and T-SQL, gives me an end-to-end perspective on data, from integration and analytics to the platforms that power them.",
  philosophy: [
    "For me, great database engineering is not just about keeping systems running. It's about creating platforms that are resilient, observable, scalable, automated, and built to evolve.",
  ],
  motto: "Always learning. Always optimizing. Always building.",
};

export type CapabilityGroup = {
  category: string;
  items: string[];
};

export const engineeringCapabilities: CapabilityGroup[] = [
  {
    category: "Databases",
    items: ["SQL Server", "PostgreSQL", "MongoDB Atlas", "Redis", "Azure SQL", "Azure Cosmos DB"],
  },
  {
    category: "Platform & reliability",
    items: [
      "Cloud modernization",
      "Database migrations",
      "High availability & disaster recovery",
      "Observability",
      "Automation",
      "Capacity & FinOps optimization",
    ],
  },
  {
    category: "Data engineering & BI",
    items: ["Azure Data Factory", "Databricks", "Apache Spark", "Python", "Power BI", "T-SQL"],
  },
  {
    category: "Emerging focus",
    items: ["Telemetry-driven optimization", "Vector search", "MongoDB Atlas Search", "AI-driven data platforms"],
  },
];
