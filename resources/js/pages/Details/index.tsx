import LogoLoop from '@/components/LogoLoop';
import DetailsImage from '@assets/images/gradient-ui-ux-background.png';
import { SiReact, SiNextdotjs, SiTypescript, SiTailwindcss } from 'react-icons/si';

const techLogos = [
    { node: <SiReact />, title: "React", href: "https://react.dev" },
    { node: <SiNextdotjs />, title: "Next.js", href: "https://nextjs.org" },
    { node: <SiTypescript />, title: "TypeScript", href: "https://www.typescriptlang.org" },
    { node: <SiTailwindcss />, title: "Tailwind CSS", href: "https://tailwindcss.com" },
];

export default function Details() {
    return (
        <div className="max-w-7xl w-full px-6 py-12 snap-start h-screen">
            <div className="grid grid-cols-2 gap-8 mt-10">
                <div className="self-center">
                    <span className="subtitle text-app-primary border-app-primary">Conquistas</span>
                    <p className="font-bold text-2xl text-primary mt-5">Lorem ipsum dolor sit <span className="text-app-primary">amet consectetur adipisicing</span> elit. At, labore eaque ex impedit molestias dolor? Adipisci quidem eos est animi facere eum sint sed necessitatibus nihil obcaecati, ducimus eaque eveniet.</p>
                </div>

                <div className="self-center">
                    <img src={DetailsImage} alt="Rocket" className="w-full object-contain mx-auto" />
                </div>
            </div>

            <div style={{ height: '200px', position: 'relative', overflow: 'hidden' }}>
                <LogoLoop
                    logos={techLogos}
                    speed={120}
                    direction="left"
                    logoHeight={48}
                    gap={40}
                    pauseOnHover
                    scaleOnHover
                    fadeOut
                    fadeOutColor="#0a0a0a"
                    ariaLabel="Technology partners"
                />
            </div>
        </div>
    )
}
