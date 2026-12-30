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
import posterLaCulpadeLaSalamandra from '../assets/project_images/poster_la_culpa.jpg'
import raptusTenderDark from '../assets/audio/de_raptus/tender_dark.mp3'
import raptusTention from '../assets/audio/de_raptus/tention.mp3'
import raptusThemeChanged from '../assets/audio/de_raptus/theme_change.mp3'
import raptusNoMore from '../assets/audio/de_raptus/no_more.mp3'
import anamelys from '../assets/audio/mujeres_que_suenan/anamelys.mp3'
import arteProscrito from '../assets/audio/mujeres_que_suenan/arte_proscrito.mp3'
import compadecerse from '../assets/audio/mujeres_que_suenan/compadecerse.mp3'
import daniela from '../assets/audio/mujeres_que_suenan/daniela.mp3'
import esperanza from '../assets/audio/mujeres_que_suenan/esperanza.mp3'
import katy from '../assets/audio/mujeres_que_suenan/katy.mp3'
import unPais from '../assets/audio/mujeres_que_suenan/un_pais.mp3'
import laCulpadeLaSalamandra from '../assets/audio/la_culpa/la_salamandra.mp3'
import monumento from '../assets/audio/la_culpa/monument_view.mp3'
import monumento01 from '../assets/audio/la_culpa/monument_view_01.mp3'
import niebla from '../assets/audio/la_culpa/niebla.mp3'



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
    LA_CULPA_DE_LA_SALAMANDRA: posterLaCulpadeLaSalamandra,
}

export const PROJECT_AUDIO = {
    LA_CULPA_DE_LA_SALAMANDRA: {
        LA_CULPA_DE_LA_SALAMANDRA: laCulpadeLaSalamandra,
        MONUMENTO: monumento,
        MONUMENTO_01: monumento01,
        NIEBLA: niebla,
    },
    DE_RAPTUS: {
        TENDER_DARK: raptusTenderDark,
        TENTION: raptusTention,
        THEME_CHANGED: raptusThemeChanged,
        NO_MORE: raptusNoMore,
    },
    MUJERES_QUE_SUENAN: {
        ANAMELYS: anamelys,
        ARTE_PROSCRITO: arteProscrito,
        COMPADECERSE: compadecerse,
        DANIELA: daniela,
        ESPERANZA: esperanza,
        KATY: katy,
        UN_PAIS: unPais,
    }
}
