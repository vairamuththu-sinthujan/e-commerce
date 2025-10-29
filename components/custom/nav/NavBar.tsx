import NavLinks from "@/components/custom/nav/NavLinks";
import NavIcons from "@/components/custom/nav/NavIcons";
import Image from "next/image";

const NavBar = () => {
    return (
        <nav className='fixed top-4 left-4 right-4 sm:left-6 sm:right-6 lg:left-8 lg:right-8 z-50 flex justify-between items-center backdrop-blur-md bg-white/80 dark:bg-gray-900/80 border border-gray-200/20 dark:border-gray-700/20 rounded-lg shadow-lg px-2'>
            <aside className="overflow-hidden">
                <Image src='/logo/logo.png' alt='logo' width={100} height={100} className='w-16 h-16 rounded-full' priority/>
            </aside>
            <aside className='hidden sm:flex'>
                <NavLinks/>
            </aside>
            <aside>
                <NavIcons/>
            </aside>
        </nav>
    )
}
export default NavBar
