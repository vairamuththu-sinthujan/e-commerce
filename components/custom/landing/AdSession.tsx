import React from 'react'
import Image from "next/image";
import {Button} from "@/components/ui/button";

const AdSession = () => {
    return (
        <div className='flex justify-center items-center relative'>
            <Image src='/ads/ad1.png' alt='ad2' width={1000} height={1000} className='w-full h-full lg:w-3/4' priority/>
            <div>
                <Button className='absolute top-3/4 left-1/4 -translate-x-1/2 -translate-y-1/2 bg-green-400 text-black rounded-none'>
                    SHOP NOW
                </Button>
            </div>
        </div>
    )
}
export default AdSession
