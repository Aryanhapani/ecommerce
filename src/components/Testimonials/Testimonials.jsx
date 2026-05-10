
import Slider from "react-slick";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";


 const testimonialsData = [
  {
    id: 1,
    name: "Rahul Sharma",
    text: "Amazing quality and fast delivery. I really loved the product and customer support was also very helpful.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-JHaPsZpfATUuljxk5KO7KDuvKfVJtJFTug&s",
  },
  {
    id: 2,
    name: "Priya Patel",
    text: "The website design is clean and easy to use. Shopping experience was smooth and simple.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2o7pQHSAFtCjXMVU04uJqvukPH1fOcJX2qg&s",
  },
  {
    id: 3,
    name: "Amit Verma",
    text: "Best ecommerce store I have used recently. Products are affordable and look exactly like the images.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuVOzJYKy3VLAb2kmr-W6Lg0RSEgsA7ZhZiQ&s",
  },
  {
    id: 4,
    name: "Sneha Kapoor",
    text: "Very satisfied with the service. The product packaging and delivery timing were excellent.",
    img: "data:image/jpeg;base64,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",
  },
  {
    id: 5,
    name: "Karan Mehta",
    text: "Great collection and smooth user experience. I will definitely shop again from this store.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGNrUVgwj43hKgdZAtUiftHlUmtZwgQvtxBA&s",
  },
];

const Testimonials = () => {

    var settings={
        dots:true,
        arrows:false,
        infinite:true,
        speed:500,
        slidesToScroll:1,
        autoplay:true,
        autoplaySpeed:2000,
        cssEase:"linear",
        pauseOnHover:true,
        pauseOnFocus:true,
        responsive:[ 
        {
            breakpoint:10000,
            settings:{
                slidesToShow:3,
                slidesToScroll:1,
                infinte:true,


            },
        
        },
        {
            breakpoint:1024,
            settings:{
                slidesToShow:2,
                slidesToScroll:1,
                initialSlide:2,


            },
        
        },
        {
            breakpoint:640,
            settings:{
                slidesToShow:1,
                slidesToScroll:1,
              


            },
        
        },

    ],
    }
  return (
    <div className=' py-10 mb-10'>
    <div className='container'>
        {/* header section  */}
         <div className='text-center mb-10 max-w-[1000px] mx-auto'>
        <p data-aos="fade-up" className='text-sm text-[rgb(var(--primary))]'>what our customers are saying </p>
        <h1 data-aos="fade-up" className='text-3xl font-bold'>Testimonials</h1>
        <p data-aos="fade-up" className='text-xs text-gray-400'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Odio eius voluptatum voluptatem? Aut optio vel aspernatur, cumque doloremque inventore nesciunt.</p>
      </div>

      {/* Testimonial card  */}
      <div data-aos='fade-up'>
        <Slider {...settings}>
            {testimonialsData.map((data)=>(
                <div className="my-6">
          <div key={data.id} className='flex flex-col gap-4 items-center shadow-lg py-8 px-6 mx-4 rounded-xl bg-[rgb(var(--primary)/0.1)] relative'>
            <div className="mb-4">
                <img src={data.img} alt="" 
                className="rounded-full w-20 h-20 object-cover items-center object-top"/>
            </div>
           
                    <p className="text-xs text-gray-400">{data.text}</p>
                <h1 className="text-xl font-bold text-black/80">{data.name}</h1>
               
            <p className="text-black/20 text-9xl font-serif absolute top-0 right-0"></p>

          </div>
          </div>
            ))}
        </Slider>
      </div>
    </div>
    </div>
  );
}

export default Testimonials;
