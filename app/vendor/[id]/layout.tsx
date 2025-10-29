import {ReactNode} from "react";

type Props = {
    children: ReactNode,
    header: ReactNode,
    products: ReactNode,
}

const Layout = ({children, header, products} : Props) => {
    return (
        <>
            {children}
            {header}
            {products}
        </>
    )
}
export default Layout
