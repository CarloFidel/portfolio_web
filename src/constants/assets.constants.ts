import heroImage from '../assets/hero_img.png'
import heroImagePhoneDark from '../assets/hero_img_phone.jpg'
import heroImagePhoneLight from '../assets/hero_img_phone_light.jpg'
import logoBgBlack from '../assets/logo-fondo-negro.png'
import logoBgWhite from '../assets/logo_bg_white.png'
import miscImageDark from '../assets/misc_img_dark.jpg'
import miscImageLight from '../assets/misc_img_light.png'
import videoLanding from '../assets/video/berlin_contest.mp4'
import videoBratislava from '../assets/video/bratislava_orchestra.mp4'
import posterLanding from '../assets/posters/berlin_contest.jpg'
import posterBratislava from '../assets/posters/bratislava_orchestra.jpg'
import posterMujeresQueSueñan from '../assets/project_images/mujeres_que_suenan.jpg'
import posterDeRaptus from '../assets/project_images/poster_de_raptus.jpeg'
import raptusTenderDark from '../assets/audio/de_raptus/tender_dark.mp3'
import raptusTention from '../assets/audio/de_raptus/tention.mp3'
import raptusThemeChanged from '../assets/audio/de_raptus/theme_changed.mp3'
import raptusNoMore from '../assets/audio/de_raptus/no_more.mp3'



export const MEDIA_PATHS = {
    HERO_IMAGE_WEB: heroImagePhoneDark,
    HERO_IMAGE_WEB_LIGHT: heroImagePhoneLight,

    MISC_IMAGE_WEB: miscImageDark,
    MISC_IMAGE_WEB_LIGHT: miscImageLight,

    HERO_IMAGE_PHONE: heroImagePhoneDark,
    HERO_IMAGE_PHONE_LIGHT: heroImagePhoneLight,

    FORM_IMAGE_WEB: heroImage,
    FORM_IMAGE_PHONE: heroImagePhoneLight,

    LOGO_BG_BLACK: logoBgBlack,
    LOGO_BG_WHITE: logoBgWhite,

    VIDEO_LANDING: videoLanding,
    VIDEO_SONGWRIGTER: 'https://youtu.be/XfPB_NJWqqk',
    VIDEO_BRATISLAVA: videoBratislava,

    POSTER_LANDING: posterLanding,
    POSTER_BRATISLAVA: posterBratislava,
    
}

export const PROJECT_IMAGES = {
    BERLIN_CONTEST: posterLanding,
    MUJERES_QUE_SUEÑAN: posterMujeresQueSueñan,
    DE_RAPTUS: posterDeRaptus,
}

export const PROJECT_AUDIO = {
    DE_RAPTUS: {
        TENDER_DARK: raptusTenderDark,
        TENTION: raptusTention,
        THEME_CHANGED: raptusThemeChanged,
        NO_MORE: raptusNoMore,
    },
}
