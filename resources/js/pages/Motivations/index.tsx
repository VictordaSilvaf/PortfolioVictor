import GradientText from "@/components/default/GradientText";
import Card from "./card";
import RotatingText from "@/components/default/RotatingText";

export default function Motivations() {
    return (
        <div className="h-screen w-screen snap-start">
            <div className="max-w-7xl w-full h-full flex pt-36 items-center justify-between gap-10 mx-auto">
                <div className="flex-1">
                    <GradientText>Lorem</GradientText>

                    <div className="flex flex-row items-center gap-2 text-white mb-5 text-3xl sm:text-4xl md:text-5xl font-bold">
                        Lorem
                        <RotatingText
                            texts={['Lorem', 'Ipsum', 'Dolor', 'Sit Amet']}
                            mainClassName="px-2 sm:px-2 md:px-3 bg-app-primary text-white overflow-hidden py-0.5 sm:py-1 md:py-2 justify-center rounded-lg"
                            staggerFrom={"last"}
                            initial={{ y: "100%" }}
                            animate={{ y: 0 }}
                            exit={{ y: "-120%" }}
                            staggerDuration={0.025}
                            splitLevelClassName="overflow-hidden pb-0.5 sm:pb-1 md:pb-1"
                            transition={{ type: "spring", damping: 30, stiffness: 400 }}
                            rotationInterval={2000}
                        />
                    </div>
                    <p className="text-primary/70 max-w-md">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Alias mollitia aperiam eaque officia animi, enim, odit recusandae, tenetur commodi perferendis similique earum corporis harum excepturi maxime voluptate totam! Excepturi, cupiditate?</p>
                </div>
                <div className="flex flex-col flex-1 gap-5">
                    <Card title="Qualidade" subtitle="Buscamos a excelência em tudo o que fazemos." description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatibus." />
                    <Card title="Inovação" subtitle="Fomentamos a criatividade e a busca por novas soluções." description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatibus." />
                    <Card title="Desempenho" subtitle="Otimizamos nossos processos para resultados superiores." description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatibus." />
                </div>
            </div>
        </div>
    )
}
