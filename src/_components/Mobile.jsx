"use client"
import Image from "next/image"
import { Parallax, ParallaxProvider } from "react-scroll-parallax"

const iponeImage = [
    { src: "/assets/images/iphone_01.png", title: "Audio Book 01", speed: 10, index:0 },
    { src: "/assets/images/iphone_02.png", title: "Audio Book 02", speed: 20, index:2 },
    { src: "/assets/images/iphone_03.png", title: "Audio Book 03", speed: 10, index:3 },
    { src: "/assets/images/iphone_04.png", title: "Audio Book 04", speed: 20, index:4 },
    { src: "/assets/images/iphone_05.png", title: "Audio Book 05", speed: 10, index:5 },

]

function Mobile() {
    return (
        
        <ParallaxProvider>
            <div className="flex gap-10 mx-auto justify-center align-middle overflow-hidden h-[38rem] max-w-[1600px]">
                {iponeImage.map(({ src, title, speed }, index) => (
                    <Parallax speed={speed} key={index}>
                        <Image src={src} alt={title} width={279} height={576} />
                    </Parallax>
                ))}
            </div>
        </ParallaxProvider>
    
    )
}

export default Mobile
