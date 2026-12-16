import { useNavigate, useParams } from 'react-router'
import { useState } from 'react'
import animals from '../animals.js'

function DetailPage() {
  const navigate = useNavigate()
  const { id } = useParams()
  const [animalList] = useState(animals)
  const animal = animalList.find((item) => item.id === Number(id))

  if (!animal) {
    return (
      <main className="page-shell">
        <p className="eyebrow">Dier niet gevonden</p>
        <h1>Deze pagina bestaat niet</h1>
        <button className="back-link" type="button" onClick={() => navigate('/')}>
           Terug naar alle dieren
        </button>
      </main>
    )
  }

  return (
    <main className="page-shell detail-page">
      <button className="back-link" type="button" onClick={() => navigate('/')}>
        ← Terug naar alle dieren
      </button>
      <article className="animal-detail">
        <img className="animal-detail__image" src={animal.imageUrl} alt={animal.name} />
        <div className="animal-detail__content">
          <p className="eyebrow">Ontmoet dit dier</p>
          <h1>{animal.name}</h1>
          <dl className="animal-facts">
            <div>
              <dt>Soort</dt>
              <dd>{animal.diet}</dd>
            </div>
            <div>
              <dt>Leefgebied</dt>
              <dd>{animal.habitat}</dd>
            </div>
          </dl>
          <h2>Over {animal.name.toLowerCase()}</h2>
          <p>{animal.description}</p>
        </div>
      </article>
    </main>
  )
}

export default DetailPage
