import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router';
import { Home } from './Components/Home';
import { About } from './Components/About';
import { Navbar } from './Components/Navbar';
import { Services } from './Components/Services';
import { Contact } from './Components/Contact';
import { Footer } from './Components/Footer';
import { Gallery } from './Components/Gallery';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
      <Routes>
        <Route  path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/nav' element={<Navbar/>}/>
        <Route path='/services' element={<Services/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/gallery' element={<Gallery/>}/>
        <Route path='/footer' element={<Footer/>}/>
      </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
