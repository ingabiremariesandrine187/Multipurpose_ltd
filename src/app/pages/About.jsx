import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function About() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <Navbar />

      <section className="py-20 px-10 max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">About Us</h1>
        <p className="mb-4">
          MGM Multipurpose Ltd is a private construction company headquartered in Rwanda and operating across the East African region.
        </p>
        <p className="mb-4">
          Our mission is to deliver safe, sustainable, and climate-resilient infrastructure that improves lives, strengthens communities, and promotes long-term development.
        </p>
        <p className="mb-4">
          We specialize in Architectural and engineering design, Infrastructure construction, and Technical consultancy & project management. At MGM, we combine innovation, technical expertise, and local knowledge to create infrastructure that is cost-effective and future-ready.
        </p>
      </section>

      <Footer />
    </div>
  );
}
