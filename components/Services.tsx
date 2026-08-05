"use client";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation, EffectCoverflow } from 'swiper/modules';
import Link from 'next/link';
import { 
  Wrench, 
  Network, 
  Video, 
  HardDrive, 
  Cpu, 
  Radio 
} from 'lucide-react';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-coverflow';

const sceneryServices = [
  {
    title: "Managed IT Support",
    desc: "Computer repairs, malware removal, system upgrades & ongoing maintenance.",
    icon: Wrench,
    iconColor: "text-blue-400"
  },
  {
    title: "Network Infrastructure",
    desc: "Wi-Fi installation, router setups, structured cabling & stable connectivity.",
    icon: Network,
    iconColor: "text-emerald-400"
  },
  {
    title: "CCTV & Security",
    desc: "Smart surveillance systems, remote monitoring & secure access control.",
    icon: Video,
    iconColor: "text-purple-400"
  },
  {
    title: "Data Recovery & Backup",
    desc: "Retrieve lost files from damaged drives & automate secure cloud backups.",
    icon: HardDrive,
    iconColor: "text-amber-400"
  },
  {
    title: "Web & Software Solutions",
    desc: "Custom websites, business apps, and intelligent system automation.",
    icon: Cpu,
    iconColor: "text-cyan-400"
  },
  {
    title: "Broadcast Systems",
    desc: "Professional AV setups, live streaming tech & event production support.",
    icon: Radio,
    iconColor: "text-rose-400"
  }
];

export default function Services() {
  return (
    <section id="services" className="py-16 bg-[#030728] overflow-hidden">
      <div className="container mx-auto px-4">
        
        {/* Section Header */}
        <div className="text-center mb-10">
          <h2 className="text-white text-3xl md:text-4xl font-extrabold mb-3">
            Our Core Services
          </h2>
          <p className="text-slate-400 text-sm md:text-base max-w-lg mx-auto mb-6">
            Reliable tech solutions tailored for homes, small businesses, and enterprise setups across JHB & PTA.
          </p>
          
          <Link 
            href="/services" 
            className="inline-block px-5 py-2 text-xs md:text-sm font-semibold text-emerald-400 border border-emerald-500/30 rounded-full hover:bg-emerald-500/10 transition-all"
          >
            Explore All Services →
          </Link>
        </div>

        {/* Swiper Slider */}
        <Swiper
          effect={'coverflow'}
          grabCursor={true}
          centeredSlides={true}
          loop={false}
          slidesPerView={'auto'}
          speed={600}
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
          className="service-swiper !pb-14"
        >
          {sceneryServices.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <SwiperSlide key={index} className="max-w-[280px] md:max-w-[320px]">
                <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col items-center text-center shadow-2xl h-full transition-all duration-500 hover:border-emerald-500/50">
                  
                  {/* Icon Container */}
                  <div className="p-3.5 mb-4 bg-white/5 rounded-xl border border-white/10 flex items-center justify-center">
                    <IconComponent className={`w-7 h-7 ${service.iconColor}`} />
                  </div>

                  <h3 className="text-white text-lg font-bold mb-2">
                    {service.title}
                  </h3>
                  <p className="text-slate-400 text-xs leading-relaxed mb-6 flex-grow">
                    {service.desc}
                  </p>
                  <Link
                    href="/contact"
                    className="w-full py-2.5 bg-white text-[#030728] text-xs font-bold rounded-lg hover:bg-emerald-400 hover:text-[#030728] transition-all"
                  >
                    Book Service
                  </Link>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>

      <style jsx global>{`
        .swiper-slide {
          transition: transform 0.5s ease, opacity 0.5s ease;
          opacity: 0.25;
        }
        .swiper-slide-active {
          opacity: 1 !important;
        }
        .swiper-button-next:after, .swiper-button-prev:after {
          font-size: 18px !important;
          font-weight: bold;
        }
        .swiper-button-next, .swiper-button-prev { 
          color: rgba(255,255,255,0.7) !important;
        }
        .swiper-pagination-bullet { 
          background: rgba(255,255,255,0.4) !important; 
          width: 8px; 
          height: 8px; 
        }
        .swiper-pagination-bullet-active {
          background: #10b981 !important;
          width: 20px !important;
          border-radius: 4px !important;
        }
      `}</style>
    </section>
  );
}