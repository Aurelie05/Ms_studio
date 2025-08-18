import { PageProps } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { useState, useEffect } from "react";
import images from '@/Asset/man-taking-photo-smiling-black-woman-city.jpg'
import Guest from '@/Layouts/GuestLayout';
import "@/Style/Welcome.css"
import studio from "@/Asset/male-photographer-exploring-urban-environment-with-grunge-aesthetic.jpg"
import contenu from '@/Asset/contenu.png'
import code from '@/Asset/programmation.png'
import live from '@/Asset/direct.png'
import lecon from '@/Asset/lecon.png'
import { Users, Camera, Video, CloudDownload } from "lucide-react";
import Footer from '@/Layouts/Footer';

const services = [
  {
    icon: {contenu},
    title: "Creation de contenu",
    description:
      "Transformez vos idées en contenu impactant ! Articles, vidéos, visuels ou campagnes, nous créons pour captiver et inspirer votre audience.",
  },
  {
    icon: {live},
    title: "Développement de plateforme de streaming",
    description:
      "Transformez vos idées en contenu impactant ! Articles, vidéos, visuels ou campagnes, nous créons pour captiver et inspirer votre audience.",
  },
  {
    icon: {code},
    title: "Expertise informatique",
    description:
      "Transformez vos idées en contenu impactant ! Articles, vidéos, visuels ou campagnes, nous créons pour captiver et inspirer votre audience.",
  },
  {
    icon: {lecon},
    title: "Formation",
    description:
      "Transformez vos idées en contenu impactant ! Articles, vidéos, visuels ou campagnes, nous créons pour captiver et inspirer votre audience.",
  },
];
const categories = [
  "Tout",
  "Anniversaire",
  "Articles",
  "Evenement",
  "Standart",
  
];

const portfolioItems = [
  { src: "/images/photo1.jpg", category: "Design" },
  { src: "/images/photo2.jpg", category: "Wedding" },
  { src: "/images/photo3.jpg", category: "Sports" },
  { src: "/images/photo4.jpg", category: "Animal" },
  { src: "/images/photo5.jpg", category: "Fashion" },
  { src: "/images/photo6.jpg", category: "Travels" },
];

const stats = [
  {
    icon: <Users size={36} />, 
    number: "965",
    label: "Happy Customers",
  },
  {
    icon: <Camera size={36} />,
    number: "5k+",
    label: "Photo Sessions",
  },
  {
    icon: <Video size={36} />,
    number: "2k+",
    label: "Video Sessions",
  },
  {
    icon: <CloudDownload size={36} />,
    number: "30k+",
    label: "Archive Photographs",
  },
];


export default function Welcome({
    auth,
    laravelVersion,
    phpVersion,
}: PageProps<{ laravelVersion: string; phpVersion: string }>) {
    const handleImageError = () => {
        document
            .getElementById('screenshot-container')
            ?.classList.add('!hidden');
        document.getElementById('docs-card')?.classList.add('!row-span-1');
        document
            .getElementById('docs-card-content')
            ?.classList.add('!flex-row');
        document.getElementById('background')?.classList.add('!hidden');
    };

   
    const [selectedCategory, setSelectedCategory] = useState("All");

    const filteredItems =
      selectedCategory === "All"
        ? portfolioItems
        : portfolioItems.filter((item) => item.category === selectedCategory);
  

    return (
        <Guest>
            <div className='containerwelcome'>
              <div className='element1'>
                  <img src={images} alt="" />
              </div>
              <section className="about-us">
                <div className="container">
                  {/* Haut : titre + ligne + icône */}
                  <div className="header">
                    <div className="left">
                      <p className="subtitle">Ms'Studio</p>
                      <h2 className="title">À PROPOS DE NOUS</h2>
                    </div>

                    <div className="line-icon-line">
                      <div className="line" />
                      <div className="icon">&#128247;</div>
                      <div className="line" />
                    </div>

                    <div className="right">
                    <p className="desc-short">
                    Bienvenue chez Ms’Studio, là où chaque image raconte votre histoire.
</p>
                    </div>
                  </div>

                  {/* Bas : texte + image */}
                  <div className="content">
                    <div className="text">
                      <p>
                      Ms'STUDIO est un intégrateur prestataire audio
                       visuel spécialisé dans la production de contenu,
                        dans la création de plateforme de streaming et
                         dans l'expertise informatique. MS'STUDIO se
                          penche sur vos besoins, c'est à dire nous
                           développons avec vous votre projet de 
                           communication et le médiatisons le plus 
                           nécessairement possible.
                      </p>
                      <button className="btn">READ MORE</button>
                    </div>

                    <div className="image2">
                      <img src={studio} alt="Studio" />
                    </div>
                  </div>
                </div>
              </section>

              {/* SERVICES SECTION */}
              <section className="bg-[#fffce7] py-16 px-5 flex justify-center">
  <div className="max-w-6xl w-full grid gap-10 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
    {services.map((service, index) => (
      <div
        key={index}
        className="text-center p-5"
      >
        <div className="w-20 h-20 flex items-center justify-center border-2 border-black rounded-full text-3xl mx-auto mb-5">
          <img
            src={
              service.icon.contenu ??
              service.icon.live ??
              service.icon.code ??
              service.icon.lecon ??
              ""
            }
            alt={service.title}
            className="w-8 h-8 object-contain"
          />
        </div>
        <h3 className="font-bold text-lg mb-2">{service.title}</h3>
        <p className="text-sm text-gray-600">{service.description}</p>
      </div>
    ))}
  </div>
</section>


      {/* PORTFOLIO SECTION */}
      <section className="portfolio-section">
        <div className="portfolio-header">
          <div className="left">
            <span className="yellow">Travail exclusif sur</span>
            <h2>MON PORTFOLIO</h2>
          </div>

          {/* <div className="line-icon-line">
            <div className="line" />
            <div className="icon">📷</div>
            <div className="line" />
          </div> */}

          <div className="right">
            {/* <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis nibh
              erat, semper at pretium in, efficitur nec leo.
            </p> */}
          </div>
        </div>

        <div className="filters">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={selectedCategory === cat ? "active" : ""}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="portfolio-grid">
          {filteredItems.map((item, index) => (
            <div key={index} className="portfolio-item">
              <img src={item.src} alt="portfolio" />
            </div>
          ))}
        </div>
      </section>

      <section className="bg-gray-900 text-white py-16">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
        {stats.map((stat, index) => (
          <div key={index} className="flex flex-col items-center gap-2">
            <div className="text-white">{stat.icon}</div>
            <div className="text-3xl font-bold">{stat.number}</div>
            <div className="text-sm text-white/90">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>

            </div>
            <Footer></Footer>
        </Guest>
    );
}
