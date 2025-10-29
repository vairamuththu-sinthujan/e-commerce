'use client';



import {Suspense} from "react";
import EmailVerifyClient from "@/components/custom/forms/vendor/verify/EmailVerifyClient";
import EmailVerifyingLoading from "@/components/custom/animation/loading/EmailVerifyingLoading";

const Page = () => {
    return (
        <Suspense fallback={<EmailVerifyingLoading/>}>
            <EmailVerifyClient/>
        </Suspense>
    )
}
export default Page
