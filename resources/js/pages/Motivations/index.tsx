import Card from "./card";

export default function Motivations() {
    return (
        <div className="max-w-7xl w-full px-6 grid md:grid-cols-1 gap-5 py-10">
            <Card title="Qualidade" description="Buscamos a excelência em tudo o que fazemos." />
            <Card title="Inovação" description="Fomentamos a criatividade e a busca por novas soluções." />
            <Card title="Desempenho" description="Otimizamos nossos processos para resultados superiores." />
        </div>
    )
}
