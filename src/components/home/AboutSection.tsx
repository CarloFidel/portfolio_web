import { useLanguage } from "../../contexts/language/LanguageContext";

export const AboutSection = () => {
    const { messages } = useLanguage();
    return (
        <section id="about" className='w-full justify-center items-center pt-2 flex flex-col gap-6 px-4 lg:px-[var(--desktop-gutter)] mt-12'>
            <div className='flex flex-row border-b border-border pb-4 justify-center items-center w-full'>
                <h2 className='font-serif text-3xl md:text-7xl lg:text-[length:var(--desktop-heading-size)] text-title w-full text-center'>
                    {messages.sections.about.toUpperCase()}
                </h2>
            </div>

            <p className='text-muted font-extralight text-start max-w-3xl'>{messages.about.p1}</p>
            <p className='text-muted font-extralight text-start max-w-3xl'>{messages.about.p2}</p>
            <p className='text-muted font-extralight text-start max-w-3xl'>{messages.about.p3}</p>
        </section>
    )
}
