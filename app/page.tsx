import AdSession from "@/components/custom/landing/AdSession";
import Services from "@/components/custom/landing/Services";
import FeaturedCollection from "@/components/custom/landing/FeaturedCollection";

// export const experimental_ppr = true

const Page = () => {
    return (
        <main>
            <section>
                <AdSession/>
            </section>
            <section className='py-4'>
                <Services/>
            </section>
            <section className='py-4'>
                <FeaturedCollection/>
            </section>
        </main>
    )
}
export default Page
