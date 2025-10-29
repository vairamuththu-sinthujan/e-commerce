import React from 'react'
import {getProductsForVendor} from "@/action/productActions";
import ProductCardWrapper from "@/components/custom/product/ProductCardWrapper";
import Link from "next/link";

type props = {
    id: string;
    page: number;
}

const ProductCollection =  async ({id, page} : props) => {

    const products = await getProductsForVendor(id,page);
    return (
        <div>
            <ProductCardWrapper products={products}/>
            <div className="flex justify-center items-center gap-3 w-full py-6">
                {page > 0 ? (
                    <Link
                        prefetch={false}
                        href={`/vendor/${id}?page=${page - 1}`}
                        className="px-4 py-2 rounded-2xl bg-green-500 shadow-2xl w-1/4 text-center"
                    >
                        Previous
                    </Link>
                ) : (
                    <div />
                )}

                {products.length > 0 && (
                    <Link
                        prefetch={false}
                        href={`/vendor/${id}?page=${page + 1}`}
                        className="px-4 py-2 rounded-2xl bg-green-500 shadow-2xl w-1/4 text-center"
                    >
                        Next
                    </Link>
                )}
            </div>
        </div>
    )
}
export default ProductCollection
