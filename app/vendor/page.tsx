import React from 'react'
import VendorBenefits from "@/components/custom/vendor-componets/VendorBenefits";
import VendorFAQ from "@/components/custom/vendor-componets/VendorFAQ";
import VendorCTA from "@/components/custom/vendor-componets/VendorCTA";
import VendorHero from "@/components/custom/vendor-componets/VendorHero";
import VendorQuickLinks from "@/components/custom/vendor-componets/VendorQuickLinks";

const Page = () => {
    return (
        <section className=''>
            <VendorHero/>
            <VendorQuickLinks/>
            <VendorBenefits/>
            <VendorFAQ/>
            <VendorCTA/>
        </section>
    )
}
export default Page