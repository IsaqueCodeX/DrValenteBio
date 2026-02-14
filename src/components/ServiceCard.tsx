import { LucideIcon } from "lucide-react";

interface ServiceCardProps {
    icon: LucideIcon;
    title: string;
    desc: string;
}

const ServiceCard = ({ icon: Icon, title, desc }: ServiceCardProps) => {
    return (
        <div className="group relative overflow-hidden rounded-xl border border-white/10 bg-[#10375C]/95 backdrop-blur-xl px-5 py-4 transition-all duration-500 hover:border-[#FFA500]/50 hover:bg-[#10375C] hover:shadow-[0_0_20px_-5px_rgba(255,165,0,0.3)]">
            <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

            <div className="relative flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gold/10 text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-black">
                    <Icon className="h-5 w-5" />
                </div>

                <div>
                    <h3 className="font-serif text-sm font-semibold text-white tracking-wide">
                        {title}
                    </h3>
                    <p className="mt-1 text-xs text-gray-300 font-light leading-relaxed">
                        {desc}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default ServiceCard;
