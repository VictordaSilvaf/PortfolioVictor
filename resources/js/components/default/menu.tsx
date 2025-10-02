

export default function Menu() {
    return (
        <div className="max-w-7xl w-full px-6 absolute top-8 z-20">
            <div className="max-w-7xl w-full h-20 rounded-3xl glassmorphism flex items-center">
                <div className="flex items-center justify-between p-4 pl-8 pr-8 w-full">
                    <a href="#home">
                        <h1 className="font-semibold text-primary text-2xl">VictorSFDev</h1>
                    </a>

                    <nav className="hidden flex-row md:flex">
                        <a href="#home" className="px-4 py-3 hover:text-indigo-500 text-primary transition duration-300">Home</a>
                        <a href="#about" className="px-4 py-3 hover:text-indigo-500 text-primary transition duration-300">About</a>
                        <a href="#projects" className="px-4 py-3 hover:text-indigo-500 text-primary transition duration-300">Projects</a>
                        <a href="#contact" className="px-4 py-3 hover:text-indigo-500 text-primary transition duration-300">Contact</a>
                    </nav>
                </div>
            </div>
        </div>
    )
}
