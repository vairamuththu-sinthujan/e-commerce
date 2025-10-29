import {Banknote, HeartPlusIcon, ShoppingBagIcon, Wallet} from "lucide-react";

const Services = () => {

    const services = [
        {
            name: "Free Shipping",
            description: "Get free shipping on all orders over $50",
            icon: <ShoppingBagIcon className='text-green-400'/>
        },
        {
            name: "Return and Refund",
            description: "We offer a 30-day return policy for all products",
            icon: <Wallet className='text-green-400'/>
        },
        {
            name: "24/7 Support",
            description: "We're here to help you every step of the way",
            icon: <HeartPlusIcon className='text-green-400'/>
        },
        {
            name: "Flexible Payment",
            description: "We accept all major credit cards and PayPal",
            icon: <Banknote className='text-green-400'/>
        }
    ]
    return (
        <div>
            <ul className='grid grid-cols-2 lg:grid-cols-4 justify-between items-center gap-2 bg-slate-500/10 rounded-lg p-4'>
                {
                    services.map((service, index) => (
                        <li key={index} className='flex justify-between items-center gap-2 py-2'>
                            <div className='flex flex-col '>
                                <div className='flex gap-2 items-center'>
                                    {service.icon}
                                    <span className='text-sm lg:text-lg font-semibold'>{service.name}</span>
                                </div>
                                <span className='text-sm text-gray-500'>{service.description}</span>
                            </div>
                        </li>
                    ))
                }
            </ul>
        </div>
    )
}
export default Services
