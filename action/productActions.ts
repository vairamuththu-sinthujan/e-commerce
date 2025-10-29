export type ProductMetadata = {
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

const SPRING_BOOT_GATEWAY_SERVICE_BASE_URL = process.env.SPRING_BOOT_GATEWAY_SERVICE_BASE_URL || "http://localhost:8081"



export async function getTopEightProducts() {

    const response = await fetch(`${SPRING_BOOT_GATEWAY_SERVICE_BASE_URL}/api/v0/products/top-eight-latest`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
        },
        cache: "force-cache",
        next: {
            revalidate: 60 * 60, // 1 hour
        }
    })

    if (response.status !== 302) {
        throw new Error("Failed to fetch top eight products")
    }

    return await response.json() as ProductMetadata[];

}









export async function getProductsForVendor(
    vendorId: string,
    page: number = 0,
    size: number = 4,
    sortBy: string = "vid",
    sortDir: string = "asc"
) {

    const response = await fetch(
        `${SPRING_BOOT_GATEWAY_SERVICE_BASE_URL}/api/v0/products/one-vendor-products?vendorId=${vendorId}&page=${page}&size=${size}&sortBy=${sortBy}&sortDir=${sortDir}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
        },
        cache: "force-cache",
        next: {
            tags: [`products-${vendorId}-${page}`],
            revalidate: 60 * 60, // 1 hour
        }
    })

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message);
    }

    return await response.json() as ProductMetadata[];

}