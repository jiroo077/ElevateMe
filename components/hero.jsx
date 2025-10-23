"use client"
import Link from 'next/link'
import React, { useEffect, useRef } from 'react'
import { Button } from './ui/button'
import Image from 'next/image'

const HeroSection = () => {
    const imageRef=useRef(null)
    useEffect(() => {
    const imageElement = imageRef.current;

    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const scrollThreshold = 100;

      if (scrollPosition > scrollThreshold) {
        imageElement.classList.add("scrolled");
      } else {
        imageElement.classList.remove("scrolled");
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
     <section className="w-full pt-36 md:pt-48 pb-10">
      <div className="space-y-6 text-center">
        <div className="space-y-6 mx-auto">
          <h1 className="text-5xl font-bold md:text-6xl lg:text-5xl xl:text-7xl gradient-title animate-gradient">
            An AI Career Platform for
            <br />
            Professional Success
          </h1>
        <p
  className="mx-auto max-w-[750px] text-center md:text-xl font-extrabold leading-relaxed
             tracking-tight text-transparent bg-clip-text
             bg-gradient-to-b from-gray-100 via-gray-300 to-gray-500
             drop-shadow-[0_2px_2px_rgba(0,0,0,0.6)]
             metallic-text"
>
  Elevate your career with 
  <span className="text-transparent bg-clip-text bg-gradient-to-b from-yellow-200 via-yellow-400 to-yellow-600">
    {" "}Personalized Guidance
  </span>, 
  <span className="text-transparent bg-clip-text bg-gradient-to-b from-cyan-200 via-cyan-400 to-cyan-600">
    {" "}Interview Mastery
  </span>, and 
  <span className="text-transparent bg-clip-text bg-gradient-to-b from-pink-200 via-pink-400 to-pink-600">
    {" "}Next‑Gen AI Tools
  </span> for job success.
</p>
        </div>
        <div className="flex justify-center space-x-4">

  <Link href="/dashboard">
    <Button
      size="lg"
      className="relative px-8 h-12 font-semibold text-white rounded-full 
                 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 
                 shadow-lg overflow-hidden
                 transition-all duration-500 ease-in-out
                 hover:scale-105 hover:shadow-[0_0_20px_rgba(168,85,247,0.6)]"
    >
      <span className="relative z-10">Get Started</span>
      <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent 
                       translate-x-[-100%] animate-[shimmer_2s_infinite]"></span>
    </Button>
  </Link>

  <Link href="/contact-us">
    <Button
      size="lg"
      variant="outline"
      className="relative px-8 h-12 font-semibold text-white rounded-full 
                 bg-white/10 backdrop-blur-md border border-white/30 shadow-lg
                 transition-all duration-300 ease-in-out
                 hover:bg-white/20 hover:shadow-white/30 hover:scale-105"
    >
      Contact Us
    </Button>
  </Link>
</div>
        <div className="hero-image-wrapper mt-5 md:mt-0">
          <div ref={imageRef} className="hero-image">
            <Image
              src="/banner2.jpeg"
              width={1280}
              height={720}
              alt="Dashboard Preview"
              className="rounded-lg shadow-2xl border mx-auto"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection