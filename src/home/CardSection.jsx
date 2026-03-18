import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CirclePlus,CircleMinus } from 'lucide-react';

import CardImage1 from '../assets/images/CardImage1.jpg';
import CardImage2 from '../assets/images/CardImage2.jpg';
import CardImage3 from '../assets/images/CardImage3.jpg';
import CardImage4 from '../assets/images/CardImage4.jpg';


import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const products = [
  {
    id: 1,
    name: "Trendy Shirt",
    title: "Apple top",
    price: "$25",
    image: CardImage1,
   size: ["S", "M", "L"], 
  },
  {
    id: 2,
     title: "Apple top",
    name: "Cool Jacket",
    price: "$40",
    image: CardImage2,
    size: ["S", "M", "L"], 
  },
  {
    id: 3,
     title: "Apple top",
    name: "Summer T-shirt",
    price: "$18",
    image: CardImage3,
    size: ["S", "M", "L"], 
  },
  {
    id: 4,
     title: "Apple top",
    name: "Hoodie",
    price: "$35",
    image: CardImage4,
    size: ["S", "M", "XL"], 
  },
];

export  function CardSection() {
  return (
    <div className="">
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-15">
        
        {products.map((item) => (
         <Card className="relative w-full pt-0 bg-primary-background"> 
                <div className="absolute " />
                  <img src={item?.image}
                  alt="Event cover" 
                  className="relative w-full h-100  object-cover " /> 
                  <CardHeader> 
                    <CardAction> 
                        {/* <Badge variant="secondary">Featured</Badge>  */}
                    </CardAction> 
                    <CardTitle  className='text-cream-sm text-center my-4'>
                        {item?.title}
                    </CardTitle  > 
                 <CardDescription className="text-cream-sm flex justify-between w-full items-center">
                        {/* Left side */}
                        <div className="flex flex-col items-start gap-3">
                          <span>Price - {item?.price}</span>

                          {/* Qty Control */}
                           
                          <div className="flex items-center overflow-hidden ">
                            <span className="pr-2">Qty </span>
                            <button ><CircleMinus /></button>
                            <span className="px-3">0</span>
                            <button><CirclePlus /></button>
                          </div>
                        </div>

                        {/* Right side */}
                        <div className="flex flex-col items-start gap-3">
                         <span className="flex items-center gap-2">
                           Size
                        {item?.size?.map((s, index) => (
                          <Badge key={index} variant="secondary">
                            {s}
                          </Badge>
                        ))}
                      </span>

                          {/* Qty Control */}
                           
                          <div className="flex items-center overflow-hidden gap-2">
                            <span>Qty </span>
                            <button className="px-2 py-1"><CircleMinus /></button>
                            <span className="px-3">0</span>
                            <button className="px-2 py-1"><CirclePlus /></button>
                          </div>
                        </div>

                      </CardDescription>
                    </CardHeader> 
                    <CardFooter className="flex justify-center"> 
                        <Button className="px-6 py-2 rounded-xl bg-third-background">View Event</Button>
                                
                    </CardFooter> 
            </Card>
        ))}

      </div>

    </div>
  )
}
