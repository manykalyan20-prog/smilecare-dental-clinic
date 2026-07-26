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
    title: "Best Dental Clinic in Tirupati",
    subtitle:
      "SmileCare Dental Clinic provides advanced dental care, root canal treatment, dental implants, braces, teeth whitening, and complete family dental services.",
  },
  {
    image: "/images/hero/hero2.jpg",
    title: "Advanced Dental Care with Experienced Dentists",
    subtitle:
      "Modern dental clinic offering painless procedures, latest equipment, and personalized dental treatments.",
  },
  {
    image: "/images/hero/hero3.jpg",
    title: "Dental Implants, Braces & Orthodontics",
    subtitle:
      "Restore your smile with dental implants, orthodontic braces, professional teeth whitening, and cosmetic dentistry.",
  },
  {
    image: "/images/hero/hero4.jpg",
    title: "Complete Family Dental Care",
    subtitle:
      "Quality dental care for children, adults, and senior citizens in Tirupati.",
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
        loop={true}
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

              <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/80 via-emerald-700/60 to-black/40" />

              <div className="absolute inset-0 flex items-center">
                <div className="max-w-7xl mx-auto px-6 w-full text-white">
                  <div className="max-w-2xl">
                    <span className="inline-block bg-emerald-500 px-4 py-2 rounded-full text-sm font-semibold mb-6 shadow-lg">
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
                        href="/#appointment"
                        scroll={true}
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