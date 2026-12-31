import { useParams, useNavigate } from "react-router-dom"
import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { ajouterAbsence, supprimerAbsence } from "../redux/types"

function GestionAbsences() {
    const navigate = useNavigate()
    const { id } = useParams()
    const departements = useSelector(state => state.departements)
    const employe = departements.flatMap(d => d.employes).find(e => e.id === Number(id))
    const dispatch = useDispatch()
    const [erreur, setErreur] = useState("")
    const [form, setForm] = useState({
        type: "",
        dateDebut: "",
        dateFin: "",
        justifiee: false
    })

    function handleChange(e) {
        const { name, value, type, checked } = e.target
        setForm({ ...form, [name]: type === "checkbox" ? checked : value })
    }
    function handleAjouter(e) {
        e.preventDefault()
        if (!form.type || !form.dateDebut || !form.dateFin) {
            setErreur("Tous les champs sont obligatoires")
            return
        }
        if (form.dateDebut >= form.dateFin) {
            setErreur("La date de début doit être inférieure à la date de fin")
            return
        }
        setErreur("")
        dispatch({
            type: ajouterAbsence,
            payload: { employeId: employe.id, absence: form }
        })
        setForm({ type: "", dateDebut: "", dateFin: "", justifiee: false })
    }
    return (
        <div className="container mt-4">
            <button className="btn btn-secondary mb-3" onClick={() => navigate("/")}>
                ← Retour aux départements
            </button>
            <h1 className="mb-4">Absences de {employe.nom} {employe.prenom}</h1>
            <table className="table table-striped table-bordered">
                <thead className="table-dark">
                    <tr>
                        <th>Type</th>
                        <th>Date début</th>
                        <th>Date fin</th>
                        <th>Justifiée</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {employe.absences.map((a, i) => (
                        <tr key={i}>
                            <td>{a.type}</td>
                            <td>{a.dateDebut}</td>
                            <td>{a.dateFin}</td>
                            <td>{a.justifiee ? "Oui" : "Non"}</td>
                            <td>
                                <button className="btn btn-danger btn-sm"
                                    onClick={() => dispatch({
                                        type: supprimerAbsence,
                                        payload: { employeId: employe.id, index: i }
                                    })}>
                                    Supprimer
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <form onSubmit={handleAjouter} className="mt-4">
                <h2 className="mb-3">Ajouter une absence</h2>
                {erreur && <div className="alert alert-danger">{erreur}</div>}
                <div className="mb-3">
                    <label className="form-label">Type</label>
                    <input type="text" className="form-control" value={form.type} name="type" onChange={handleChange} />
                </div>
                <div className="mb-3">
                    <label className="form-label">Date début</label>
                    <input type="date" className="form-control" value={form.dateDebut} name="dateDebut" onChange={handleChange} />
                </div>
                <div className="mb-3">
                    <label className="form-label">Date fin</label>
                    <input type="date" className="form-control" value={form.dateFin} name="dateFin" onChange={handleChange} />
                </div>
                <div className="form-check mb-3">
                    <input type="checkbox" className="form-check-input"
                        name="justifiee"
                        checked={form.justifiee}
                        onChange={handleChange} />
                    <label className="form-check-label">Justifiée</label>
                </div>
                <button className="btn btn-primary me-2">Ajouter</button>
                <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => {
                        setForm({
                            type: "",
                            dateDebut: "",
                            dateFin: "",
                            justifiee: false
                        });
                        setErreur("")
                    }}
                >
                    Annuler
                </button>
            </form>
        </div>
    )
}

export default GestionAbsences