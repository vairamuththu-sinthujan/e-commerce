import Form from "next/form";
import {Search} from "lucide-react";

const SearchBar = () => {
    return (
        <section className='flex justify-center items-center py-4'>
            <Form action={"/products"} className='flex justify-center rounded-full bg-gray-100 dark:bg-slate-500 px-2'>
                <input type={"text"} name={"category"} placeholder={"Search by Category"} className='w-full h-12 px-4 outline-none'/>
                <button
                    aria-label={"search"}
                    className='text-green-400 cursor-pointer'>
                    <Search/>
                </button>
            </Form>
        </section>
    )
}
export default SearchBar
