import { useLanguage } from "../../contexts/language/LanguageContext"
import { SELECTED_WORKS } from "../../constants/data.constants"
import { CustomCard } from "../common/CustomCard"
import { EmblaCarousel } from "../ui/EmblaCarousel"





export const SelectedWorksSection = () => {
  const { messages } = useLanguage()

  return (
    <section className='w-full justify-center items-center pt-2 flex flex-col gap-6 px-4 lg:px-[var(--desktop-gutter)] mt-8' id="work">
      <div className='flex border-b border-border pb-4 justify-between items-center w-full'>
        <div>
          <h2 className='font-serif text-3xl md:text-7xl lg:text-[length:var(--desktop-heading-size)] text-title '>
            {messages.sections.selected.toUpperCase()}
          </h2>
          <p className="mt-1 text-xs text-muted md:text-sm">{messages.sections.selectedSubtitle}</p>
        </div>
        <p className='text-muted light:text-shert font-extralight'>
          {SELECTED_WORKS.length} {messages.sections.projects}
        </p>
      </div>
      <div className='grid grid-cols-2 md:grid-cols-4 lg:hidden gap-6 md:gap-4 w-full'>
        {SELECTED_WORKS.map((work, index) => (
          <CustomCard key={index} id={work.id} title={work.title} url={work.img} size="medium" type="vertical" />
        ))}
      </div>
      <div className="hidden lg:block self-stretch lg:-mx-(--desktop-gutter)">
        <EmblaCarousel />
      </div>
    </section>
  )
}
