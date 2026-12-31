import { useSelector } from "react-redux"
import { useParams, useNavigate } from "react-router-dom"
import EmployeRow from "./EmployeRow"

function DepartementDetail() {
    const { id } = useParams()
    const navigate = useNavigate()
    const departements = useSelector(state => state.departements)
    const departement = departements.find(d => d.id === Number(id))
    if (!departement) return <div className="container mt-4">Département introuvable</div>
    return (
        <div className="container mt-4">
            <button className="btn btn-secondary mb-3" onClick={() => navigate("/")}>
                ← Retour aux départements
            </button>
            <h1>{departement.nom}</h1>
            <p className="mb-1">Responsable : {departement.responsable.prenom} {departement.responsable.nom}</p>
            <p className="mb-4">Nombre d'employés : {departement.employes.length}</p>
            <table className="table table-striped table-bordered">
                <thead className="table-dark">
                    <tr>
                        <th>Nom</th><th>Prénom</th><th>Poste</th><th>Salaire</th>
                        <th>Ancienneté</th><th>Type de contrat</th><th>Absences</th><th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {departement.employes.map(e => (
                        <EmployeRow key={e.id} employe={e} />
                    ))}
                </tbody>
            </table>
        </div>
    )
}
export default DepartementDetail