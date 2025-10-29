import React from 'react'
import Link from "next/link";

const VendorQuickLinks = () => {
    const links = [
        {
            title: "Start Selling",
            href: "/vendor/create",
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
            ),
            description: "Create your seller account"
        },
        {
            title: "Seller Central",
            href: "/vendor/dashboard",
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
            ),
            description: "Manage your store"
        },
        {
            title: "Seller Guidelines",
            href: "/vendor/guidelines",
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
            ),
            description: "Policies and best practices"
        },
        {
            title: "Fee Structure",
            href: "/vendor/fees",
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            ),
            description: "Transparent pricing"
        },
        {
            title: "Seller Support",
            href: "/vendor/support",
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
            ),
            description: "Get help anytime"
        }
    ];

    return (
        <section id="resources" className="py-16">
            <div className="container mx-auto px-6">
                <h2 className="text-3xl font-bold text-center mb-12">Seller Resources</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 max-w-7xl mx-auto">
                    {links.map((link, index) => (
                        <Link
                            prefetch={false}
                            key={index}
                            href={link.href}
                            className=" p-6 rounded-lg shadow-sm hover:shadow-md transition-all border border-gray-200 dark:border-gray-800 hover:border-emerald-500 group"
                        >
                            <div className="text-emerald-600 mb-3 group-hover:scale-110 transition-transform">
                                {link.icon}
                            </div>
                            <h3 className="font-semibold mb-1">{link.title}</h3>
                            <p className="text-sm">{link.description}</p>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default VendorQuickLinks