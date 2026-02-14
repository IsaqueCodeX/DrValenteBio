import { LucideIcon } from "lucide-react";

interface ContactButtonProps {
    href: string;
    icon: LucideIcon;
    label: string;
}

const ContactButton = ({ href, icon: Icon, label }: ContactButtonProps) => {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-1 items-center justify-center gap-2 rounded-lg border border-white/10 bg-[#10375C]/95 px-4 py-3 text-xs font-medium text-[#F4F6FF] transition-all duration-300 hover:border-[#FFA500]/50 hover:bg-[#10375C] hover:shadow-lg"
        >
            <Icon className="h-4 w-4 text-gold transition-transform duration-300 group-hover:scale-110" />
            <span className="tracking-wide">{label}</span>
        </a>
    );
};

export default ContactButton;
