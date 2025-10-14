import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowUpRight, ChevronDown, ChevronsDown, MoveUpRight } from "lucide-react";
import BannerImageBack from '@assets/images/banner-bg-front.svg?react';
import BannerImageFront from '@assets/images/banner-bg-back.svg?react';
import GradientText from "@/components/default/GradientText";
import SplitText from "@/components/default/SplitText";
import Orb from "@/components/backgrounds/Orb";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import BgVideo from '@assets/videos/dev.mp4';
import Aurora from "@/components/backgrounds/Aurora";


export default function Banner() {
    const bannerBackRef = useRef<HTMLDivElement>(null);
    const bannerBack2Ref = useRef<HTMLDivElement>(null);
    const bannerFrontRef = useRef<HTMLDivElement>(null);
    const bannerFront2Ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (bannerBackRef.current) {
            const tl = gsap.timeline({ repeat: -1, yoyo: true });
            tl.to(bannerBackRef.current, { x: -2, y: -2, duration: 3, ease: "power1.inOut" })
                .to(bannerBackRef.current, { x: 1, y: -3, duration: 3, ease: "power1.inOut" })
                .to(bannerBackRef.current, { x: 3, y: -1.5, duration: 3, ease: "power1.inOut" })
                .to(bannerBackRef.current, { x: 0, y: 0, duration: 3, ease: "power1.inOut" });
        }

        if (bannerBack2Ref.current) {
            const tl2 = gsap.timeline({ repeat: -1, yoyo: true });
            tl2.to(bannerBack2Ref.current, { x: 2.5, y: 2.5, duration: 3, ease: "power1.inOut" })
                .to(bannerBack2Ref.current, { x: -2, y: 3, duration: 3, ease: "power1.inOut" })
                .to(bannerBack2Ref.current, { x: -3.5, y: 1.5, duration: 3, ease: "power1.inOut" })
                .to(bannerBack2Ref.current, { x: 0, y: 0, duration: 3, ease: "power1.inOut" });
        }

        if (bannerFrontRef.current) {
            const tl3 = gsap.timeline({ repeat: -1, yoyo: true });
            tl3.to(bannerFrontRef.current, { x: 2, y: 2, duration: 3, ease: "power1.inOut" })
                .to(bannerFrontRef.current, { x: -1, y: 3, duration: 3, ease: "power1.inOut" })
                .to(bannerFrontRef.current, { x: -3, y: 1.5, duration: 3, ease: "power1.inOut" })
                .to(bannerFrontRef.current, { x: 0, y: 0, duration: 3, ease: "power1.inOut" });
        }

        if (bannerFront2Ref.current) {
            const tl4 = gsap.timeline({ repeat: -1, yoyo: true });
            tl4.to(bannerFront2Ref.current, { x: -2.5, y: -2.5, duration: 3, ease: "power1.inOut" })
                .to(bannerFront2Ref.current, { x: 2, y: -3, duration: 3, ease: "power1.inOut" })
                .to(bannerFront2Ref.current, { x: 3.5, y: -1.5, duration: 3, ease: "power1.inOut" })
                .to(bannerFront2Ref.current, { x: 0, y: 0, duration: 3, ease: "power1.inOut" });
        }
    }, []);

    return (
        <div className="w-full snap-start h-screen flex justify-center items-center relative overflow-hidden">
            <div className="max-w-7xl w-full px-6 absolute">
                <div className="w-full h-screen flex justify-center items-center flex-col gap-4 gap-y-8 text-center relative">
                    <GradientText>Óla, Me chamo Victor</GradientText>

                    <SplitText
                        text="Desenvolvedor Fullstack"
                        tag="h1"
                        className="text-4xl md:text-6xl font-extrabold text-app-primary"
                        textAlign="center"
                    />

                    <p className="text-gray-600">Sou um desenvolvedor com foco no desempenho e qualidade, aonde desenvolvo diversas soluções para o seu negócio.</p>

                    <div className="flex flex-row gap-8 mt-10">
                        <Button className="relative z-10 group" variant="outline" size="2xl">
                            Ver Projetos
                            <ChevronsDown className="group-hover:animate-bounce duration-300" />
                        </Button>
                        <Button className="relative z-10 duration-500 group" variant="gradient" size="2xl">
                            Contratar
                            <MoveUpRight className="group-hover:rotate-45 duration-300" />
                        </Button>
                    </div>

                    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
                        <p className="animate-bounce text-app-primary">
                            <ChevronDown />
                        </p>
                    </div>
                </div>
            </div>

            {/* <div className="z-[1]" style={{ width: '100%', height: '600px', position: 'relative' }}>
                <Orb
                    hoverIntensity={0.5}
                    rotateOnHover={true}
                    hue={0}
                    forceHoverState={false}
                />
            </div> */}

            {/* <Aurora
                colorStops={["#3A29FF", "#FF94B4", "#FF3232"]}
                blend={0.5}
                amplitude={1.0}
                speed={0.5}
            /> */}

            <video
                className="absolute top-0 left-0 w-full h-full object-cover filter saturate-150 brightness-30 opacity-30"
                src={BgVideo}
                autoPlay
                loop
                muted
                playsInline
            ></video>

            <div className="absolute">
                <div className="relative w-screen h-screen">
                    <div ref={bannerFrontRef} className="w-[25%] object-contain top-0 right-0 absolute">
                        <BannerImageFront className="text-app-primary" />
                    </div>
                    <div ref={bannerBackRef} className="w-[25%] object-contain top-0 right-0 absolute">
                        <BannerImageBack className="text-background/80" />
                    </div>
                </div>
            </div>

            <div className="absolute">
                <div className="relative w-screen h-screen">
                    <div ref={bannerFront2Ref} className="w-[25%] object-contain left-0 bottom-0 absolute">
                        <BannerImageFront className="rotate-180 text-app-primary" />
                    </div>
                    <div ref={bannerBack2Ref} className="w-[25%] object-contain left-0 bottom-0 absolute">
                        <BannerImageBack className="rotate-180 text-background/80" />
                    </div>
                </div>
            </div>
        </div>
    )
}
