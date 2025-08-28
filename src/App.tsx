
import "./App.css";
import  { Routes, Route} from 'react-router-dom';
import { Signup } from "./Pages/Signup";
import { Signin } from "./Pages/Signin";
import { Dashboard } from "./Pages/Dashboard";
import { TweetsBoard } from "./components/TweetsBoard";
import { YoutubeBoard } from "./components/YoutubeBoard";

function App() {
    return (
      <Routes>
        {/* <Route path="/" element = {<Signin/>} /> */}
        <Route path="/signup" element = {<Signup/>} />
        <Route path="/signin" element = {<Signin/>} />
        <Route path="/" element = {<Dashboard/>} />
        <Route path="/tweets" element = {<TweetsBoard/>} />
        <Route path="/youtube" element = {<YoutubeBoard/>} />
      </Routes>
    )
}

export default App;
