export interface Service {
  title: string;
  description: string;
  image: string;
}

export const services: Service[] = [
  {
    title: "Software Development",
    description: "Providing end-to-end software development services, from requirements gathering to deployment. I develop robust, scalable, and efficient software solutions tailored to meet your business needs.",
    image: "/software_dev.svg"
  },
  {
    title: "API Development",
    description: "I specialize in developing robust and scalable APIs that serve as the backbone for your applications. Whether it's RESTful or GraphQL, I ensure seamless integration and high performance to meet your business needs.",
    image: "/api_dev.svg"
  },
  {
    title: "Project Management",
    description: "With a strong background in project management, I help ensure that your projects are delivered on time and within budget. From planning to execution, I provide the structure and guidance needed to bring your vision to life.",
    image: "/project_management.svg"
  },
  {
    title: "Data Migration",
    description: "I move data between systems without losing it and without taking you offline. From schema design and legacy data clean-up to staged rollouts and verification, I plan migrations that are reversible, auditable, and safe to run against production.",
    image: "/data_migration.svg"
  },
];