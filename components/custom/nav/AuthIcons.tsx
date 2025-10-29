// components/custom/nav/AuthIcons.tsx
'use client'

import { LoginLink, RegisterLink } from "@kinde-oss/kinde-auth-nextjs/components"
import { Loader, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import UserDropDown from "@/components/custom/nav/UserDropDown"
import {useAuth} from "@/hook/useAuth";
import {toast} from "sonner";
import {useDispatch} from "react-redux";
import {setUser} from "@/redux/slice/userSclice";
import {useEffect} from "react";


const AuthIcons = () => {
    const { data, isLoading, isError, error } = useAuth()

    const dispatch = useDispatch()

    useEffect(() => {
        if (data?.user) {
            dispatch(setUser(data.user))
        } else {
            dispatch(setUser(null))
        }
    }, [data, dispatch])


    useEffect(() => {
        if (isError && error) {
            toast.error(error.message)
        }
    }, [isError, error]);

    if (isLoading) {
        return (
            <section>
                <div className='flex gap-2 justify-center items-center'>
                    <Button className='h-8 w-8 rounded-full bg-black dark:bg-white'>
                        <Loader className="animate-spin text-white dark:text-black"/>
                    </Button>
                </div>
            </section>
        )
    }

    return (
        <section>
            {!data?.isAuthenticated ? (
                <div className='flex gap-2 justify-center items-center'>
                    <LoginLink>
                        <Button className='h-8 w-8 rounded-full bg-green-400 text-black hover:bg-green-500 cursor-pointer'>
                            <User />
                        </Button>
                    </LoginLink>
                    <RegisterLink>
                        <Button className='rounded-full bg-green-400 text-black hover:bg-green-500 cursor-pointer'>
                            <span>Sign-up</span>
                        </Button>
                    </RegisterLink>
                </div>
            ) : (
                <div>
                    <UserDropDown user={data?.user} />
                </div>
            )}
        </section>
    )
}

export default AuthIcons