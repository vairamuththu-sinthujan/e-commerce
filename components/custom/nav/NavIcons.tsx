import { ShoppingCart } from "lucide-react";
import AuthIcons from "@/components/custom/nav/AuthIcons";
import {ModeToggle} from "@/components/ModeToggle";


const NavIcons = () => {

    
    return (
        <section className='flex justify-center items-center gap-2'>
            <div className='flex justify-center items-center h-8 w-8 rounded-full bg-green-400 text-black p-2'>
                <ShoppingCart/>
            </div>
                <AuthIcons/>
            <div className='hidden sm:flex justify-center items-center h-8 w-8 rounded-full bg-green-400 text-black p-2'>
                <ModeToggle/>
            </div>
        </section>
    )
}
export default NavIcons
