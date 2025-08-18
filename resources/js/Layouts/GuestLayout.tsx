import ApplicationLogo from '@/Components/ApplicationLogo';
import { Link } from '@inertiajs/react';
import React, { useEffect, useState } from "react";
import { PropsWithChildren } from 'react';
import logo from '@/Asset/logo (2)-C27CAmYu.png'
import "@/Style/Guest.css"
// import "aos/dist/aos.css";
// import AOS from "aos";

export default function Guest({ children }: PropsWithChildren) {

    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
      const onScroll = () => {
        setScrolled(window.scrollY > 50);
      };
      window.addEventListener("scroll", onScroll);
      return () => window.removeEventListener("scroll", onScroll);
      
    }, []);


    
    
    
    return (
        <div className='guest'>
            <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
            <div className='menu'>
                <img src={logo} alt="" />
                <div className='menu2'>
                    <ul>
                        <li onClick={ () => window.open('/','_self')}>Accueil</li>
                        <li onClick={ () => window.open('/services','_self')}>Services</li>
                        <li onClick={ () => window.open('/catalogue','_self')}>Catalogue</li>
                        <li onClick={ () => window.open('/contact','_self')}>Contact</li>
                    </ul>
                </div>

            </div>
            </nav>

            <div>
                {children}
            </div>
        </div>
    );
}
