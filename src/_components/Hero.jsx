import { FaArrowRight, FaBookOpen } from "react-icons/fa";

function Hero() {
    return (
        <section
            className="text-gray-900 dark:bg-gray-900 dark:text-white">
            <div className="px-4 mx-auto max-w-screen-xl text-center py-24 lg:py-20">
                <FaBookOpen className="mx-auto text-8xl bg-orange-400 py-3 px-4 mb-5 rounded-3xl text-white dark:bg-transparent dark:border-orange-400 dark:border-2" />
                <h1 className="mb-4 text-4xl font-extrabold tracking-tight leading-none md:text-5xl lg:text-6xl">Read and discover.<br />
                    All in one app.</h1>
                <p className="mb-8 text-lg font-normal lg:text-md sm:px-10 lg:px-48">Apple Books is the single destination for you to find and dive into ebooks you love and will love next. Share your books with up to five family members.All with no subscription or monthly commitment.</p>
                <div className="flex flex-col space-y-4 sm:flex-row sm:justify-center sm:space-y-0">
                    <a href="#" className="inline-flex justify-center items-center py-3 px-5 text-base font-medium text-center text-white rounded-lg bg-gray-700 hover:bg-gray-400 focus:ring-4 focus:ring-blue-300 dark:focus:ring-blue-900">
                        Get started
                        <FaArrowRight className="ml-3" />
                    </a>
                    <a href="#" className="inline-flex justify-center hover:text-gray-900 items-center py-3 px-5 sm:ms-4 text-base font-medium text-center  border-gray-500 rounded-lg border hover:bg-gray-200 focus:ring-4 focus:ring-gray-400 dark:text-white">
                        Learn more
                    </a>
                </div>
            </div>
        </section>
    )
}

export default Hero
