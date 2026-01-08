import { createContext, useContext } from "react";
import { useAudioPlayer } from "../../hooks/useAudioPlayer";

const AudioContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useAudioContext = () => useContext(AudioContext);

export const AudioProvider = ({ children }) => {
    const audioPlayer = useAudioPlayer();

    return(
        <AudioContext.Provider value={audioPlayer}>
            {children}
        </AudioContext.Provider>
    );
}