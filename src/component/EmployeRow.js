import { Link } from "react-router-dom"

function EmployeRow({ employe }) {
    function calculerAnciennete() {
        const debut = new Date(employe.dateEmbauche)
        const aujourdhui = new Date()
        let ans = aujourdhui.getFullYear() - debut.getFullYear()
        let mois = aujourdhui.getMonth() - debut.getMonth()
        if (aujourdhui.getDate() < debut.getDate()) mois--
        if (mois < 0) { ans--; mois += 12 }
        if (ans === 0) return `${mois} mois`
        if (mois === 0) return `${ans} ans`
        return `${ans} ans et ${mois} mois`
    }
    return (
        <tr>
            <td>{employe.nom}</td>
            <td>{employe.prenom}</td>
            <td>{employe.poste}</td>
            <td>{employe.contrat.salaire} DH</td>
            <td>{calculerAnciennete()}</td>
            <td>
                <span className={employe.contrat.type === "CDI" ? "badge bg-success" : "badge bg-warning text-dark"}>
                    {employe.contrat.type}
                </span>
            </td>
            <td>{employe.absences.length}</td>
            <td>
                <Link className="btn btn-primary btn-sm me-2" to={`/employe/${employe.id}/modifier`}>Modifier</Link>
                <Link className="btn btn-warning btn-sm" to={`/employe/${employe.id}/absences`}>Absences</Link>
            </td>
        </tr>
    )
}
export default EmployeRow