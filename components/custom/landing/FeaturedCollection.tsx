import ProductCardWrapper from "@/components/custom/product/ProductCardWrapper";
import {getTopEightProducts} from "@/action/productActions";

const FeaturedCollection = async () => {

    const products = await getTopEightProducts()

    return (
        <main>
            <section>
                <div className='flex justify-center items-center gap-2'>
                    <span className='h-1 w-10 bg-black dark:bg-white'></span>
                    <h1 className='text-green-400 text-lg lg:text-2xl'>Featured Collection</h1>
                </div>
                <div>
                    <ProductCardWrapper products={products}/>
                </div>
            </section>
        </main>
    )
}
export default FeaturedCollection
