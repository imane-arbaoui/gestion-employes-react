import { useDispatch, useSelector } from "react-redux"
import { useNavigate, useParams } from "react-router-dom"
import { useState } from "react"
import { modifierEmploye } from "../redux/types"

function ModifierEmploye() {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const { id } = useParams()
    const departements = useSelector(state => state.departements)
    const employe = departements.flatMap(d => d.employes).find(e => e.id === Number(id))
    const [form, setForm] = useState({
        nom: employe.nom,
        prenom: employe.prenom,
        poste: employe.poste,
        salaire: employe.contrat.salaire,
        type: employe.contrat.type
    })
    function handleEnregister() {
        dispatch({
            type: modifierEmploye,
            payload: {
                ...employe,
                nom: form.nom,
                prenom: form.prenom,
                poste: form.poste,
                contrat: {
                    ...employe.contrat,
                    salaire: Number(form.salaire),
                    type: form.type
                }
            }
        })
        navigate(-1)
    }
    function handleChange(e) {
        const { name, value } = e.target
        setForm({
            ...form,
            [name]: value
        })
    }
    return (
        <div className="container mt-4">
            <h1 className="mb-4">Modifier {employe.prenom} {employe.nom}</h1>
            <div className="mb-3">
                <label className="form-label">Nom</label>
                <input type="text" className="form-control" name="nom" value={form.nom} onChange={handleChange} />
            </div>
            <div className="mb-3">
                <label className="form-label">Prénom</label>
                <input type="text" className="form-control" name="prenom" value={form.prenom} onChange={handleChange} />
            </div>
            <div className="mb-3">
                <label className="form-label">Poste</label>
                <input type="text" className="form-control" name="poste" value={form.poste} onChange={handleChange} />
            </div>
            <div className="mb-3">
                <label className="form-label">Salaire</label>
                <input type="number" className="form-control" name="salaire" value={form.salaire} onChange={handleChange} />
            </div>
            <div className="mb-3">
                <label className="form-label">Type de contrat</label>
                <select className="form-select" name="type" value={form.type} onChange={handleChange}>
                    <option>CDI</option>
                    <option>CDD</option>
                    <option>Stage</option>
                </select>
            </div>
            <button onClick={handleEnregister} className="btn btn-primary me-2">
                Enregistrer
            </button>
            <button onClick={() => navigate(-1)} className="btn btn-secondary">
                Annuler
            </button>
        </div>
    )
}

export default ModifierEmploye