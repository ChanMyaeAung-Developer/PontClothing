import { ShieldCheck, ReplyAll, Truck, Gift } from 'lucide-react';
import featureImage1 from '../assets/images/featureImage1.png';
import featureImage2 from '../assets/images/featureImage2.png';

const featureData = [
  {
    id: 1,
    icon: <ShieldCheck size={40} />,
    title: "High Quality",
  },
  {
    id: 2,
    icon: <ReplyAll size={40} />,
    title: "Fast Reply",
  },
  {
    id: 3,
    icon: <Truck size={40} />,
    title: "Fast Delivery",
  },
  {
    id: 4,
    icon: <Gift size={40} />,
    title: "Gift Voucher",
  },
];

export default function FeatureSection() {
  return (

    <>
   
    <div className="py-6 px-6">
      <div className="max-w-full flex flex-wrap justify-center items-center">
        {featureData.map((item, index) => (
          <div key={item.id} className="flex items-center group text-brand-text-primary">
            {/* Icon & Text Wrapper */}
            <div className="flex items-center gap-4 px-10 py-4">
              <div className=" group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <span className="text-xl whitespace-nowrap">
                {item.title}
              </span>
            </div>

            {index !== featureData.length - 1 && (
              <div className="hidden md:block h-16 w-[2px] bg-brand-text-primary mx-4" />
            )}
          </div>
        ))}
      </div>
    </div>

    <div className=' flex w-full my-20 gap-10'>
        <div className='flex w-1/2 bg-[#fff] rounded-2xl border border-brand-text-primary overflow-hidden'>
            <div className='flex-1 flex items-center justify-center'>
                <div className='flex flex-col gap-10'>
                    <span className='text-xl font-bold flex gap-4'>Trendy Shirt <ShieldCheck size={40} /></span>
                    <div className='flex flex-col space-y-4'>
                        <span className='text-sm text-start'>Avaliable-color</span>
                        <div className='w-full flex items-center  gap-3'>
                            <div className='w-6 h-6 bg-red-400 rounded-full'></div>
                            <div className='w-6 h-6 bg-blue-400 rounded-full'></div>
                            <div className='w-6 h-6 bg-green-400 rounded-full'></div>
                        </div>   
                    </div>
       
                 </div>
            </div>
            <div className='w-2/5 overflow-hidden'>
            
             <img 
                      src={featureImage1} 
                      alt="Model" 
                      className="w-full h-full object-cover " 
                    />
            </div>
        </div>
       <div className='flex w-1/2 bg-[#fff] rounded-2xl border border-brand-text-primary overflow-hidden'>
            <div className='flex-1 flex items-center justify-center'>
                <div className='flex flex-col gap-10'>
                    <span className='text-xl font-bold flex gap-4'>Popular Top<ShieldCheck size={40} /></span>
                    <div className='flex flex-col space-y-4'>
                        <span className='text-sm text-start'>Avaliable-color</span>
                        <div className='w-full flex items-center  gap-3'>
                            <div className='w-6 h-6 bg-red-400 rounded-full'></div>
                            <div className='w-6 h-6 bg-blue-400 rounded-full'></div>
                            <div className='w-6 h-6 bg-green-400 rounded-full'></div>
                        </div>   
                    </div>
       
                 </div>
            </div>
            <div className='w-2/5 overflow-hidden'>
            
             <img 
                      src={featureImage2} 
                      alt="Model" 
                      className="w-full h-full object-cover " 
                    />
            </div>
        </div>
    </div>
     </>
  );
}