import {UseFormReturn} from "react-hook-form";
import {zodSchemaForVendorCreationType} from "@/utils/zodSchemas";
import {Loader} from "lucide-react";
import {toast} from "sonner";
import { VendorCreateSuccessType} from "@/hook/useVendor";
import {useEffect} from "react";
import {useRouter} from "next/navigation";

type props = {
    form: UseFormReturn<zodSchemaForVendorCreationType>;
    onSubmit: (data: zodSchemaForVendorCreationType) => void
    error: Error | null;
    isError: boolean;
    isPending: boolean;
    isSuccess: boolean;
    data: VendorCreateSuccessType | undefined,
    userId: string | undefined
}

const CreateVendorForm = ({form, onSubmit, isError, error, isPending, isSuccess, data, userId} : props) => {

    console.log("Rendering <CreateVendorForm/> on:", typeof window === "undefined" ? "SERVER" : "CLIENT");
    const router = useRouter()

    console.log("userId: ",userId)


    useEffect(() => {
        if (userId) {
            form.setValue('ownerId', userId)
        }
    }, [userId, form]);

    useEffect(() => {
        if (isError && error) {
            toast.error(error.message, {
                position: "top-right",
                duration: 3000,
                style: {
                    background: "oklch(63.7% 0.237 25.331)",
                    color: "#fff",
                    borderColor: "oklch(63.7% 0.237 25.331)",
                },
            });
        }
    }, [isError, error]);

    // 🔹 Handle success and redirect safely after render
    useEffect(() => {
        if (isSuccess && data) {
            form.reset();
            toast.success(data?.message, {
                position: "top-right",
                duration: 3000,
                style: {
                    background: "oklch(69.6% 0.17 162.48)",
                    color: "#fff",
                    borderColor: "oklch(69.6% 0.17 162.48)",
                },
            });

            // 🔸 Prefer client-side router navigation instead of server redirect()
            router.push(
                `/vendor/create/email-verify?email=${encodeURIComponent(
                    data?.data?.vendorEmail ?? ""
                )}`
            );
        }
    }, [isSuccess, data, form, router]);

    return (
        <section className="">
            <div className="lg:col-span-2">
                <div className=" p-8 rounded-lg border border-emerald-900/30">
                    <h2 className="text-3xl font-bold mb-6 text-emerald-400">Create Your Vendor</h2>
                    <form id={"vendor-create-form"} className="space-y-6" onSubmit={form.handleSubmit(onSubmit)}>
                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="vendorName" className="block text-sm font-medium mb-2">
                                    Your Vendor Name *
                                </label>
                                <input
                                    id="vendorName"
                                    className={`w-full px-4 py-3 border border-gray-700 rounded-lg focus:outline-none ${form.formState.errors.vendorName ? "focus:border-red-500" : "focus:border-emerald-500"}`}
                                    {
                                        ...form.register("vendorName")
                                    }
                                />
                                {
                                    form.formState.errors.vendorName && (
                                        <p className="text-red-500 text-sm mt-1">
                                            {
                                                form.formState.errors.vendorName.message
                                            }
                                        </p>
                                    )
                                }
                            </div>
                            <div>
                                <label htmlFor="vendorEmail" className="block text-sm font-medium mb-2">
                                    Your Email Address *
                                </label>
                                <input
                                    id="vendorEmail"
                                    className={`w-full px-4 py-3 border border-gray-700 rounded-lg focus:outline-none ${form.formState.errors.vendorEmail ? "focus:border-red-500" : "focus:border-emerald-500"}`}
                                    {
                                        ...form.register("vendorEmail")
                                    }
                                />
                                {
                                    form.formState.errors.vendorEmail && (
                                        <p className="text-red-500 text-sm mt-1">
                                            {
                                                form.formState.errors.vendorEmail.message
                                            }
                                        </p>
                                    )
                                }
                            </div>
                        </div>

                        <div>
                            <label htmlFor="vendorPhone" className="block text-sm font-medium mb-2">
                                Phone Number*
                            </label>
                            <input
                                id="vendorPhone"
                                {
                                    ...form.register("vendorPhone")
                                }
                                className={`w-full px-4 py-3 border border-gray-700 rounded-lg focus:outline-none ${form.formState.errors.vendorPhone ? 'focus:border-red-500': 'focus:border-emerald-500'}`}
                                placeholder="+1 (555) 123-4567"
                            />
                            {
                                form.formState.errors.vendorPhone && (
                                    <p className="text-red-500 text-sm mt-1">
                                        {
                                            form.formState.errors.vendorPhone.message
                                        }
                                    </p>
                                )
                            }
                        </div>

                        <div>
                            <label htmlFor="vendorDescription" className="block text-sm font-medium mb-2">
                                Message *
                            </label>
                            <textarea
                                id="vendorDescription"
                                rows={6}
                                className={`w-full px-4 py-3 border border-gray-700 rounded-lg focus:outline-none ${ form.formState.errors.vendorDescription ? 'focus:border-red-500' : 'focus:border-emerald-500'} resize-none `}
                                placeholder="Tell somthing about your business..."
                                {...form.register('vendorDescription')}
                            />
                            {
                                form.formState.errors.vendorDescription && (
                                    <p className="text-red-500 text-sm mt-1">
                                        {
                                            form.formState.errors.vendorDescription.message
                                        }
                                    </p>
                                )
                            }
                        </div>

                        {/* For Address */}

                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="street" className="block text-sm font-medium mb-2">
                                    Street Name
                                </label>
                                <input
                                    id="street"
                                    className={`w-full px-4 py-3 border border-gray-700 rounded-lg focus:outline-none ${form.formState.errors.address?.street ? "focus:border-red-500" : "focus:border-emerald-500"}`}
                                    {
                                        ...form.register("address.street")
                                    }
                                />
                                {
                                    form.formState.errors.address?.street && (
                                        <p className="text-red-500 text-sm mt-1">
                                            {
                                                form.formState.errors.address?.street?.message
                                            }
                                        </p>
                                    )
                                }
                            </div>
                            <div>
                                <label htmlFor="city" className="block text-sm font-medium mb-2">
                                    City
                                </label>
                                <input
                                    id="city"
                                    className={`w-full px-4 py-3 border border-gray-700 rounded-lg focus:outline-none ${form.formState.errors.address?.city ? "focus:border-red-500" : "focus:border-emerald-500"}`}
                                    {
                                        ...form.register("address.city")
                                    }
                                />
                                {
                                    form.formState.errors.address?.city && (
                                        <p className="text-red-500 text-sm mt-1">
                                            {
                                                form.formState.errors.address?.city?.message
                                            }
                                        </p>
                                    )
                                }
                            </div>
                            <div>
                                <label htmlFor="zipCode" className="block text-sm font-medium mb-2">
                                    Zip Code
                                </label>
                                <input
                                    id="zipCode"
                                    className={`w-full px-4 py-3 border border-gray-700 rounded-lg focus:outline-none ${form.formState.errors.address?.zipCode ? "focus:border-red-500" : "focus:border-emerald-500"}`}
                                    {
                                        ...form.register("address.zipCode")
                                    }
                                />
                                {
                                    form.formState.errors.address?.zipCode && (
                                        <p className="text-red-500 text-sm mt-1">
                                            {
                                                form.formState.errors.address?.zipCode?.message
                                            }
                                        </p>
                                    )
                                }
                            </div>
                            <div>
                                <label htmlFor="state" className="block text-sm font-medium mb-2">
                                    State/Province
                                </label>
                                <input
                                    id="state"
                                    className={`w-full px-4 py-3 border border-gray-700 rounded-lg focus:outline-none ${form.formState.errors.address?.state ? "focus:border-red-500" : "focus:border-emerald-500"}`}
                                    {
                                        ...form.register("address.state")
                                    }
                                />
                                {
                                    form.formState.errors.address?.state && (
                                        <p className="text-red-500 text-sm mt-1">
                                            {
                                                form.formState.errors.address?.state?.message
                                            }
                                        </p>
                                    )
                                }
                            </div>
                        </div>
                        <div>
                            <label htmlFor="country" className="block text-sm font-medium mb-2">
                                Country
                            </label>
                            <input
                                id="country"
                                className={`w-full px-4 py-3 border border-gray-700 rounded-lg focus:outline-none ${form.formState.errors.address?.country ? "focus:border-red-500" : "focus:border-emerald-500"}`}
                                {
                                    ...form.register("address.country")
                                }
                            />
                            {
                                form.formState.errors.address?.country && (
                                    <p className="text-red-500 text-sm mt-1">
                                        {
                                            form.formState.errors.address?.country?.message
                                        }
                                    </p>
                                )
                            }
                        </div>


                        <div className="flex items-start">
                            <input
                                type="checkbox"
                                id="consent"
                                name="consent"
                                required
                                className="mt-1 w-4 h-4 bg-zinc-900 border-gray-700 rounded focus:ring-emerald-500"
                            />
                            <label htmlFor="consent" className="ml-3 text-sm">
                                I agree to the processing of my personal data according to the Privacy Policy *
                            </label>
                        </div>
                        <button
                            type="submit"
                            className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-4 px-6 rounded-lg transition-colors duration-200"
                            disabled={isPending}
                        >
                            {
                                isPending ? (
                                    <div className='flex items-center justify-center'>
                                        <Loader className="animate-spin" size={20}/>
                                    </div>
                                ) : (
                                    <p>Create Vendor</p>
                                )
                            }
                        </button>
                    </form>
                </div>
            </div>
        </section>
    )
}
export default CreateVendorForm