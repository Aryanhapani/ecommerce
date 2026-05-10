import React from 'react';
import Image1 from "../../assets/hero/p1.jpg"
import Image2 from "../../assets/hero/p2.jpg"
import Image3 from "../../assets/hero/p3.jpg"
import {Swiper} from 'swiper/react'
import { SwiperSlide } from 'swiper/react';
import 'swiper/css';
import {Navigation,Pagination,Autoplay} from 'swiper/modules'
import 'swiper/css/navigation';
import 'swiper/css/pagination';





const Hero = () => {
  return (
   <>
   <Swiper className='myswiper m-5'pagination={true} slidesPerView={2} spaceBetween={20} autoplay={true} navigation={true} modules={[Navigation,Pagination,Autoplay]}>
    <SwiperSlide>
        <img  src="https://rukminim1.flixcart.com/fk-p-flap/3200/1560/image/131bbb0134242650.png?q=60" alt="" />
    </SwiperSlide>
    <SwiperSlide>
        <img src="https://rukminim1.flixcart.com/fk-p-flap/3200/1560/image/06e157f21bcfa27a.png?q=60" alt="" />
    </SwiperSlide>
    <SwiperSlide>
        <img src="https://rukminim1.flixcart.com/fk-p-flap/3200/1560/image/f590cf2841366ff0.png?q=60" alt="" />
    </SwiperSlide>
    <SwiperSlide>
        <img src="https://rukminim1.flixcart.com/fk-p-flap/3200/1560/image/1c40615890950a47.png?q=60" alt="" />
    </SwiperSlide>
    <SwiperSlide>
        <img src="https://rukminim1.flixcart.com/fk-p-flap/920/448/image/6365c03a6f28c577.png?q=80" alt="" />
    </SwiperSlide>
    <SwiperSlide>
        <img src="https://rukminim1.flixcart.com/fk-p-flap/3200/1560/image/b81faad862745065.jpg?q=60" alt="" />
    </SwiperSlide>
   </Swiper>

   </>
  );
}

export default Hero;
