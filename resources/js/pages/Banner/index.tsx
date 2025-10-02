import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import BannerImageBack from '@assets/images/banner-bg-front.svg?react';
import BannerImageFront from '@assets/images/banner-bg-back.svg?react';
import GradientText from "@/components/default/GradientText";
import SplitText from "@/components/default/SplitText";
import BgVideo from '@assets/videos/dev.mp4';


export default function Banner() {
    return (
        <div className="w-full h-screen flex justify-center items-center relative overflow-hidden">

            <video
                className="absolute top-0 left-0 w-full h-full object-cover filter saturate-150 brightness-30 opacity-30"
                src={BgVideo}
                autoPlay
                loop
                muted
                playsInline
            ></video>

            {/* Overlay roxo exato #6366F1 */}
            <div className="absolute top-0 left-0 w-full h-full bg-[#6366f1]/30 mix-blend-multiply pointer-events-none"></div>

            <div className="absolute">
                <div className="relative w-screen h-screen">
                    <BannerImageFront className="w-[33%] object-contain top-0 right-0 absolute text-app-primary" />
                    <BannerImageBack className="w-[33%] object-contain top-0 right-0 absolute text-background/80" />
                </div>
            </div>

            <div className="absolute">
                <div className="relative w-screen h-screen">
                    <BannerImageFront className="w-[33%] object-contain rotate-180 left-0 bottom-0 absolute text-app-primary" />
                    <BannerImageBack className="w-[33%] object-contain rotate-180 left-0 bottom-0 absolute text-background/80" />
                </div>
            </div>

            <div className="max-w-7xl w-full px-6">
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
                        <Button variant="outline" size="lg">Ver Projetos</Button>
                        <Button size="lg">Contratar</Button>
                    </div>

                    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
                        <p className="animate-bounce text-app-primary">
                            <ChevronDown />
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}
