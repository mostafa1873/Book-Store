import React from 'react'
import Autoslider from './Autoslider'

const bestSilling = [
    { src: '/assets/images/book_01.jpg', title: 'Nuclear War', author: 'Rebecca Yarros', index: 0 },
    { src: '/assets/images/book_02.jpg', title: 'Nuclear War', author: 'Rebecca Yarros', index: 1 },
    { src: '/assets/images/book_03.jpg', title: 'Nuclear War', author: 'Rebecca Yarros', index: 2 },
    { src: '/assets/images/book_04.jpg', title: 'Nuclear War', author: 'Rebecca Yarros', index: 3 },
    { src: '/assets/images/book_05.jpg', title: 'Nuclear War', author: 'Rebecca Yarros', index: 4 },
    { src: '/assets/images/book_06.jpg', title: 'Nuclear War', author: 'Rebecca Yarros', index: 5 },
    { src: '/assets/images/book_07.jpg', title: 'Nuclear War', author: 'Rebecca Yarros', index: 6 }
]

const tranding = [
    { src: '/assets/images/book_08.jpg', title: 'Nuclear War', author: 'Rebecca Yarros', index: 7 },
    { src: '/assets/images/book_09.jpg', title: 'Nuclear War', author: 'Rebecca Yarros', index: 8 },
    { src: '/assets/images/book_10.jpg', title: 'Nuclear War', author: 'Rebecca Yarros', index: 9 },
    { src: '/assets/images/book_11.jpg', title: 'Nuclear War', author: 'Rebecca Yarros', index: 10 },
    { src: '/assets/images/book_12.jpg', title: 'Nuclear War', author: 'Rebecca Yarros', index: 11 },
    { src: '/assets/images/book_13.jpg', title: 'Nuclear War', author: 'Rebecca Yarros', index: 12 },
    { src: '/assets/images/book_14.jpg', title: 'Nuclear War', author: 'Rebecca Yarros', index: 13 }
]

function Filter() {
    return (
        <section
            className="text-gray-900 dark:bg-gray-900 dark:text-white">
            <div className="px-4 mx-auto max-w-screen-xl text-center py-24 lg:py-20">

                <h1 className="mb-4 text-4xl font-extrabold tracking-tight leading-none md:text-5xl lg:text-6xl">A library you 'll want.<br />
                    to get lost in.</h1>
                <p className="mb-8 text-lg font-normal lg:text-md sm:px-10 lg:px-48">Apple Books is the single destination for you to find and dive into ebooks you love and will love next. Share your books with up to five family members.All with no subscription or monthly commitment.</p>

                <div className='flex justify-center'>
                    <ul className='flex flex-col sm:flex-row rounded-xl sm:rounded-full justify-center align-middle gap-3 text-sm dark:bg-gray-600 bg-gray-200 p-2 rounded-full'>
                        <li className='px-4 py-2 rounded-full cursor-pointer select-none hover:bg-gray-900 hover:text-white'>Bestselling Audiobooks</li>
                        <li className='px-4 py-2 rounded-full cursor-pointer select-none bg-gray-900 text-white'>New & Tranding Ebooks</li>
                        <li className='px-4 py-2 rounded-full cursor-pointer select-none hover:bg-gray-900 hover:text-white'>Fan-Favorite Audiobooks</li>
                    </ul>
                </div>

                <Autoslider images={bestSilling} duration={20} />
                <Autoslider images={tranding} duration={30} />


            </div>
        </section>


    )

}

export default Filter
