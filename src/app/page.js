import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ServiceCard from "./components/ServiceCard";
import ProjectCard from "./components/ProjectCard";

export default function Home() {
  const services = [
    {
      title: "Architectural & Engineering Design",
      description: "Modern, efficient, and climate-smart designs tailored to client needs."
    },
    {
      title: "Infrastructure Construction & Development",
      description: "Building roads, bridges, drainage systems, and community facilities."
    },
    {
      title: "Technical Consultancy & Project Management",
      description: "Guiding projects from design to delivery with precision and efficiency."
    },
  ];

  const projects = [
    { title: "20 km Feeder Road Rehabilitation", description: "Gakenke District, Rwanda" },
    { title: "Bridge Design & Construction Supervision", description: "East Africa" },
    { title: "Urban Drainage Systems Development", description: "Multiple locations" },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="text-center py-20 bg-gradient-to-r from-blue-600 to-teal-500 text-white">
        <h1 className="text-4xl font-bold mb-4">
          Innovating today for the resilient infrastructure of tomorrow.
        </h1>
        <p className="mb-6">
          MGM Multipurpose Ltd is a private construction company based in Rwanda, 
          serving East Africa with innovative, sustainable, and affordable 
          infrastructure solutions.
        </p>
        <div className="space-x-4">
          <button className="bg-white text-blue-600 px-6 py-3 rounded font-semibold hover:bg-gray-200">
            Explore Our Services
          </button>
          <button className="bg-transparent border border-white px-6 py-3 rounded hover:bg-white hover:text-blue-600 transition">
            Contact Us
          </button>
        </div>
      </section>

      {/* Services */}
      {/* <section id="services" className="py-20 px-10">
        <h2 className="text-3xl font-bold text-center mb-10">Our Services</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <ServiceCard key={index} title={service.title} description={service.description} />
          ))}
        </div>
      </section> */} <ServiceCard/>

      {/* Projects */}
      {/* <section id="projects" className="py-20 px-10 bg-gray-100">
        <h2 className="text-3xl font-bold text-center mb-10">Projects</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={index} title={project.title} description={project.description} />
          ))}
        </div>
      </section> */}<ProjectCard/>

      <Footer />
    </div>
  );
}
