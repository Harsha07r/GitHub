import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import banner from '../assets/banner.png';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const SwiperLazyCarousel = () => {
  const images = [
    {
      id: 1,
      src: banner,
      alt: "Fitfuel Banner 1",
      caption: "Premium Fitness Supplements"
    },
    {
      id: 2,
      src: "https://picsum.photos/1600/660?random=2",
      alt: "Nature scene 2",
      caption: "Mountain Landscape"
    },
    {
      id: 3,
      src: "https://picsum.photos/1600/660?random=3",
      alt: "Nature scene 3",
      caption: "Ocean View"
    },
    {
      id: 4,
      src: "https://picsum.photos/1600/660?random=4",
      alt: "Nature scene 4",
      caption: "Forest Path"
    }
  ];

  return (
    <div className="container-fluid p-0">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={0}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true, dynamicBullets: true }}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        loop={true}
        className="mySwiper"
        style={{ height: '660px' }}
      >
        {images.map((image) => (
          <SwiperSlide key={image.id}>
            <div className="position-relative h-100">
              <img
                src={image.src}
                className="img-fluid w-100 h-100"
                alt={image.alt}
                loading="lazy"
                style={{ objectFit: 'cover' }}
              />

              {/* Caption */}
              <div 
                className="position-absolute bottom-0 start-0 end-0 text-white p-4"
                style={{
                  background: 'linear-gradient(transparent, rgba(0,0,0,0.7))',
                  zIndex: 3
                }}
              >
                <h2 className="fw-bold">{image.caption}</h2>
                <p className="opacity-75">Slide {image.id}</p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default SwiperLazyCarousel;
