import React, { useRef, useEffect, useState } from "react";

export default function TextToSpeech({ newAudio }) {
    const audioRef = useRef();
    const [queue, setQueue] = useState([])
    const [currentSrc, setCurrentSrc] = useState(null);

    useEffect(() => {
        if (newAudio) {
            setQueue(prev => [...prev, newAudio])
        }
    }, [newAudio]);

    useEffect(() => {
        if (!currentSrc && queue.length > 0) {
            setCurrentSrc(queue[0].audio);
        }
    }, [queue, currentSrc]);

    useEffect(() => {
        if (currentSrc && audioRef.current) {
            audioRef.current.load();
            audioRef.current.currentTime = 0;
            const playPromise = audioRef.current.play();
            if (playPromise !== undefined) {
                playPromise.catch(err => console.warn('Autoplay prevented: ', err));
            }
        }
    }, [currentSrc]);

    const handleEnded = () => {
        setQueue(prev => prev.slice(1));

        setTimeout(() => {
            setCurrentSrc(null);
        }, 2000);
    };

    return (
        <audio ref={audioRef} src={currentSrc} autoPlay onEnded={handleEnded} />
    );
}
