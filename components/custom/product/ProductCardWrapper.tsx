import ProductCard from "@/components/custom/product/ProductCard";
import {ProductMetadata} from "@/action/productActions";


type props = {
    products : ProductMetadata[];
}


const ProductCardWrapper = async ({products}: props) => {

    return (
        <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 py-8'>
            {
                products.map((product: ProductMetadata) => (
                    <ProductCard product={product} key={product.productDate.pid} />
                ))
            }

        </div>

    );
}

export default ProductCardWrapper;