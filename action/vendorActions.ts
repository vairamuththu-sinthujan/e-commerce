type getVendorByIdType = {
    vendorId: string,

}
// Type definitions
export type VendorData = {
    id: string;
    vendorName: string;
    vendorDescription: string;
    logo: string | null;
    banner: string | null;
    socialMedias: {
        facebook?: string;
        instagram?: string;
        youtube?: string;
    } | null;
    address: {
        state: string;
        city: string;
    };
    totalProducts?: number;
    joinedDate?: string;
};

const SPRING_BOOT_GATEWAY_SERVICE_BASE_URL = process.env.SPRING_BOOT_GATEWAY_SERVICE_BASE_URL || "http://localhost:8082"

export async function getVendorById({vendorId}: getVendorByIdType) : Promise<VendorData> {
    const response = await fetch(`${SPRING_BOOT_GATEWAY_SERVICE_BASE_URL}/api/v0/vendors/get-by-id/${vendorId}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
        },
        cache: "force-cache",
        next: {
            tags: [`vendor-${vendorId}`],
            revalidate: 60 * 60 * 12, // 12 hours
        }
    })

    if (response.status !== 302) {
        throw new Error("Failed to fetch vendor")
    }

    return await response.json();

}