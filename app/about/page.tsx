import Link from "next/link";

export default function Page() {
    return (
        <div className="min-h-screen bg-black text-white">
            {/* Hero Section */}
            <section className="relative h-[500px] bg-gradient-to-br from-emerald-900/40 to-black overflow-hidden">
                <div className="absolute inset-0 bg-[url('/about-hero.jpg')] bg-cover bg-center opacity-20" />
                <div className="relative z-10 container mx-auto px-6 h-full flex items-center">
                    <div className="max-w-3xl">
                        <h1 className="text-5xl md:text-6xl font-bold mb-6 text-white">
                            Empowering Vendors,
                            <span className="block text-emerald-400">Connecting Buyers</span>
                        </h1>
                        <p className="text-xl text-gray-300 leading-relaxed">
                            SparkCart is a revolutionary multi-vendor marketplace bringing together quality products,
                            trusted sellers, and satisfied customers in one seamless platform.
                        </p>
                    </div>
                </div>
            </section>
            {/* Our Story Section */}
            <section className="py-20 bg-zinc-900">
                <div className="container mx-auto px-6">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-4xl font-bold mb-6 text-emerald-400">Our Story</h2>
                            <p className="text-gray-300 mb-4 leading-relaxed">
                                Founded in 2020, SparkCart emerged from a simple vision: to create a marketplace
                                where independent vendors could thrive alongside established brands, and where
                                customers could discover unique products with confidence.
                            </p>
                            <p className="text-gray-300 mb-4 leading-relaxed">
                                What started as a small platform with 50 vendors has grown into a thriving
                                ecosystem of over 10,000 sellers across 25 countries, serving millions of
                                satisfied customers worldwide.
                            </p>
                            <p className="text-gray-300 leading-relaxed">
                                Today, we&apos;re proud to be one of the fastest-growing multi-vendor platforms,
                                combining cutting-edge technology with old-fashioned customer service values.
                            </p>
                        </div>
                        <div className="relative h-[400px] rounded-lg overflow-hidden bg-emerald-900/20">
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="text-center">
                                    <div className="text-6xl mb-4">🏪</div>
                                    <p className="text-emerald-400 text-2xl font-semibold">10,000+ Vendors</p>
                                    <p className="text-gray-400">Worldwide</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission & Vision Section */}
            <section className="py-20 bg-black">
                <div className="container mx-auto px-6">
                    <div className="grid md:grid-cols-2 gap-12">
                        <div className="bg-zinc-900 p-8 rounded-lg border border-emerald-900/30">
                            <div className="text-4xl mb-4">🎯</div>
                            <h3 className="text-3xl font-bold mb-4 text-emerald-400">Our Mission</h3>
                            <p className="text-gray-300 leading-relaxed">
                                To democratize e-commerce by providing vendors of all sizes with professional
                                tools, secure infrastructure, and a global audience, while ensuring customers
                                enjoy a safe, diverse, and delightful shopping experience.
                            </p>
                        </div>
                        <div className="bg-zinc-900 p-8 rounded-lg border border-emerald-900/30">
                            <div className="text-4xl mb-4">🔭</div>
                            <h3 className="text-3xl font-bold mb-4 text-emerald-400">Our Vision</h3>
                            <p className="text-gray-300 leading-relaxed">
                                To become the world&apos;s most trusted multi-vendor marketplace, where innovation
                                meets reliability, and where every transaction strengthens the bond between
                                vendors and customers in a sustainable, fair ecosystem.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Core Values Section */}
            <section className="py-20 bg-zinc-900">
                <div className="container mx-auto px-6">
                    <h2 className="text-4xl font-bold text-center mb-4 text-white">Our Core Values</h2>
                    <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
                        These principles guide every decision we make and shape the culture of our marketplace
                    </p>
                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="text-center">
                            <div className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
                                <span className="text-3xl">🤝</span>
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-emerald-400">Trust & Transparency</h3>
                            <p className="text-gray-300">
                                We build trust through honest communication, fair policies, and transparent
                                operations for both vendors and customers.
                            </p>
                        </div>
                        <div className="text-center">
                            <div className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
                                <span className="text-3xl">💡</span>
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-emerald-400">Innovation</h3>
                            <p className="text-gray-300">
                                We constantly evolve our platform with new features, technologies, and solutions
                                to stay ahead of market needs.
                            </p>
                        </div>
                        <div className="text-center">
                            <div className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
                                <span className="text-3xl">🌍</span>
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-emerald-400">Community First</h3>
                            <p className="text-gray-300">
                                Our success is measured by the success of our vendors and the satisfaction
                                of our customers.
                            </p>
                        </div>
                        <div className="text-center">
                            <div className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
                                <span className="text-3xl">⚡</span>
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-emerald-400">Excellence</h3>
                            <p className="text-gray-300">
                                We strive for excellence in every aspect of our service, from user experience
                                to customer support.
                            </p>
                        </div>
                        <div className="text-center">
                            <div className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
                                <span className="text-3xl">🔒</span>
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-emerald-400">Security</h3>
                            <p className="text-gray-300">
                                Protecting vendor and customer data is paramount. We employ industry-leading
                                security measures.
                            </p>
                        </div>
                        <div className="text-center">
                            <div className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
                                <span className="text-3xl">🌱</span>
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-emerald-400">Sustainability</h3>
                            <p className="text-gray-300">
                                We promote sustainable practices and support vendors committed to environmental
                                responsibility.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Statistics Section */}
            <section className="py-20 bg-black">
                <div className="container mx-auto px-6">
                    <h2 className="text-4xl font-bold text-center mb-16 text-white">SparkCart by the Numbers</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        <div className="text-center">
                            <div className="text-5xl font-bold text-emerald-400 mb-2">10,000+</div>
                            <div className="text-gray-400">Active Vendors</div>
                        </div>
                        <div className="text-center">
                            <div className="text-5xl font-bold text-emerald-400 mb-2">5M+</div>
                            <div className="text-gray-400">Happy Customers</div>
                        </div>
                        <div className="text-center">
                            <div className="text-5xl font-bold text-emerald-400 mb-2">25</div>
                            <div className="text-gray-400">Countries</div>
                        </div>
                        <div className="text-center">
                            <div className="text-5xl font-bold text-emerald-400 mb-2">99.9%</div>
                            <div className="text-gray-400">Uptime</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* What Makes Us Different Section */}
            <section className="py-20 bg-zinc-900">
                <div className="container mx-auto px-6">
                    <h2 className="text-4xl font-bold text-center mb-4 text-white">What Makes Us Different</h2>
                    <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
                        We&apos;re not just another marketplace. Here&#39;s what sets SparkCart apart
                    </p>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <div className="bg-black p-6 rounded-lg border border-emerald-900/30">
                            <h3 className="text-xl font-bold mb-3 text-emerald-400">Vendor Success Tools</h3>
                            <p className="text-gray-300">
                                Comprehensive analytics, marketing tools, and dedicated support to help
                                vendors grow their business.
                            </p>
                        </div>
                        <div className="bg-black p-6 rounded-lg border border-emerald-900/30">
                            <h3 className="text-xl font-bold mb-3 text-emerald-400">Quality Assurance</h3>
                            <p className="text-gray-300">
                                Every vendor is verified, and every product listing is reviewed to ensure
                                quality and authenticity.
                            </p>
                        </div>
                        <div className="bg-black p-6 rounded-lg border border-emerald-900/30">
                            <h3 className="text-xl font-bold mb-3 text-emerald-400">Secure Payments</h3>
                            <p className="text-gray-300">
                                Bank-level encryption and secure payment processing with multiple payment
                                options for convenience.
                            </p>
                        </div>
                        <div className="bg-black p-6 rounded-lg border border-emerald-900/30">
                            <h3 className="text-xl font-bold mb-3 text-emerald-400">24/7 Support</h3>
                            <p className="text-gray-300">
                                Round-the-clock customer support for both buyers and sellers via chat,
                                email, and phone.
                            </p>
                        </div>
                        <div className="bg-black p-6 rounded-lg border border-emerald-900/30">
                            <h3 className="text-xl font-bold mb-3 text-emerald-400">Fair Commission</h3>
                            <p className="text-gray-300">
                                Competitive commission rates that allow vendors to maintain healthy margins
                                while we grow together.
                            </p>
                        </div>
                        <div className="bg-black p-6 rounded-lg border border-emerald-900/30">
                            <h3 className="text-xl font-bold mb-3 text-emerald-400">Global Reach</h3>
                            <p className="text-gray-300">
                                Multi-currency support, international shipping integration, and localized
                                experiences for global markets.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Commitment Section */}
            <section className="py-20 bg-black">
                <div className="container mx-auto px-6">
                    <h2 className="text-4xl font-bold text-center mb-4 text-white">Our Commitment to You</h2>
                    <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
                        Whether you&apos;re a vendor or a customer, these are the promises we make
                    </p>
                    <div className="max-w-4xl mx-auto space-y-6">
                        <div className="bg-zinc-900 p-6 rounded-lg border-l-4 border-emerald-500">
                            <h3 className="text-xl font-bold mb-2 text-emerald-400">To Our Vendors</h3>
                            <p className="text-gray-300">
                                We commit to providing you with powerful tools, fair policies, timely payments,
                                and the support you need to build and scale your business on our platform.
                            </p>
                        </div>
                        <div className="bg-zinc-900 p-6 rounded-lg border-l-4 border-emerald-500">
                            <h3 className="text-xl font-bold mb-2 text-emerald-400">To Our Customers</h3>
                            <p className="text-gray-300">
                                We commit to ensuring every purchase is protected, every vendor is vetted,
                                and every concern is addressed promptly with care and professionalism.
                            </p>
                        </div>
                        <div className="bg-zinc-900 p-6 rounded-lg border-l-4 border-emerald-500">
                            <h3 className="text-xl font-bold mb-2 text-emerald-400">To Our Community</h3>
                            <p className="text-gray-300">
                                We commit to fostering an inclusive, fair marketplace that creates opportunities,
                                respects diversity, and contributes positively to the global economy.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="py-20 bg-zinc-900">
                <div className="container mx-auto px-6">
                    <h2 className="text-4xl font-bold text-center mb-4 text-white">Leadership Team</h2>
                    <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
                        Meet the passionate individuals driving SparkCart forward
                    </p>
                    <div className="grid md:grid-cols-4 gap-8">
                        <div className="text-center">
                            <div className="w-32 h-32 bg-emerald-900/40 rounded-full mx-auto mb-4 flex items-center justify-center">
                                <span className="text-5xl">👨‍💼</span>
                            </div>
                            <h3 className="text-xl font-bold text-white mb-1">John Anderson</h3>
                            <p className="text-emerald-400 mb-2">CEO & Founder</p>
                            <p className="text-sm text-gray-400">20+ years in e-commerce</p>
                        </div>
                        <div className="text-center">
                            <div className="w-32 h-32 bg-emerald-900/40 rounded-full mx-auto mb-4 flex items-center justify-center">
                                <span className="text-5xl">👩‍💼</span>
                            </div>
                            <h3 className="text-xl font-bold text-white mb-1">Sarah Chen</h3>
                            <p className="text-emerald-400 mb-2">CTO</p>
                            <p className="text-sm text-gray-400">Former tech lead at Amazon</p>
                        </div>
                        <div className="text-center">
                            <div className="w-32 h-32 bg-emerald-900/40 rounded-full mx-auto mb-4 flex items-center justify-center">
                                <span className="text-5xl">👨‍💻</span>
                            </div>
                            <h3 className="text-xl font-bold text-white mb-1">Michael Roberts</h3>
                            <p className="text-emerald-400 mb-2">COO</p>
                            <p className="text-sm text-gray-400">Operations expert</p>
                        </div>
                        <div className="text-center">
                            <div className="w-32 h-32 bg-emerald-900/40 rounded-full mx-auto mb-4 flex items-center justify-center">
                                <span className="text-5xl">👩‍🎨</span>
                            </div>
                            <h3 className="text-xl font-bold text-white mb-1">Emily Martinez</h3>
                            <p className="text-emerald-400 mb-2">CMO</p>
                            <p className="text-sm text-gray-400">Brand strategist</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Call to Action Section */}
            <section className="py-20 bg-gradient-to-br from-emerald-900 to-black">
                <div className="container mx-auto px-6 text-center">
                    <h2 className="text-4xl font-bold mb-6 text-white">Join the SparkCart Community</h2>
                    <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                        Whether you&apos;re looking to start selling or discover unique products,
                        there&apos;s a place for you in our marketplace.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            prefetch={false}
                            href="#"
                            className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-4 rounded-lg font-semibold transition-colors"
                        >
                            Become a Seller
                        </Link>
                        <Link
                            prefetch={false}
                            href="/products"
                            className="bg-white hover:bg-gray-100 text-black px-8 py-4 rounded-lg font-semibold transition-colors"
                        >
                            Start Shopping
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}