import { useEffect, useState } from 'react'
import ReactPlayer from 'react-player'

interface Props {
    videoUrl: string
    posterUrl: string
}

export const VideoPlayer = ({ videoUrl, posterUrl }: Props) => {

    const [isScrolling, setIsScrolling] = useState<boolean>(false)

    useEffect(() => {
        window.addEventListener('scroll', () => {
            setIsScrolling(true)
        })

    }, [])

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
            loop
            muted
            playing={isScrolling}

        />)
}
