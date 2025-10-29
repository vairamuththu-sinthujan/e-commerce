import Image from 'next/image';

interface ProductMetadata {
    genderCode: 'M' | 'F' | 'U';
    categoryCode: string;
    productDate: {
        pid: string;
        name: string;
        description: string;
        price: string;
        currency: string;
        quantity: string;
        sid: string;
    };
    images: Array<{
        url: string;
        altText: string;
    }>;
    attributes: Array<{
        name: string;
        value: string;
    }>;
}

interface ProductCardProps {
    product: ProductMetadata;
}

const ProductCard = ({ product }: ProductCardProps) => {
    const { productDate, images, categoryCode, genderCode } = product;
    const { pid, name, description, price, currency, quantity } = productDate;

    // Convert string values to numbers for display
    const numericPrice = parseFloat(price);
    const stock = parseInt(quantity);
    const primaryImage = "/images/product1.jpg";

    return (
        <div id={pid} className="border rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden">
            {/* Product Image */}
            <div className="relative w-full h-48">
                <Image
                    src={primaryImage}
                    alt={images[0]?.altText || name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />

                {/* Stock Badge */}
                {stock < 10 && stock > 0 && (
                    <div className="absolute top-2 right-2 bg-red-100 text-red-800 text-xs px-2 py-1 rounded">
                        Low Stock
                    </div>
                )}

                {/* Category Badge */}
                <div className="absolute top-2 left-2 bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded">
                    {categoryCode}
                </div>
            </div>

            {/* Product Info */}
            <div className="p-4">
                {/* Product Name */}
                <h3 className="text-lg font-semibold mb-2 line-clamp-2 text-green-500 dark:text-green-400">
                    {name}
                </h3>

                {/* Description */}
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-3 line-clamp-2">
                    {description}
                </p>

                {/* Gender Badge (Optional) */}
                <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                        {genderCode === 'M' ? 'Men' : genderCode === 'F' ? 'Women' : 'Unisex'}
                    </span>
                </div>

                {/* Price and Stock */}
                <div className="flex items-center justify-between">
                    <div className="flex flex-col">
                        <span className="text-xl font-bold text-green-500">
                            {currency} {numericPrice.toFixed(2)}
                        </span>
                        <span className="text-sm text-gray-500 dark:text-gray-300">
                            {stock} in stock
                        </span>
                    </div>

                    <button
                        className="px-4 py-2 bg-green-500 text-white text-sm font-medium rounded hover:bg-green-400 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
                        disabled={stock === 0}
                    >
                        {stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;