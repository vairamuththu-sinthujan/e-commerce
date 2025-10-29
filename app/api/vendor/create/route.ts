import {z} from "zod";
import {zodSchemaForVendorCreation} from "@/utils/zodSchemas";


const BASE_URL = process.env.SPRING_BOOT_GATEWAY_SERVICE_BASE_URL || "http://localhost:8082";

export async function POST(req: Request) {
    try {

        const body = await req.json();

        // checking body is valid

        const zodParseResult = zodSchemaForVendorCreation.parse(body);

        // creating vendor dto for service call

        const VendorCreateDTO = {
            vendorName: zodParseResult.vendorName,
            vendorEmail: zodParseResult.vendorEmail,
            vendorPhone: zodParseResult.vendorPhone,
            ownerId: zodParseResult.ownerId,
            vendorDescription: zodParseResult.vendorDescription,
            address: {
                street: zodParseResult.address.street,
                state: zodParseResult.address.state,
                city: zodParseResult.address.city,
                zipCode: zodParseResult.address.zipCode,
                country: zodParseResult.address.country
            }

        };

        // calling service

        const JWT_TOKEN_FOR_VENDOR_SERVICE = process.env.JWT_SECRET_KEY || '';

        const response = await fetch(`${BASE_URL}/api/v0/vendors/create`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${JWT_TOKEN_FOR_VENDOR_SERVICE}`
            },
            body: JSON.stringify(VendorCreateDTO)
        })

        const data = await response.json().catch(() => null);

        return new Response(JSON.stringify(data ?? {message: "No Content Returned from Service"}), {
            status: response.status,
            headers: {
                "Content-Type": "application/json"
            }
        })


    } catch (error) {
       if (error instanceof z.ZodError) {
           return new Response(JSON.stringify({ message: "Validation error", issues: error.issues}), {
               status: 400,
               headers: {
                   "Content-Type": "application/json"
               }
           })
       }

       console.log("BACKEND FOR FRONTEND ERROR:", error);

       return new Response(JSON.stringify({message: "Internal Server Error"}), {
           status: 500,
           headers: {
               "Content-Type": "application/json"
           }
       })
    }
}