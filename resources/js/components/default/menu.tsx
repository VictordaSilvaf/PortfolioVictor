import { Button } from "../ui/button";
import { FaWhatsapp } from "react-icons/fa";

export default function Menu() {
    return (
        <div className="w-full flex justify-center absolute top-5 z-20 px-6">
            <div className="max-w-7xl w-full rounded-full glassmorphism flex items-center">
                <div className="flex items-center justify-between p-4 pl-8 pr-8 w-full">
                    <a href="#home">
                        <h1 className="font-semibold text-primary text-xl">VictorSFDev</h1>
                    </a>

                    <nav className="hidden flex-row md:flex text-xs">
                        <a href="#home" className="px-4 py-3 hover:text-indigo-500 text-primary transition duration-300">Home</a>
                        <a href="#about" className="px-4 py-3 hover:text-indigo-500 text-primary transition duration-300">About</a>
                        <a href="#projects" className="px-4 py-3 hover:text-indigo-500 text-primary transition duration-300">Projects</a>
                        <a href="#contact" className="px-4 py-3 hover:text-indigo-500 text-primary transition duration-300">Contact</a>
                    </nav>

                    <div className="flex flex-row gap-6">
                        <Button variant="outline" size='icon' className="text-xs rounded-full hover:scale-105">
                            <FaWhatsapp />
                        </Button>

                        <Button>Saber Mais</Button>
                    </div>
                </div>
            </div>
        </div>
    )
}
