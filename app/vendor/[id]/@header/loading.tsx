import {Loader} from "lucide-react";

const Loading = () => {
    return (
        <div className='w-full flex flex-col items-center'>
            <Loader className='animate-spin text-green-400' size={64}/>
            <p>Loading vendor Details...</p>
        </div>
    );
};

export default Loading;
