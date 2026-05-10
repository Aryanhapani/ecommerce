import React from 'react';
import Banner from '../../assets/Banner.png';

const Bannerimg={
    backgroundImage:`url(${Banner})`,
    backgroundPostion:"center",
    backgroundRepeat:"no-repeat",
    backgroundSize:"cover",
    height:"100%",
    width:"100%"
}

const Subscribe = () => {
  return (
    <div data-aos='fade-up' className='mb-20 bg-gray-100 text-white' style={Bannerimg}>
      <div className='container backdrop-blur-sm py-10 '>
        <div className='flex items-center flex-col'>
            <h1 className='text-2xl !text-center sm:text-left sm:text-4xl font-semibold'>Get Notified About New Product </h1>
            <input data-aos='fade-up'  type="text" placeholder='Enetr your Email'
            className='w-[70%] p-2 bg-white text-black mt-10 ' />
        </div>
      </div>
    </div>
  );
}

export default Subscribe;
