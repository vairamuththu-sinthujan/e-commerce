'use client'

import { useEffect, useRef } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'
import { toast } from 'sonner'

export default function Error({
                                  error,
                                  reset,
                              }: {
    error: Error
    reset: () => void
}) {
    const pathname = usePathname()
    const searchParams = useSearchParams()
    const hasShown = useRef(false)
    const lastPath = useRef(pathname + '?' + searchParams.toString())

    // show toast once per error
    useEffect(() => {
        if (!hasShown.current) {
            toast.error(error.message || 'Something went wrong loading vendor products.', {
                position: 'top-right',
            })
            hasShown.current = true
        }
    }, [error])

    // reset only if the route or query params change AFTER the error occurred
    useEffect(() => {
        const current = pathname + '?' + searchParams.toString()
        if (hasShown.current && current !== lastPath.current) {
            toast.dismiss()
            reset()
        }
        lastPath.current = current
    }, [pathname, searchParams, reset])

    return (
        <div className="flex flex-col justify-center items-center p-4">
            <p className="text-red-500 text-xl mb-2">
                {error.message || 'Something went wrong loading vendor products.'}
            </p>
        </div>
    )
}
