
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarTrigger,
} from "@/components/ui/menubar"
import { ThemeToggle } from "@/components/theme-toggle"
import HomePage from "./home"
export default function App() {
  return (
    <>
     <div className=" pt-10 w-full z-50 h-[100px] flex justify-between items-center gap-3">
        <div className="flex items-center gap-4">
          <h1 className="text-lg">Pont - Clothing</h1>
          <ThemeToggle />
        </div >
        <div className="flex-2 ">
         <Menubar className="w-172">
      <MenubarMenu>
        <MenubarTrigger>View</MenubarTrigger>
        <MenubarContent className="w-64">
          <MenubarCheckboxItem>Always Show Bookmarks Bar</MenubarCheckboxItem>
          <MenubarCheckboxItem checked>
            Always Show Full URLs
          </MenubarCheckboxItem>
          <MenubarSeparator />
          <MenubarItem inset>
            Reload <MenubarShortcut>⌘R</MenubarShortcut>
          </MenubarItem>
          <MenubarItem disabled inset>
            Force Reload <MenubarShortcut>⇧⌘R</MenubarShortcut>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Format</MenubarTrigger>
        <MenubarContent>
          <MenubarCheckboxItem checked>Strikethrough</MenubarCheckboxItem>
          <MenubarCheckboxItem>Code</MenubarCheckboxItem>
          <MenubarCheckboxItem>Superscript</MenubarCheckboxItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
        </div>
        <div className='flex-1 bg-red-400'>hello</div>
         
    </div>


 <HomePage/>
    </>

  )
}



// import homeImage1 from './assets/images/home1.png';
// import homeImage2 from './assets/images/home2.jpg';

// export default function App() {
//   return (
//     <>
//       {/* Navbar */}
//       <div className="w-full h-[80px] flex justify-between items-center px-4 md:px-10">
//         <h1 className="text-lg md:text-xl font-semibold">
//           Pont - Clothing
//         </h1>

//         {/* Menu */}
//         <div className="hidden md:flex gap-6">
//           <button>View</button>
//           <button>Format</button>
//         </div>

//         {/* Mobile Menu */}
//         <div className="md:hidden">
//           <button>☰</button>
//         </div>
//       </div>

//       {/* Hero Section */}
//       <div className="container mx-auto px-4 py-10 md:py-20">
//         <div className="flex flex-col md:flex-row gap-6 items-stretch">
          
//           {/* Left Box */}
//           <div className="relative flex-1 bg-[#b4a594] rounded-[30px] md:rounded-[40px] p-6 md:p-12 flex flex-col justify-center">

//             {/* Floating Image */}
//             <div className="absolute -top-10 md:-top-16 left-6 md:left-10 w-32 md:w-48">
//               <img 
//                 src={homeImage1} 
//                 alt="Model" 
//                 className="w-full h-auto object-cover"
//               />
//             </div>

//             {/* Text Content */}
//             <div className="mt-20 md:mt-0 md:ml-auto w-full md:w-1/2 text-white">
//               <h2 className="text-2xl md:text-5xl font-bold uppercase mb-4 leading-tight">
//                 Summer Arrival Of Outfit
//               </h2>

//               <p className="mb-6 text-sm md:text-base opacity-90">
//                 Lorem ipsum dolor sit amet consectetur. Duis arcu purus proin enim at faucibus non ipsum at.
//               </p>

//               <button className="bg-[#4a453e] text-white px-6 md:px-8 py-2 md:py-3 rounded-xl font-medium hover:bg-opacity-90 transition">
//                 Buy Now
//               </button>
//             </div>
//           </div>

//           {/* Right Image */}
//           <div className="w-full md:w-[300px]">
//             <img 
//               src={homeImage2} 
//               alt="New Arrival" 
//               className="w-full h-[300px] md:h-[450px] object-cover rounded-[20px] md:rounded-[30px]"
//             />
//           </div>

//         </div>
//       </div>
//     </>
//   )
// }