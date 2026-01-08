import AudioList from "./components/AudioList"
import { AudioProvider } from "./components/context/AudioContext"
import MusicPlayer from "./components/MusicPlayer"


function App() {

  return (
    <AudioProvider>
      <h1>MUSIC</h1>
      <MusicPlayer/>
      <AudioList/>
    </AudioProvider>
  )
}

export default App
