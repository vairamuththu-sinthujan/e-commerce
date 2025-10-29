import { DropdownMenu } from "@radix-ui/react-dropdown-menu"
import {
    DropdownMenuContent, DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { LogoutLink} from "@kinde-oss/kinde-auth-nextjs/components";
import Image from "next/image";
import {User} from "lucide-react";
import {KindeUser} from "@kinde-oss/kinde-auth-nextjs";

interface UserDropDownProps {
    user: KindeUser | null;
}

const UserDropDown = ({user} : UserDropDownProps) => {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger className='flex justify-center items-center gap-2 outline-none cursor-pointer'>{
                user?.picture ? (
                    <div className="relative h-8 w-8 rounded-full bg-green-400 text-black p-2 overflow-hidden">
                        <Image
                            src={user.picture}
                            sizes={"100%"}
                            alt="user"
                            fill
                            className="rounded-full"
                            style={{ objectFit: 'cover' }}
                        />
                    </div>
                ) : (
                   <div className='flex justify-center items-center h-8 w-8 rounded-full bg-green-400 text-black p-2'>
                        <User/>
                    </div>
                )
            }</DropdownMenuTrigger>
            <DropdownMenuContent>
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Profile</DropdownMenuItem>
                <DropdownMenuItem>Billing</DropdownMenuItem>
                <DropdownMenuItem>Subscription</DropdownMenuItem>
                <DropdownMenuItem>
                    <LogoutLink >Logout</LogoutLink>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
export default UserDropDown
