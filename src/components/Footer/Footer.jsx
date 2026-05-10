import React from 'react';
import Banner from '../../assets/banner.png'
import Logo from "../../assets/new.png";
import {
    FaFacebook,
    FaInstagram,
    FaLinkedin,
    FaLocationArrow,
    FaMobileAlt,
} from 'react-icons/fa'



const Bannerimg={
    backgroundImage:`url(${Banner})`,
    backgroundPostion:"center",
    backgroundRepeat:"no-repeat",
    backgroundSize:"cover",
    height:"100%",
    width:"100%"
}

const FooterLinks=[
    {
        title:"Home",
        link:"/#",
    },
    {
        title:"About",
        link:"/#about",
    },
    {
        title:"Contact",
        link:"/#contact",
    },
    {
        title:"Blog",
        link:"/#blog"
    }
]

const Footer = () => {
  return (
    <div style={Bannerimg} className='text-white mb-20'>
      <div className='container'>
          <div data-aos="zoom-in" className='grid md:grid-cols-3 pb-44 pt-5'>
        {/* company details  */}
           <div className='py-8 px-4'>
             <h1 className='sm:text-3xl text-xl font-bold sm:text-left text-justify mb-3 flex items-center gap-3'>
                <img src={Logo} alt="" className='max-w-[100px]' />
                Novaldeals</h1>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Qui, consequatur dicta voluptas velit eveniet nulla.</p>
           </div>
           
        {/* Footer Link details  */}
        <div className='grid grid-cols-2 sm:grid-cols-3 col-span-2 md:pl-10'>
            <div>
                <div className='py-8 px-4'>
                    <h1 className='sm:text-3xl text-xl font-bold text-justify mb-3'>Improtant Links</h1>
                    <ul className='flex flex-col gap-3'>
                        {
                            FooterLinks.map((link)=>(
                                <li className='cursor-pointer hover:text-black/80 hover:translate-x-1 duration-300 text-gray-200' key={link.title}>
                                    <span>{link.title}</span>
                                </li>
                            ))
                        }
                    </ul>
                </div>
            </div>
             <div>
                <div className='py-8 px-4'>
                    <h1 className='sm:text-3xl text-xl font-bold text-justify mb-3'>Links</h1>
                    <ul className='flex flex-col gap-3'>
                        {
                            FooterLinks.map((link)=>(
                                <li className='cursor-pointer hover:text-black/80 hover:translate-x-1 duration-300 text-gray-200' key={link.title}>
                                    <span>{link.title}</span>
                                </li>
                            ))
                        }
                    </ul>
                </div>
            </div>
           
            {/* social links  */}
            <div className='flex flex-col'>
                <div className='flex gap-2 mt-10'>
                <a href="#">
                <FaInstagram className='text-3xl'/>
                </a>
                <a href="#">
                <FaFacebook className='text-3xl'/>
                </a>
                <a href="#">
                <FaLinkedin className='text-3xl'/>
                </a>
                </div>
                <div className='mt-6'>
               <p className='flex items-center gap-2' ><FaLocationArrow/> Noida uttar pradesh</p>
               <p className='flex items-center gap-2'><FaMobileAlt/>+91 1234789</p>
                </div>
            </div>
            
                
             

            </div>
        </div>
          </div>
      </div>
    
  );
}

export default Footer;
