"use client"
import React, { useState } from 'react'

const VendorFAQ = () => {
    const [openIndex, setOpenIndex] = useState<null | number>(null);

    const faqs = [
        {
            question: "How much does it cost to sell on SparkCart?",
            answer: "Creating a seller account is completely free. We only charge a small commission on each sale you make, with no hidden fees or monthly subscriptions. Check our Fee Structure page for detailed pricing information."
        },
        {
            question: "What can I sell on SparkCart?",
            answer: "You can sell almost anything legal and new or refurbished. This includes electronics, fashion, home goods, books, art, handmade items, and much more. Review our Seller Guidelines for a complete list of permitted and prohibited items."
        },
        {
            question: "How long does it take to get approved?",
            answer: "Most seller accounts are reviewed and approved within 24-48 hours. During peak times, it may take up to 3-5 business days. We'll notify you via email once your account is approved and you can start listing products."
        },
        {
            question: "How do I receive payments?",
            answer: "Payments are deposited directly to your bank account on a regular schedule (weekly or bi-weekly, depending on your preference). We support multiple payment methods and currencies. All transactions are secure and protected."
        },
        {
            question: "Do I need to handle shipping?",
            answer: "You have options! You can handle shipping yourself, or you can use our fulfillment service where we store, pack, and ship your products for you. Many sellers use a combination of both methods."
        },
        {
            question: "What support is available for sellers?",
            answer: "We offer 24/7 seller support via chat, email, and phone. You'll also have access to our seller community forum, comprehensive help center, video tutorials, and dedicated account managers for high-volume sellers."
        }
    ];

    const toggleFAQ = (index : number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section id="faq" className="py-20">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold mb-4">Frequently Asked Questions</h2>
                    <p className="text-xl max-w-2xl mx-auto">
                        Everything you need to know about selling on SparkCart
                    </p>
                </div>

                <div className="max-w-3xl mx-auto space-y-4">
                    {faqs.map((faq, index) => (
                        <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
                            <button
                                onClick={() => toggleFAQ(index)}
                                className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                            >
                                <span className="text-lg font-semibold pr-8">{faq.question}</span>
                                <svg
                                    className={`w-6 h-6 text-emerald-600 flex-shrink-0 transform transition-transform ${
                                        openIndex === index ? 'rotate-180' : ''
                                    }`}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>
                            {openIndex === index && (
                                <div className="px-6 pb-6">
                                    <p className="leading-relaxed">{faq.answer}</p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default VendorFAQ