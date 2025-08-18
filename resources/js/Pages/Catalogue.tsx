import React from "react";
import Guest from "@/Layouts/GuestLayout";
import Footer from "@/Layouts/Footer";
import banner from "@/Asset/male-photographer-exploring-urban-environment-with-grunge-aesthetic.jpg"; // 👉 Image d’intro à ajouter
// import photo from "@/Asset/photo";

const photos = [
  "/images/photo1.jpg",
  "/images/photo2.jpg",
  "/images/photo3.jpg",
  "/images/photo4.jpg",
  "/images/photo5.jpg",
  "/images/photo6.jpg",
  "/images/photo7.jpg",
  "/images/photo8.jpg",
  // ajoute ici toutes tes photos
];
export default function CataloguePage() {
  return (
    <Guest>
      {/* Header */}
      <div className="relative h-[400px] w-full mb-12">
        <img
          src= {banner}
          alt="Catalogue Banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <h1 className="text-white text-5xl font-bold">Catalogue Visuel</h1>
        </div>
      </div>

      {/* Galerie */}
      <section className="bg-gradient-to-br from-[#fefae0] to-[#fff] py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
            Explorez nos réalisations
          </h2>
          <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
            {photos.map((src, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-xl shadow-md hover:shadow-2xl transition-all duration-500 group relative break-inside-avoid"
              >
                <img
                  src={src}
                  alt={`photo ${index + 1}`}
                  className="w-full h-auto object-cover transform group-hover:scale-105 group-hover:rotate-1 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </Guest>
  );
}
