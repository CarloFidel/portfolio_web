import { useLanguage } from "../../contexts/language/LanguageContext"
import { IoLogoInstagram, IoLogoYoutube } from "react-icons/io"

export const CustomFooter = () => {
    const { messages } = useLanguage()
    return (
        <footer className=" flex justify-between border-t border-border px-6 md:px-10 mx-auto w-full max-w-360 lg:px-[var(--desktop-gutter)] py-8" >
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <p className="text-xs font-light text-muted">
                    © {new Date().getFullYear()} Carlo Fidel. {messages.footer.rights}
                </p>
                <p className="text-xs font-light" style={{ color: "var(--color-muted)" }}>
                    {messages.footer.location}
                </p>
            </div>
            <div className="flex flex-row gap-8 items-center justify-center">
                <IoLogoInstagram size={25} color="#6b6b6b"/>
                <IoLogoYoutube size={20} color="#6b6b6b"/>

            </div>
        </footer>)
}
