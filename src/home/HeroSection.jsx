import React from 'react'
import homeImage1 from '../assets/images/home1.png';
import homeImage2 from '../assets/images/home2.jpg';
const HeroSection = () => {
  return (
    <div className=" px-4 py-20">
  <div className="flex flex-col md:flex-row gap-16 items-stretch"> 
    
    {/* ၁။ ဘယ်ဘက် Background Box (Relative ဖြစ်ရပါမယ်) */}
    <div className="relative flex-[2] bg-brand-primary rounded-[40px] p-8 md:p-16 flex flex-col justify-center min-h-[350px] md:min-h-[450px]">
      
      {/* ၂။ ပုံအတွက် Container */}
      {/* bottom-0 ကြောင့် အောက်ခြေမှာ အမြဲကပ်နေမှာဖြစ်ပြီး h-[120%] ကြောင့် အပေါ်ကို ကျော်ထွက်နေမှာပါ */}
      <div className="absolute bottom-0 left-4 md:left-10 w-48 sm:w-64 md:w-[450px] h-[115%] z-10">
        <img 
          src={homeImage1} 
          alt="Model" 
          className="w-full h-full object-cover object-bottom" 
        />
        {/* object-bottom က ပုံရဲ့ အောက်ခြေကို Box အောက်ခြေနဲ့ ကပ်ပေးထားတာပါ */}
      </div>

      {/* ၃။ စာသားများ (ပုံနဲ့မထပ်အောင် ml-auto နဲ့ ဘေးကပ်ထားပါ) */}
      <div className="ml-auto w-full md:w-[50%] text-brand-cream z-20">
        <h2 className="text-4xl md:text-5xl font-bold uppercase mb-4 leading-tight">
          Summer Arrival Of Outfit
        </h2>
        <p className="mb-8 opacity-90">
          Lorem ipsum dolor sit amet consectetur. Duis arcu purus proin enim at faucibus non ipsum at.
        </p>
        <button className="bg-[#4a453e] text-white px-8 py-3 rounded-xl font-medium hover:bg-black transition">
          Buy Now
        </button>
      </div>
    </div>

    {/* ၄။ ညာဘက်ပုံ */}
    <div className="w-full md:w-[300px]">
      <img 
        src={homeImage2} 
        alt="New Arrival" 
        className="w-full h-[450px] md:h-auto object-cover rounded-[30px]"
      />
    </div>

  </div>
</div>
  )
}

export default HeroSection