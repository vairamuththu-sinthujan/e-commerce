import {RegisterLink} from "@kinde-oss/kinde-auth-nextjs/components";

const BecomeSeller = () => {
    return (
        <div>
            <section className='mt-8'>

                <RegisterLink>
                <button className='w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-6 rounded-lg shadow-lg shadow-green-500/30 transition-all duration-200 hover:shadow-xl hover:shadow-green-500/40'>
                    signup or login to become a seller
                </button>
                </RegisterLink>
            </section>
        </div>
    )
}
export default BecomeSeller
