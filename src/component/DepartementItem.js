import React from 'react'
import { Link } from 'react-router-dom'

function DepartementItem({ departement }) {
  return (
    <div className='col-md-4 mb-4'>
      <div className='card h-100 shadow-sm'>
        <div className='card-body d-flex flex-row justify-content-between align-items-center'>
          <div>
            <h5 className='card-title'>{departement.nom}</h5>
            <p className='card-text text-muted mb-1'>
              Responsable : {departement.responsable.nom} {departement.responsable.prenom}
            </p>
            <p className='card-text mb-0'>
              Nombre d'employés : {departement.employes.length}
            </p>
          </div>
          <Link className='btn btn-outline-primary ms-3'
               to={`/departement/${departement.id}`}
          >Voir employés</Link>
        </div>
      </div>
    </div>
  )
}

export default DepartementItem