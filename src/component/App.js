import { BrowserRouter, Route, Routes } from "react-router-dom"
import DepartementList from "./DepartementList"
import DepartementDetail from "./DepartementDetail"
import ModifierEmploye from "./ModifierEmploye"
import GestionAbsences from "./GestionAbsences"


function App() {
  return (
   <BrowserRouter>
    <Routes>
        <Route path="/" element={<DepartementList/>}/>
        <Route path="/departement/:id" element={<DepartementDetail/>}/>
        <Route path="/employe/:id/modifier" element={<ModifierEmploye/>}/>
        <Route path="/employe/:id/absences" element={<GestionAbsences/>}/>
    </Routes>
   </BrowserRouter>
  )
}

export default App