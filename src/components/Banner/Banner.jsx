import React from "react";
import { FaCopyright } from "react-icons/fa6";
import { IoFastFood } from "react-icons/io5";
import { MdOutlinePayment } from "react-icons/md";
import { MdOutlineLocalOffer } from "react-icons/md";

const Banner = () => {
  return (
    <div className="min-h-[550px] flex justify-center items-center py-12 sm:py-0">
      <div className="container">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center ">
          {/* image section */}
          <div data-aos="zoom-in">
            <img
              src="https://i.pinimg.com/736x/3b/b3/48/3bb348268f2acd20533fa9f6faf131be.jpg"
              className="max-w-[400px] h-[350px] w-full mx-auto drop-shadow-[-10x_10px_12px_rgba(0,0,0,1)] object-cover object-top"
              alt=""
            />
          </div>
          {/* text details section  */}
          <div className="flex flex-col justify-center gap-6 sm:p-0">
            <h1 data-aos='fade-up' className="text-3xl sm:text-4xl font-bold ">
              Winer Sale upto 50% off
            </h1>
            <p data-aos='fade-up' className="text-sm text-gray-500 tracking-wide leading-5">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsam
              dignissimos est quis veniam eos cupiditate ratione animi
              accusantium laborum fuga?
            </p>
            <div className="">
              <div data-aos="fade-up" className=" flex items-center gap-4">
                <FaCopyright className="text-4xl h-12 w-12 shadow-sm p-4 rounded-full bg-violet-100" />
                <p>Quality Products</p>
              </div>
              <div data-aos="fade-up" className=" flex items-center gap-4">
                <IoFastFood className="mt-2 text-4xl h-12 w-12 shadow-sm p-4 rounded-full bg-yellow-100" />
                <p>Fast Delivery</p>
              </div>
              <div data-aos="fade-up" className=" flex items-center gap-4">
                <MdOutlinePayment className="mt-2 text-4xl h-12 w-12 shadow-sm p-4 rounded-full bg-green-100" />
                <p>Easy Payment method</p>
              </div>
              <div data-aos="fade-up" className=" flex items-center gap-4">
                <MdOutlineLocalOffer className="mt-2 text-4xl h-12 w-12 shadow-sm p-4 rounded-full bg-yellow-100" />
                <p>Get offers</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
