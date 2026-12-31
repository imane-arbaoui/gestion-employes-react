import { ajouter, modifier, supprimer, modifierEmploye, ajouterAbsence,supprimerAbsence } from "./types"
import { initialState } from "./etatInitial"

function reducer(state = initialState, action) {
    switch (action.type) {
        case ajouter:
            return {
                ...state,
                departements: [...state.departements, action.payload]
            }

        case modifier:
            return {
                ...state,
                departements: state.departements.map(d => d.id === action.payload.id ? action.payload : d)
            }

        case supprimer:
            return {
                ...state,
                departements: state.departements.filter(d => d.id !== action.payload)
            }

        case modifierEmploye:
            return {
                ...state,
                departements: state.departements.map(d => ({
                    ...d,
                    employes: d.employes.map(e =>
                        e.id === action.payload.id ? action.payload : e
                    )
                }))
            }

        case ajouterAbsence:
            return {
                ...state,
                departements: state.departements.map(d => ({
                    ...d,
                    employes: d.employes.map(e =>
                        e.id === action.payload.employeId
                            ? { ...e, absences: [...e.absences, action.payload.absence] }
                            : e
                    )
                }))
            }
            case supprimerAbsence:
    return {
        ...state,
        departements: state.departements.map(d => ({
            ...d,
            employes: d.employes.map(e =>
                e.id === action.payload.employeId
                    ? { ...e, absences: e.absences.filter((a, i) => i !== action.payload.index) }
                    : e
            )
        }))
    }

        default:
            return state
    }
}
export default reducer