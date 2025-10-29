import VendorHeader from "@/components/custom/forms/vendor/one-vendor/VendorHeader";
import {getVendorById} from "@/action/vendorActions";

type Props = {
    params: Promise<{
        id: string
    }>
}


const Page = async ({params} : Props)  => {

    const {id} =  await params

    const vendor = await getVendorById({vendorId:id})

    console.log(vendor)

    return (
        <div className=''>
            <VendorHeader data={vendor}/>
        </div>
    )
}
export default Page
