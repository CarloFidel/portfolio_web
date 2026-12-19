import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { PATHS } from "../../constants/paths.constatnts";
import { useLanguage } from "../../contexts/language/LanguageContext"
import { SELECTED_WORKS } from "../../constants/data.constants"
import { CustomCard } from "../common/CustomCard"
import { EmblaCarousel } from "../ui/EmblaCarousel"





export const SelectedWorksSection = () => {
  const { messages } = useLanguage()

  return (
    <section className='w-full justify-center items-center pt-2 flex flex-col gap-6 px-4 lg:px-[var(--desktop-gutter)] mt-8' id="work">
      <div className='flex border-b border-border pb-4 justify-between items-center w-full'>
        <h2 className='font-serif text-3xl md:text-7xl lg:text-[length:var(--desktop-heading-size)] text-title '>
          {messages.sections.selected.toUpperCase()}
        </h2>
        <p className='text-muted light:text-shert font-extralight'>
          {SELECTED_WORKS.length} {messages.sections.projects}
        </p>
      </div>
      <div className='grid grid-cols-2 md:grid-cols-3 lg:hidden gap-6 w-full'>
        {SELECTED_WORKS.map((work, index) => (
          <CustomCard key={index} id={work.id} title={work.title} url={work.img} size="medium" type="vertical" />
        ))}
      </div>
      <div className="hidden lg:block w-full lg:max-w-none">
        <EmblaCarousel />
      </div>
      <Link
        to={PATHS.WORKS_PAGE}
        className="inline-flex items-center gap-2 self-end border-b border-muted py-2 text-sm text-title transition-colors hover:border-foreground hover:text-foreground"
      >
        {messages.sections.viewAll} <ArrowUpRight size={16} aria-hidden="true" />
      </Link>
    </section>
  )
}
