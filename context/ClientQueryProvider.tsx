'use client'
import {ReactNode, useState} from "react";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import {ReactQueryDevtools} from "@tanstack/react-query-devtools";

type props = {
    children: ReactNode,
}

export default function ClientQueryProvider({children}: props) {

    const  [client] = useState(() => new QueryClient({
        defaultOptions: {
            queries: {
                refetchOnWindowFocus: process.env.NODE_ENV === 'production',
                staleTime: 2*60*1000,
                gcTime: 5*60*1000,
                retry: 1,

            },
        },
    }))


    return (
        <QueryClientProvider client={client}>
            {process.env.NODE_ENV==='development' && <ReactQueryDevtools/>}
            {children}
        </QueryClientProvider>
    )

}