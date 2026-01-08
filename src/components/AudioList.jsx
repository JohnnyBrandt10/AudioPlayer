import React from 'react';
import styles from '../components/AudioList.module.css';
import { useAudioContext } from './context/AudioContext';

const titre = [
  {
    id: 1,
    title: 'Poster new song',
    src: '/audio/song-1.mp3',
    imgSrc: '/image/covers/song-1.jpg'
  },
  {
    id: 2,
    title: 'Agosto Lilis',
    src: '/audio/song-2.mp3',
    imgSrc: '/image/covers/song-2.jpg'
  },
  {
    id: 3,
    title: 'Music Festival',
    src: '/audio/song-3.mp3',
    imgSrc: '/image/covers/song-3.jpg'
  },
  {
    id: 4,
    title: 'New Collection',
    src: '/audio/song-4.mp3',
    imgSrc: '/image/covers/song-4.jpg'
  },
  {
    id: 5,
    title: 'Anzac - Forever in our Thoughts',
    src: '/audio/song-5.mp3',
    imgSrc: '/image/covers/song-5.jpg'
  }
];
const AudioList = () => {
  const { play, isPlay, pause, currentTrack, setCurrentTrack } =
    useAudioContext();
  return (
    <div className={styles.container}>
      {titre.map((song) => (
        <div
          key={song.id}
          className={`${styles.song} ${
            currentTrack === song.src ? styles.songIsPlaying : ''
          }`}
        >
          <img src={song.imgSrc} alt={song.title} width="30px" height="30px" />
          {currentTrack === song.src ? (
            <button
              className={styles.buttonPrimary}
              onClick={isPlay ? pause : play}
            >
              {isPlay ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="#2870ff"
                  style={{ width: '1em', height: '1em' }}
                >
                  <path
                    fill-rule="evenodd"
                    d="M6.75 5.25a.75.75 0 0 1 .75-.75H9a.75.75 0 0 1 .75.75v13.5a.75.75 0 0 1-.75.75H7.5a.75.75 0 0 1-.75-.75V5.25Zm7.5 0A.75.75 0 0 1 15 4.5h1.5a.75.75 0 0 1 .75.75v13.5a.75.75 0 0 1-.75.75H15a.75.75 0 0 1-.75-.75V5.25Z"
                    clip-rule="evenodd"
                  />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="#2870ff"
                  style={{ width: '1em', height: '1em' }}
                >
                  <path
                    fill-rule="evenodd"
                    d="M4.5 5.653c0-1.427 1.529-2.33 2.779-1.643l11.54 6.347c1.295.712 1.295 2.573 0 3.286L7.28 19.99c-1.25.687-2.779-.217-2.779-1.643V5.653Z"
                    clip-rule="evenodd"
                  />
                </svg>
              )}
            </button>
          ) : (
            <button
              className={styles.buttonPrimary}
              onClick={() => setCurrentTrack(song.src)}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="#2870ff"
                style={{ width: '1em', height: '1em' }}
              >
                <path
                  fill-rule="evenodd"
                  d="M4.5 5.653c0-1.427 1.529-2.33 2.779-1.643l11.54 6.347c1.295.712 1.295 2.573 0 3.286L7.28 19.99c-1.25.687-2.779-.217-2.779-1.643V5.653Z"
                  clip-rule="evenodd"
                />
              </svg>
            </button>
          )}
          <div
            className={`${styles.trackTitle} ${
              currentTrack === song.src ? styles.titleIsPlaying : ''
            }`}
            onClick={() => setCurrentTrack(song.src)}
          >
            {song.title}
          </div>
          {currentTrack === song.src && (
            <img
              src={`/image/gifs/${isPlay ? "play-song.gif" : "mute-song.gif"}`}
              width="20px"
              height="20px"
              alt="Icon"
              className={styles.soundIcon}
            />
          )}
        </div>
      ))}
    </div>
  );
};

export default AudioList;
