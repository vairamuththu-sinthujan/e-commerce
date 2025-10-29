import Link from "next/link";

const NotFound = () => {
    return (
        <div className="flex items-center justify-center py-4">
            <div className="text-center">
                <h1 className="text-6xl font-bold text-green-500 mb-4">404</h1>
                <p className="text-2xl mb-8">Page Not Found</p>
                <Link
                    href="/"
                    className="inline-block px-6 py-3 border-2 border-green-500 text-green-500 hover:bg-green-500 hover:text-white transition duration-300"
                >
                    Go Home
                </Link>
            </div>
        </div>
    )
}

export default NotFound