import {useQuery, useQueryClient} from "@tanstack/react-query";
import {KindeUser} from "@kinde-oss/kinde-auth-nextjs";


type UserData = {
    isAuthenticated: boolean,
    user: KindeUser | null,
}

export function useAuth() {

    return useQuery<UserData>({
        queryKey: ["auth"],
        queryFn: async () => {
            const response = await fetch("/api/auth/user")
            if (!response.ok) {
                throw new Error("Failed to fetch user")
            }
            return response.json()
        },
        staleTime: Infinity,
        refetchOnWindowFocus: false,
    })

}

export function useUser() {
    const {data} = useAuth();

    return data?.user ?? null;

}


export function useIsAuthenticated() {
    const {data} = useAuth();

    return data?.isAuthenticated ?? false;
}


export function useRefreshAuth() {
    const  queryClient =  useQueryClient();

    return () => queryClient.invalidateQueries({queryKey: ["auth"]})

}