import { ChevronDown } from "lucide-react";

export default function ScrollDownButton() {
    const handleScrollDown = () => {
        console.log("scrolling down");
        const section = document.getElementById("#section2"); // sem #
        if (section) {
            section.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <button
            onClick={handleScrollDown}
            className="animate-bounce text-app-primary mx-auto mt-6 cursor-pointer hover:text-app-secondary transition-colors"
        >
            <ChevronDown size={32} />
        </button>
    );
}
