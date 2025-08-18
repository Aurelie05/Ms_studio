import React from "react";
import Guest from "@/Layouts/GuestLayout";
import Footer from "@/Layouts/Footer";
import contactImage from "@/Asset/male-photographer-exploring-urban-environment-with-grunge-aesthetic.jpg";

export default function ContactPage() {
  return (
    <Guest>
      {/* Image d'en-tête */}
      <section className="w-full h-[400px] bg-cover bg-center relative" style={{ backgroundImage: `url(${contactImage})` }}>
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
          <h1 className="text-white text-5xl font-bold">Contactez-Nous</h1>
        </div>
      </section>

      {/* Formulaire de contact */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-6 text-gray-800">
            Restons en contact
          </h2>
          <p className="text-center text-gray-500 text-lg mb-16">
            Vous avez une question, un projet ou simplement envie de discuter ? Envoyez-nous un message, nous vous répondrons rapidement !
          </p>

          <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input
              type="text"
              placeholder="Nom *"
              className="border p-3 rounded w-full"
              required
            />
            <input
              type="email"
              placeholder="Email *"
              className="border p-3 rounded w-full"
              required
            />
            <input
              type="tel"
              placeholder="Téléphone"
              className="border p-3 rounded w-full md:col-span-2"
            />
            <textarea
              placeholder="Votre message *"
              className="border p-3 rounded w-full md:col-span-2 h-40"
              required
            ></textarea>
            <button
              type="submit"
              className="bg-yellow-500 text-white font-bold py-3 px-8 rounded hover:bg-yellow-600 md:col-span-2 w-fit"
            >
              Envoyer le message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </Guest>
  );
}
