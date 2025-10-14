import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";


export default function Card({ title, description }: {
    title: string;
    description: string;
}) {
    return (
        <div className="">
            <div className="glassmorphism p-5 flex flex-row justify-between items-center">
                <div className="">
                    <p className="text-primary/70 mb-3 text-sm">{description}</p>
                    <h2 className="text-primary font-bold text-2xl uppercase">{title}</h2>
                </div>

                <Button size="icon" className="rounded-full hover:bg-app-primary duration-300 transition-colors">
                    <ChevronRight />
                </Button>
            </div>
        </div>
    )
}
