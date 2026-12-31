import {  ajouter,modifier,supprimer } from "types";
  

export function ajouterDepartement(departement) {
    return{
        type:ajouter,
        payload:departement
    }
}
export function modifierDepartement(departement) {
    return{
        type:modifier,
        payload:departement
    }
}
export function supprimerDepartement(id) {
    return{
        type:supprimer,
        payload:id
    }
}