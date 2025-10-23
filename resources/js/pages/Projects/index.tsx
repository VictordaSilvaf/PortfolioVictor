
const projects = [
    {
        title: "Project One",
        description: "A brief description of Project One.",
        image: "https://picsum.photos/200/301"
    },
    {
        title: "Project Two",
        description: "A brief description of Project Two.",
        image: "https://picsum.photos/200/302"
    },
    {
        title: "Project Three",
        description: "A brief description of Project Three.",
        image: "https://picsum.photos/200/303"
    },
    {
        title: "Project Four",
        description: "A brief description of Project Four.",
        image: "https://picsum.photos/200/304"
    },
    {
        title: "Project One",
        description: "A brief description of Project One.",
        image: "https://picsum.photos/200/301"
    },
    {
        title: "Project Two",
        description: "A brief description of Project Two.",
        image: "https://picsum.photos/200/302"
    },
    {
        title: "Project Three",
        description: "A brief description of Project Three.",
        image: "https://picsum.photos/200/303"
    },
    {
        title: "Project Four",
        description: "A brief description of Project Four.",
        image: "https://picsum.photos/200/304"
    }
];

export default function Projects() {

    return (
        <div className="h-screen w-screen snap-start">
            <div className="max-w-7xl w-full h-full flex pt-32 flex-col mx-auto pb-6">
                <div className="mb-6">
                    <h2 className="text-2xl md:text-3xl font-extrabold text-app-primary">Projects Section</h2>
                    <p className="text-primary/70 max-w-md">This is a placeholder for the Projects section.</p>
                </div>

                <div className="flex-1">
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
                        {projects.map((project, index) => (
                            <div key={index} className="h-full">
                                {projectCard({ title: project.title, description: project.description, image: project.image })}
                            </div>
                        ))}
                    </div>
                    <div className="w-full flex justify-end mt-2">
                        <a href="#" className="text-app-primary font-semibold hover:underline duration-300">Ver todos os projetos</a>
                    </div>
                </div>
            </div>
        </div>
    )
}


function projectCard({
    title,
    description,
    image
}: {
    title: string;
    description: string;
    image: string;
}) {
    return (
        <div className="glassmorphism p-5 flex flex-col justify-between items-start gap-3 h-full">
            <div className="flex flex-col gap-2 w-full">
                <img src={image} alt={`${title} image`} className="w-full h-auto max-h-40 object-cover rounded-md" />
                <h3 className="text-primary font-bold text-xl">{title}</h3>
                <p className="text-primary/70 text-sm">{description}</p>
            </div>
            <div className="mt-auto">
                <a href="#" className="text-app-primary font-semibold hover:underline">Ver mais</a>
            </div>
        </div>
    );
}
