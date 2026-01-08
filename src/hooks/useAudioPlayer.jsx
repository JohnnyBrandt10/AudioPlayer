import { useRef, useState, useEffect } from 'react';

export function useAudioPlayer() {
  const [isPlay, setIsplay] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTrack, setCurrentTrack] = useState(null);
  const audioref = useRef(new Audio());

  useEffect(() => {
    const audio = audioref.current;
    const updateCurrentTime = () => setCurrentTime(audio.currentTime);
    const updateDuration = () => setDuration(audio.duration);
    audio.addEventListener('timeupdate', updateCurrentTime);
    audio.addEventListener('durationchange', updateDuration);
    return () => {
      audio.removeEventListener('timeupdate', updateCurrentTime);
      audio.removeEventListener('durationchange', updateDuration); 
    };
  }, []);

  useEffect(() => {
    if(currentTrack){
      audioref.current.src = currentTrack;
      play();
    }
  }, [currentTrack])

  const play = () => {
    audioref.current.play();
    setIsplay(true);
  };

  const pause = () => {
    audioref.current.pause();
    setIsplay(false);
    
  };

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  }

  return {
    isPlay,
    currentTime,
    currentFormatedTime: formatTime(currentTime),
    duration,
    formatedDuration: formatTime(duration),
    play,
    pause,
    currentTrack,
    setCurrentTrack,
  };
}
