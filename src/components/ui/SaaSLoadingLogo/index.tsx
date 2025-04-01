'use client'
import Image from "next/image";

const part_1  = require("./(assets)/logo/parts/part_1.png"); 
const part_2  = require("./(assets)/logo/parts/part_2.png");
const part_3  = require("./(assets)/logo/parts/part_3.png");

export default function SaaSLoadingLogo(){
    return (
        <div className="flex justify-center items-center h-full w-full">
        <div className="relative w-[100px] h-[100px]">
          <Image 
            alt="Logo Part-1" 
            width={100} 
            height={100} 
            src={part_3} 
            className="absolute top-[30px] left-0 rounded-md  animate-bounce-slow" 
          />
          <Image 
            alt="Logo Part-2" 
            width={100} 
            height={100} 
            src={part_2} 
            className="absolute top-[15px] rounded-md  animate-bounce-medium" 
          />
          <Image 
            alt="Logo Part-3" 
            width={100} 
            height={100} 
            src={part_1} 
            className="absolute top-0 rounded-md animate-bounce-fast" 
          />
        </div>
      </div>
      );
}