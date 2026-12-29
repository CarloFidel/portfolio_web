import { useEffect, useState } from 'react'
import ReactPlayer from 'react-player'

interface Props {
    videoUrl: string
    posterUrl: string
    /** En la portada arranca solo, en silencio y en bucle; en la ficha lo controla el usuario */
    autoPlay?: boolean
    /** Arranca con sonido al montarse, tras un clic del usuario */
    startPlaying?: boolean
}

export const VideoPlayer = ({ videoUrl, posterUrl, autoPlay = true, startPlaying = false }: Props) => {

    const [isScrolling, setIsScrolling] = useState<boolean>(false)

    useEffect(() => {
        if (!autoPlay) return

        window.addEventListener('scroll', () => {
            setIsScrolling(true)
        })

    }, [autoPlay])

    return (

        <ReactPlayer
            src={videoUrl}
            // react-player no reenvía `poster` al <video>, así que se asigna por ref
            ref={(video: HTMLVideoElement | null) => video?.setAttribute('poster', posterUrl)}
            playsInline
            controls
            width="100%"
            height="auto"
            className='rounded-2xl'
            preload="metadata"
            autoPlay={startPlaying}
            loop={autoPlay}
            muted={autoPlay}
            playing={autoPlay ? isScrolling : undefined}
            onPlay={autoPlay ? undefined : () => document.querySelectorAll("audio").forEach((audio) => audio.pause())}

        />)
}
