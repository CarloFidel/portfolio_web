import { useLanguage } from "../../contexts/language/LanguageContext";
import { STATS } from "../../constants/experience.constants";

export const StatsSection = () => {
    const { messages } = useLanguage();
    const labels = [messages.stats.films, messages.stats.awards, messages.stats.experience];
    return (
        <section className='w-full pt-6'>
            {/* Stats row */}
            <div className="grid grid-cols-3 gap-0">
                {STATS.map((stat, index) => (
                    <div
                        key={labels[index]}
                        className={`flex justify-center items-center flex-col ${index === 1 && "border-x border-border"}`}
                    >
                        <p className="font-serif text-3xl md:text-4xl mb-1" style={{ color: "var(--color-foreground)" }}>{index === 2 ? messages.stats.years : stat.value}</p>
                        <p className="text-xs text-muted light:text-shert uppercase font-light leading-5" >{labels[index]}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}
