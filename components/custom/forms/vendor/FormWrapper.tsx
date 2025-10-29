'use client'
import React, {useCallback} from 'react'
import {useForm} from "react-hook-form";
import {zodSchemaForVendorCreation, zodSchemaForVendorCreationType} from "@/utils/zodSchemas";
import {zodResolver} from "@hookform/resolvers/zod";
import CreateVendorForm from "@/components/custom/forms/vendor/CreateVendorForm";
import {useCreateVendor} from "@/hook/useVendor";
import {useSelector} from "react-redux";
import {RootState} from "@/redux/store";

const FormWrapper = () => {
    // Only extract the specific field you need from Redux to prevent unnecessary re-renders
    const userId = useSelector((state: RootState) => state.user.user?.id);

    const {mutateAsync, isPending, isError, error, isSuccess, data} = useCreateVendor();

    const form = useForm<zodSchemaForVendorCreationType>({
        resolver: zodResolver(zodSchemaForVendorCreation),
        defaultValues: {
            vendorName: "",
            vendorDescription: "",
            vendorEmail: "",
            vendorPhone: "",
            ownerId: "",
            address: {
                street: "",
                city: "",
                state: "",
                zipCode: "",
                country: ""
            }
        }
    })

    // Memoize the submit handler to prevent recreation on every render
    const onSubmit = useCallback(
            async (data: zodSchemaForVendorCreationType) => {
                console.log("🚀 SUBMIT TRIGGERED", data);
                await mutateAsync(data)
            },
        [mutateAsync]
    );

    return (
        <CreateVendorForm
            form={form}
            onSubmit={onSubmit}
            isError={isError}
            isPending={isPending}
            error={error}
            isSuccess={isSuccess}
            data={data}
            userId={userId} // Pass userId as prop instead of fetching in child
        />
    )
}

export default FormWrapper