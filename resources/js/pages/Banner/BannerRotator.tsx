import Aurora from "@/components/Aurora";
import Orb from "@/components/Orb";
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import BgVideo from "@assets/videos/dev.mp4";

export default function BannerRotator() {
    const banners = [
        <div
            key="orb"
            className="z-[1]"
            style={{ width: "100%", height: "600px", position: "relative" }}
        >
            <Orb
                hoverIntensity={0.5}
                rotateOnHover={true}
                hue={0}
                forceHoverState={false}
            />
        </div>,
        <Aurora key="aurora" />,
        <video
            key="video"
            className="absolute top-0 left-0 w-full h-full object-cover filter saturate-150 brightness-30 opacity-30"
            src={BgVideo}
            autoPlay
            loop
            muted
            playsInline
        />,
    ];

    const [currentBanner, setCurrentBanner] = useState(0);

    const nextBanner = () => {
        setCurrentBanner((prev) => (prev + 1) % banners.length);
    };

    const prevBanner = () => {
        setCurrentBanner((prev) => (prev - 1 + banners.length) % banners.length);
    };

    // troca automática a cada 1 hora
    useEffect(() => {
        const interval = setInterval(nextBanner, 3600000);
        return () => clearInterval(interval);
    }, [banners.length]);

    // controle via setas do teclado
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === "ArrowRight") nextBanner();
            if (e.key === "ArrowLeft") prevBanner();
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, []);

    return (
        <div className="relative w-full h-screen overflow-hidden select-none flex justify-center items-center">
            {banners[currentBanner]}
        </div>
    );
}
