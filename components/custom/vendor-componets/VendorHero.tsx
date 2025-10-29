import Link from "next/link";

const VendorHero = () => {
    return (
        <section id="create" className="relative bg-gradient-to-br from-emerald-900 to-emerald-100 rounded-2xl py-20">
            <div className="container mx-auto px-6">
                <div className="max-w-4xl mx-auto text-center">
                    <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                        Grow Your Business with SparkCart
                    </h1>
                    <p className="text-xl text-white/90 mb-8 leading-relaxed">
                        Join thousands of successful sellers and reach millions of customers.
                        Start your journey today with our easy-to-use platform and comprehensive seller tools.
                    </p>
                    <Link
                        href="/vendor/create"
                        className="inline-block bg-white hover:bg-gray-100 text-emerald-900 px-10 py-4 rounded-lg font-semibold text-lg transition-all transform hover:scale-105 hover:shadow-xl"
                    >
                        Start Selling Now
                    </Link>
                </div>

                <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    <div className="text-center text-white">
                        <div className="text-4xl font-bold mb-2">500K+</div>
                        <div className="text-white/80">Active Sellers</div>
                    </div>
                    <div className="text-center text-white">
                        <div className="text-4xl font-bold mb-2">10M+</div>
                        <div className="text-white/80">Monthly Customers</div>
                    </div>
                    <div className="text-center text-white">
                        <div className="text-4xl font-bold mb-2">98%</div>
                        <div className="text-white/80">Seller Satisfaction</div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default VendorHero