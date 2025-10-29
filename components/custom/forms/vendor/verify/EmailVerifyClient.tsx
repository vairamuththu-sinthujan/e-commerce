import React, {useEffect} from 'react'
import {useValidateVendorEmail} from "@/hook/useVendor";
import {useRouter, useSearchParams} from "next/navigation";
import {toast} from "sonner";
import EmailVerifyingLoading from "@/components/custom/animation/loading/EmailVerifyingLoading";
import OTPInput from "@/components/custom/inputs/OTPInput";

const EmailVerifyClient = () => {
    const {mutateAsync, isPending, isError, error, isSuccess, data}= useValidateVendorEmail()
    const router = useRouter()

    const searchParams = useSearchParams();

    const email = searchParams.get("email");


    useEffect(() => {
        if (isError && error) {
            toast.error(error.message, {
                position: "top-right",
                duration: 3000,
                style: {
                    background: "oklch(63.7% 0.237 25.331)",
                    color: "#fff",
                    borderColor: "oklch(63.7% 0.237 25.331)",
                },
            });
        }
    }, [isError, error]);


    useEffect(() => {
        if (isSuccess && data) {
            toast.success("email verified successfully", {
                position: "top-right",
                duration: 3000,
                style: {
                    background: "oklch(69.6% 0.17 162.48)",
                    color: "#fff",
                    borderColor: "oklch(69.6% 0.17 162.48)",
                },
            })
            router.push("/vendor")
        }
    }, [isSuccess, data, router]);

    if (isPending) {
        return (
            <div className='w-full h-screen flex justify-center items-center'>
                <EmailVerifyingLoading/>
            </div>
        )
    }
    return (
        // don't allow scrolling
        <div className='w-full h-screen overflow-hidden'>
            <OTPInput email={email}
                      onError={(e) => toast.error(e,
                          {
                              position: "top-right",
                              duration: 3000,
                              style: {
                                  background: "oklch(63.7% 0.237 25.331)",
                                  color: "#fff",
                                  borderColor: "oklch(63.7% 0.237 25.331)",
                              }
                          }
                      )}
                      onComplete={ async (otp) => {
                          await mutateAsync({email:email ? email : "", token:otp})
                      }}
            />
        </div>
    )
}
export default EmailVerifyClient
