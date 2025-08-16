import Image from "next/image"


function Autoslider({images , duration}) {
    return (
        <>

            <div className=' h-72 mt-10 overflow-hidden flex'>

                <div className='flex gap-5 cursor-pointer slider' style={{animationDuration: `${duration}s`}}>

                    {[...images, ...images, ...images, ...images, ...images, ...images].map((best, index) => (

                        <div key={index} className='flex flex-col items-start flex-shrink-0'>
                            <Image src={best.src} alt={best.title} width={195} height={195} className='w-52 h-52 object-cover rounded-md' />
                            <span className='pt-2'>{best.title}</span>
                            <span className='text-gray-400'>{best.author}</span>

                        </div>
                    ))}



                </div>


            </div>






        </>
    )
}

export default Autoslider
