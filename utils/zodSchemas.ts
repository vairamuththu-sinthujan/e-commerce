import {z} from 'zod'


// export const zodSchemaForSocialMedia = z.object({
//     platform: z.string()
//        .min(1, "Platform is required")
//         .nonempty("Platform is required"),
//     url: z.string()
//         .min(1, "URL is required")
//         .regex(/^(http):\/\/.*$/)
//         .nonempty("URL is required"),
//
// })

export const AddressSchema = z.object({
    street: z
        .string()
        .regex(/^[a-zA-Z0-9\s,.-]+$/, "Street contains invalid characters")
        .min(1, "Street cannot be null"),
    city: z
        .string()
        .regex(/^[a-zA-Z\s-]+$/, "City contains invalid characters")
        .min(1, "City cannot be null"),
    state: z
        .string()
        .regex(/^[a-zA-Z\s-]+$/, "State contains invalid characters")
        .min(1, "State cannot be null"),
    zipCode: z
        .string()
        .regex(/^\d{5}(?:[-\s]\d{4})?$/, "Zip code contains invalid characters")
        .nonempty("Zip code is required"),
    country: z
        .string()
        .regex(/^[a-zA-Z\s-]+$/, "Country contains invalid characters")
        .min(1, "Country cannot be null"),
});

export const zodSchemaForVendorCreation = z.object({
    vendorName: z
        .string()
        .min(3, "Vendor Name must be at least 3 characters long")
        .max(20, "Vendor Name must be at most 100 characters long")
        //no space allowed
        .regex(/^[a-zA-Z]+$/, "Vendor Name contains invalid characters")
        .nonempty("Vendor Name is required"),
    vendorDescription: z
        .string()
        .min(10, "Vendor Description must be at least 10 characters long")
        .max(1000, "Vendor Description must be at most 1000 characters long")
        .nonempty("Vendor Description is required"),
    vendorEmail: z
        .email("Vendor Email must be a valid email address")
        .nonempty("Vendor Email is required"),
    vendorPhone: z
        .string()
        .min(10, "Vendor Phone must be at least 10 characters long")
        .max(10, "Vendor Phone must be at most 10 characters long")
        .nonempty("Vendor Phone is required")
        .regex(/^\+?[1-9]\d{1,14}$/, "Phone number must be valid"),

    ownerId: z.string()
        .nonempty("Owner ID is required"),

    // socialMedias: z
    //     .array(zodSchemaForSocialMedia)
    //     .min(1, "At least one social media link is required")
    //     .max(3, "Maximum of 3 social media links are allowed")
    //     .optional(),

    address: AddressSchema,
});


export type zodSchemaForVendorCreationType = z.infer<typeof zodSchemaForVendorCreation>

// export type CreateVendorType = z.infer<typeof zodSchemaForVendorCreation> & {
//     ownerId: string | undefined
// }