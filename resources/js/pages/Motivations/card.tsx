import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Card({ title, subtitle, description }: { title: string; subtitle: string; description: string }) {
    const [showContent, setShowContent] = useState(false);

    return (
        <div className="">
            <div className="glassmorphism p-5 flex flex-row justify-between items-center gap-6">
                <div className="flex-1">
                    <p className="text-primary/90 mb-3 text-sm">{subtitle}</p>
                    <h2 className="text-primary font-bold text-2xl uppercase">{title}</h2>

                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: showContent ? 1 : 0, height: showContent ? "auto" : 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        {showContent && (
                            <p className="text-primary/60 mt-3 text-sm">
                                {description}
                            </p>
                        )}
                    </motion.div>
                </div>

                <Button
                    size="icon"
                    className="rounded-full hover:bg-app-primary duration-300 transition-colors"
                    onClick={() => setShowContent((prev) => !prev)} // alterna ao clicar
                >
                    <ChevronRight className={`${showContent ? "rotate-90 transition-transform" : "transition-transform"}`} />
                </Button>
            </div>
        </div>
    );
}
