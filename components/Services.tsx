"use client";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation, EffectCoverflow } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-coverflow';

const sceneryServices = [
  { title: "IT Support", desc: "Reliable troubleshooting and maintenance.", icon: "🛠️" },
  { title: "Infrastructure", desc: "Network setup and stable connectivity.", icon: "🌐" },
  { title: "DevOps & Automation", desc: "Scalable systems and workflows.", icon: "⚙️" },
  { title: "Broadcast Systems", desc: "Streaming and live production setups.", icon: "📡" }
];

export default function Services() {
  return (
    <section id="services" className="py-12 bg-[#030728] overflow-hidden">
      <div className="container mx-auto px-4">
        <h2 className="text-white text-center text-3xl font-bold mb-10">Our Services</h2>
        
        <Swiper
          effect={'coverflow'}
          grabCursor={true}
          centeredSlides={true}
          loop={false}
          slidesPerView={'auto'}
          speed={600} // Smoother transition speed
          coverflowEffect={{
            rotate: 0,
            stretch: 0,
            depth: 100,
            modifier: 2,
            slideShadows: false,
          }}
          pagination={{ clickable: true }}
          navigation={true}
          modules={[EffectCoverflow, Pagination, Navigation]}
          className="service-swiper !pb-12"
        >
          {sceneryServices.map((service, index) => (
            <SwiperSlide key={index} className="max-w-[280px] md:max-w-[320px]">
              {/* Glassmorphism Card - Smaller Padding and Font */}
              <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-xl p-6 flex flex-col items-center text-center shadow-xl h-full transition-all duration-500">
                <div className="text-4xl mb-4">{service.icon}</div>
                
                <h3 className="text-white text-xl font-bold mb-2">
                  {service.title}
                </h3>
                
                <p className="text-slate-400 text-xs leading-relaxed mb-6 flex-grow">
                  {service.desc}
                </p>
                
                <button className="w-full py-2 bg-white text-[#030728] text-sm rounded-lg font-bold hover:bg-transparent hover:text-white border border-white transition-all">
                  Message
                </button>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <style jsx global>{`
        .swiper-slide {
          transition: transform 0.5s ease, opacity 0.5s ease;
          opacity: 0.2; /* Dims the side boxes more for focus */
        }
        .swiper-slide-active {
          opacity: 1 !important;
        }
        /* Make navigation arrows smaller to match the 35% size reduction */
        .swiper-button-next:after, .swiper-button-prev:after {
          font-size: 20px !important;
          font-weight: bold;
        }
        .swiper-button-next, .swiper-button-prev { 
          color: rgba(255,255,255,0.6) !important;
        }
        .swiper-pagination-bullet { background: white !important; width: 8px; height: 8px; }
      `}</style>
    </section>
  );
}