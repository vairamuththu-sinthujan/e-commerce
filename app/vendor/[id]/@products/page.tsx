import ProductCollection from "@/components/custom/vendor-componets/for-one-vendor/ProductCollection";

type Props = {
    params: Promise<{
        id: string
    }>
    searchParams?: Promise<{ page?: string }>
}

const Page = async ({params, searchParams}: Props) => {

    const {id} = await params
    const rawPage = (await searchParams)?.page;
    const page = Number.isFinite(Number(rawPage)) ? Number(rawPage) : 0;
    return (
        <div>
            <ProductCollection id={id} page={page}/>

        </div>
    )
}
export default Page
