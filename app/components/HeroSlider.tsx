"use client";

import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const slides = [
  {
    image: "/images/hero/hero1.jpg",
    title: "Healthy Smiles Start Here",
    subtitle:
      "Advanced dental care with experienced dentists and modern technology.",
  },
  {
    image: "/images/hero/hero2.jpg",
    title: "Modern Dental Clinic",
    subtitle:
      "Comfortable treatment rooms, latest equipment, and painless procedures.",
  },
  {
    image: "/images/hero/hero3.jpg",
    title: "Beautiful & Confident Smile",
    subtitle:
      "Dental implants, braces, whitening, root canal and complete smile makeover.",
  },
  {
    image: "/images/hero/hero4.jpg",
    title: "Care For The Whole Family",
    subtitle:
      "Quality dental care for children, adults and senior citizens.",
  },
];

export default function HeroSlider() {
  return (
    <section className="relative">
      <Swiper
        modules={[Autoplay, Navigation, Pagination]}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        navigation
        pagination={{ clickable: true }}
        loop
        className="h-[90vh]"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="relative h-[90vh]">
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                priority={index === 0}
                className="object-cover"
              />

              <div className="absolute inset-0 bg-black/50" />

              <div className="absolute inset-0 flex items-center">
                <div className="max-w-7xl mx-auto px-6 text-white">
                  <div className="max-w-2xl">
                    <span className="inline-block bg-blue-600 px-4 py-2 rounded-full text-sm font-semibold mb-6">
                      🦷 SmileCare Dental Clinic
                    </span>

                    <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
                      {slide.title}
                    </h1>

                    <p className="mt-6 text-lg md:text-xl text-gray-200">
                      {slide.subtitle}
                    </p>

                    <div className="mt-8 flex flex-wrap gap-4">
                      <Link
                        href="/contact"
                        className="bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-xl font-semibold transition"
                      >
                        Book Appointment
                      </Link>

                      <Link
                        href="/services"
                        className="border-2 border-white hover:bg-white hover:text-black px-8 py-4 rounded-xl font-semibold transition"
                      >
                        Our Services
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}