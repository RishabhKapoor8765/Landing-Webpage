import { useState } from 'react';
import './App.css';
// import About from './componets/About';
import Navbar from './componets/Navbar';
import Textform from './componets/Textform';

function App() {
  const [mode,setmode] = useState('light');
  const toggleMode = () =>{
    if(mode === 'light'){
      setmode('dark');
      document.body.style.backgroundColor = 'grey';
    }
    else
      setmode('light');
      document.body.style.backgroundColor = 'white';

  }
  return (
    <div>
      <Navbar title="FitRho" mode = {mode} toggleMode = {toggleMode}/>
      <div className="container my-3">
        <Textform mode = {mode} heading = "Convert upper to lower or vice-versa"/>
        {/* <About/> */}
      </div>
    </div>
  );
}

export default App;
