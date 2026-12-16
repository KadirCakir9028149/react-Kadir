import { useState } from 'react'
import { useNavigate } from 'react-router'
import animals from '../animals.js'
import Animal from '../components/Animal.jsx'

function HomePage() {
  const navigate = useNavigate()
  const [animalList] = useState(animals)

  const goToDetail = (animalId) => {
    navigate(`/animal/${animalId}`)
  }

  return (
    <main className="page-shell">
      <header className="page-heading">
        <p className="eyebrow">Ontdek de dieren</p>
        <h1>Welkom in de dierentuin</h1>
        <p>Klik op een dier om meer te ontdekken over zijn leefgebied en gewoontes.</p>
      </header>
      <section className="animal-grid" aria-label="Dieren in de dierentuin">
        {animalList.map((animal) => (
          <Animal
            key={animal.id}
            animal={animal}
            onShowDetail={goToDetail}
          />
        ))}
      </section>
    </main>
  )
}

export default HomePage
