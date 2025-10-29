'use client'
import React, {useEffect} from 'react'
import {toast} from "sonner";

const Error = () => {

    useEffect(() => {
        toast.error("sorry. something went to wrong to vendor's profile", {
            position: "top-right"
        })
    }, []);

    return (
        <div className='flex justify-center items-center'>
            <p className='text-red-500 text-xl'>something went wrong to show vendor profile!</p>
        </div>
    )
}
export default Error
