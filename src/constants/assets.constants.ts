import heroImage from '../assets/hero_img.png'
import aboutImage from '../assets/fotos_estudio/2312_carlo fidel_0121.jpg'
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
import laCulpadeLaSalamandra from '../assets/audio/la_culpa/salamandra.mp3'
import monument from '../assets/audio/la_culpa/monument.mp3'
import monumentoView from '../assets/audio/la_culpa/monument_view.mp3'
import monumentoPresence from '../assets/audio/la_culpa/monument_presence.mp3'
import niebla from '../assets/audio/la_culpa/fog.mp3'
import posterNoEsNo from '../assets/project_images/poster_no_es_no.jpeg'
import atTheEndViolence from '../assets/audio/no_es_no/at_the_end_violence.mp3'
import ending from '../assets/audio/no_es_no/ending.mp3'
import intro from '../assets/audio/no_es_no/Intro.mp3'
import aDangerousGame from '../assets/audio/el_mago/a_dangerous-game.mp3'
import posterElMago from '../assets/project_images/poster_el_mago.jpg'
import posterVine from '../assets/project_images/poster_vine.jpg'
import aflorando from '../assets/audio/vine/aflora.mp3'
import descontrol from '../assets/audio/vine/descontrol.mp3'
import elBanio from '../assets/audio/vine/el_baño.mp3'
import encuentro from '../assets/audio/vine/encuentro.mp3'
import laPlaya from '../assets/audio/vine/la_playa.mp3'
import preludio from '../assets/audio/vine/preludio.mp3'
import final from '../assets/audio/vine/final.mp3'
import posterCelda from '../assets/project_images/celda.png'
import posterWestwood from '../assets/project_images/poster_westwood_vertical.jpg'
import videoPosterWestwood from '../assets/project_images/poster_west_contest.png'
import videoWestwood from '../assets/video/westwood_contest.mp4'
import videoCelda from '../assets/video/celda.mp4'
import ambience from '../assets/audio/crimson/ambience.mp3'
import posterCrimson from '../assets/project_images/poster_crimson_vertical.jpg'




export const MEDIA_PATHS = {
    HERO_IMAGE_WEB: heroImagePhoneDark,
    HERO_IMAGE_WEB_LIGHT: heroImagePhoneLight,

    MISC_IMAGE_WEB: miscImageDark,
    MISC_IMAGE_WEB_LIGHT: miscImageLight,

    HERO_IMAGE_PHONE: heroImagePhoneDark,
    HERO_IMAGE_PHONE_LIGHT: heroImagePhoneLight,

    ABOUT_IMAGE: aboutImage,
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
    NO_ES_NO: posterNoEsNo,
    EL_MAGO: posterElMago,
    VINE: posterVine,
    CELDA: posterCelda,
    WESTWOOD: posterWestwood,
    WESTWOOD_VIDEO: videoPosterWestwood,
    CRIMSON: posterCrimson,
}

export const PROJECT_AUDIO = {
    LA_CULPA_DE_LA_SALAMANDRA: {
        LA_CULPA_DE_LA_SALAMANDRA: laCulpadeLaSalamandra,
        MONUMENT: monument,
        MONUMENTO_VIEW: monumentoView,
        MONUMENTO_PRESENCE: monumentoPresence,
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
    }, 
    NO_ES_NO: {
        AT_THE_END_VIOLENCE: atTheEndViolence,
        ENDING: ending,
        INTRO: intro,
    },
    EL_MAGO: {
        A_DANGEROUS_GAME: aDangerousGame,
    },
    VINE: {
        PRELUDIO: preludio,
        AFLORA_EL_DESEO: aflorando,
        DESCONTROL: descontrol,
        EL_BAÑO: elBanio,
        ENCUENTRO: encuentro,
        FINAL: final,
        LA_PLAYA: laPlaya,
    },
    CRIMSON: {
        CRIMSON: ambience,
    },
}

export const PROJECT_VIDEOS = {
    WESTWOOD: videoWestwood,
    CELDA: videoCelda,
}