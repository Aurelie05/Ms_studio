import React from "react";
import Guest from "@/Layouts/GuestLayout";
import Footer from "@/Layouts/Footer";
import photo from "@/Asset/photo.jpg";
import banner from "@/Asset/male-photographer-exploring-urban-environment-with-grunge-aesthetic.jpg"; // 👉 Image d’intro à ajouter

const services = [
  {
    title: "Creation de contenu",
    description:
      "Our studio sessions offer premium indoor setups with expert lighting, high-end equipment, and professional guidance to make you look your best.",
    image: photo,
  },
  {
    title: "Développement de plateforme de streaming",
    description:
      "Natural settings, candid moments, and golden-hour light — we capture your essence in beautiful outdoor environments tailored to your style.",
    image: photo,
  },
  {
    title: "Expertise informatique",
    description:
      "From short reels to full productions, our team handles filming, directing, and editing for commercial, artistic, or personal use.",
    image: photo,
  },
  {
    title: "Formation",
    description:
      "We enhance your images with advanced retouching, color correction, and artistic finishes that maintain authenticity and style.",
    image: photo,
  },
];

export default function ServicesPage() {
  return (
    <Guest>
      {/* Hero Image Section */}
      <div className="relative h-[400px] w-full">
        <img
          src={banner}
          alt="MS'Studio Services"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
          <h1 className="text-white text-5xl font-extrabold">Nos Services</h1>
        </div>
      </div>

      {/* Services Section */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-6 text-gray-800">
            Explorez l’univers Ms’Studio
        </h2>
        <p className="text-center text-gray-500 text-lg mb-16">
            Chez Ms’Studio, chaque service est pensé pour sublimer votre image. Que ce soit en studio, en extérieur ou en vidéo, notre expertise vous garantit des prestations créatives, professionnelles et inoubliables.
        </p>


          <div className="flex flex-col gap-16">
            {services.map((service, index) => (
              <div
                key={index}
                className={`flex flex-col lg:flex-row items-center gap-10 ${
                  index % 2 !== 0 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full lg:w-1/2 rounded-xl shadow-md object-cover"
                />
                <div className="lg:w-1/2">
                  <h3 className="text-3xl font-bold text-gray-800 mb-4">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-base leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </Guest>
  );
}
