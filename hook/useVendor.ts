import {useMutation} from "@tanstack/react-query";
import { zodSchemaForVendorCreationType} from "@/utils/zodSchemas";


export type ResponseErrorType = {
    message: string,
    error: never,
    code: string,
}

export type VendorCreateSuccessType = {
    message: string,
    code: string,
    data: {
        vendorName: string,
        vendorEmail: string
    }
}

export type VendorVerifyEmailPropsType = {
    email?: string | undefined,
    token?: string | undefined,
}

const VENDOR_BASE_URL = '/api/vendor'



export function useCreateVendor() {
    return useMutation({
        mutationFn: async (data : zodSchemaForVendorCreationType): Promise<VendorCreateSuccessType> => {
            const response = await fetch(`${VENDOR_BASE_URL}/create`, {
                method: 'POST',
                body: JSON.stringify(data),
                headers: {
                    "Content-Type": "application/json"
                }
            }
            )

            if (!response.ok) {
                const responseData = await response.json() as ResponseErrorType;
                throw new Error(responseData.message)
            }

            return response.json()
        }
    })
}


export function useValidateVendorEmail() {
    return useMutation({
        mutationFn: async (data: VendorVerifyEmailPropsType) : Promise<VendorVerifyEmailPropsType> => {
            const response = await fetch(`${VENDOR_BASE_URL}/validate-email`, {
                method: 'POST',
                body: JSON.stringify({data}),
                headers: {
                    "Content-Type": "application/json"
                }
            })

            if (!response.ok) {
                const responseData = await response.json() as ResponseErrorType;
                throw new Error(responseData.message)
            }

            return response.json();
        }
    })
}