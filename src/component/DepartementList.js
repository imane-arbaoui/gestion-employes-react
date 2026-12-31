import { useSelector } from "react-redux"
import DepartementItem from "./DepartementItem"

function DepartementList() {
    const departements = useSelector(state => state.departements)
  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">Liste des départements</h1>
      <div className="row">
        {
          departements.map(d =>
              <DepartementItem
                  key={d.id} departement={d}
              />
          )
        }
      </div>
    </div>
  )
}

export default DepartementList