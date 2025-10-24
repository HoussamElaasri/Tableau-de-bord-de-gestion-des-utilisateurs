import { BrowserRouter, Routes,Route } from "react-router-dom";
import Nav from "./Nav";
import Ajouter from "./Ajouter";
import Modifier from "./Modifier";
import Home from "./Home";

export default function App() {
    
  return (
    <BrowserRouter>
    <Nav />
    <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/ajouter" element={<Ajouter />} />
        <Route path="/modifier/:id" element={<Modifier />} />
        <Route path="*" element={ <h1>Error</h1> } />
    </Routes>
    </BrowserRouter>
  )
}
