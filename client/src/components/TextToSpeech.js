import React, { useEffect, useRef } from "react";
import Axios from 'axios'

export default function TextToSpeech({ textToRead }) {
    const [text, setText] = useState('')
    const [audioSrc, setAudioSrc] = useState(null)

    useEffect(() => {
        if (textToRead && textToRead.trim() !== '') {
            synthesizeSpeech(textToRead);
        }
    }, [textToRead]);

    const synthesizeSpeech = async (inputText) {
        try {
            const response = await Axios.post('http//localhost:500/synthesize', {
                text: inputText || text,
            });
            const audioSrc = `data:audio/mp3;base64,${response.data.audioContent}`;
            setAudioSrc(audioSrc);
        } catch (error) {
            console.error('Error synthesizing speech: ', error);
        }
    };

    return audioSrc ? <audio src={audioSrc} autopPlay /> : null;
}
