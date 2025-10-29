import {
    NavigationMenu, NavigationMenuContent,
    NavigationMenuItem, NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger, navigationMenuTriggerStyle
} from "@/components/ui/navigation-menu";
import Link from "next/link";

const NavLinks = () => {
    const categories : string[] = [
        "Fashion and Clothing",
        "Electronics and Gadgets",
        "Beauty and Health",
        "Sports and Outdoor",
        "Toys and Kids",
        "Jewelry and Accessories",
        "Phones and Tablets",
        "Appliances",
        "Bags and Luggage",
        "Shoes",
        "Watches",
    ]
    return (
        <section>
            <NavigationMenu>
                <NavigationMenuList>
                    <NavigationMenuItem>
                        <NavigationMenuTrigger>CATEGORIES</NavigationMenuTrigger>
                        <NavigationMenuContent>
                            {
                                categories.map((category, index) => (
                                    <NavigationMenuLink key={index} href={`/category/${category}`}>{category}</NavigationMenuLink>
                                ))
                            }
                        </NavigationMenuContent>
                    </NavigationMenuItem>
                    <NavigationMenuItem>
                        <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                            <Link prefetch={false} href={"/about"}>ABOUT</Link>
                        </NavigationMenuLink>
                    </NavigationMenuItem>
                    <NavigationMenuItem>
                        <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                            <Link prefetch={false} href={"/contact"}>CONTACT</Link>
                        </NavigationMenuLink>
                    </NavigationMenuItem>
                </NavigationMenuList>
            </NavigationMenu>
        </section>

    )
}
export default NavLinks
