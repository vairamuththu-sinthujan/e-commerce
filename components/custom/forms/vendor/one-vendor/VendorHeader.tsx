import { MapPin, Calendar, Package } from 'lucide-react';
import Image from "next/image";
import {VendorData} from "@/action/vendorActions";
import {ObjectId} from "bson";


// SVG Icons
const FacebookIcon = () => (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
    </svg>
);

const InstagramIcon = () => (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
    </svg>
);

const YouTubeIcon = () => (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
    </svg>
);

export default function VendorHeader({ data }: { data: VendorData }) {
    const location = `${data.address.city}, ${data.address.state}`;
    const joinedDate = data.joinedDate || new ObjectId(data.id).getTimestamp().toDateString();
    console.log(joinedDate)
    const totalProducts = data.totalProducts || 0;

    return (
        <div className="w-full bg-white shadow-2xl rounded-2xl p-2 sm:p-4 md:p-6 lg:p-8 dark:bg-gray-900">
            {/* Banner Section */}
            <div className="relative w-full h-32 sm:h-40 md:h-48 bg-gray-200 dark:bg-gray-800 overflow-hidden rounded-2xl">
                {data.banner ? (
                    <Image
                        width={1200}
                        height={400}
                        src={data.banner}
                        alt="Vendor banner"
                        className="w-full h-full object-cover"
                        priority
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400 dark:text-gray-600">
                        Banner
                    </div>
                )}
            </div>

            {/* Profile Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="relative flex flex-col sm:flex-row items-start sm:items-end gap-4 sm:gap-6 -mt-12 sm:-mt-16">
                    {/* Logo */}
                    <div className="relative flex-shrink-0">
                        <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full border-4 border-white dark:border-gray-900 bg-white dark:bg-gray-800 overflow-hidden shadow-lg">
                            {data.logo ? (
                                <Image
                                    width={128}
                                    height={128}
                                    src={data.logo}
                                    alt={data.vendorName}
                                    className="w-full h-full object-cover"
                                    priority
                                />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-2xl font-bold text-gray-400 dark:text-gray-600">
                                    {data.vendorName.charAt(0).toUpperCase()}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Vendor Info & Actions */}
                    <div className="flex-1 w-full sm:w-auto min-w-0 pb-4">
                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                            {/* Name and Description */}
                            <div className="min-w-0 bg-white dark:bg-gray-800 rounded-lg p-4 sm:p-6 shadow-lg flex-1">
                                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white truncate">
                                    {data.vendorName}
                                </h1>
                                <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mt-1">
                                    {data.vendorDescription}
                                </p>
                            </div>

                            {/* Social Links & Follow Button */}
                            <div className="flex items-center gap-3 flex-shrink-0">
                                {data.socialMedias && (
                                    <div className="flex items-center gap-2">
                                        {data.socialMedias.facebook && (
                                            <a
                                                href={data.socialMedias.facebook}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="w-8 h-8 flex items-center justify-center rounded-full bg-green-500 hover:bg-green-600 transition-colors text-white"
                                                aria-label="Facebook"
                                            >
                                                <FacebookIcon />
                                            </a>
                                        )}
                                        {data.socialMedias.instagram && (
                                            <a
                                                href={data.socialMedias.instagram}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="w-8 h-8 flex items-center justify-center rounded-full bg-green-500 hover:bg-green-600 transition-colors text-white"
                                                aria-label="Instagram"
                                            >
                                                <InstagramIcon />
                                            </a>
                                        )}
                                        {data.socialMedias.youtube && (
                                            <a
                                                href={data.socialMedias.youtube}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="w-8 h-8 flex items-center justify-center rounded-full bg-green-500 hover:bg-green-600 transition-colors text-white"
                                                aria-label="YouTube"
                                            >
                                                <YouTubeIcon />
                                            </a>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Stats */}
                        <div className="flex flex-wrap items-center gap-4 sm:gap-6 mt-4 text-sm text-gray-600 dark:text-gray-400">
                            <div className="flex items-center gap-2">
                                <MapPin className="w-4 h-4 text-green-500" />
                                <span>{location}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Calendar className="w-4 h-4 text-green-500" />
                                <span>{joinedDate}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Package className="w-4 h-4 text-green-500" />
                                <span>{totalProducts}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}