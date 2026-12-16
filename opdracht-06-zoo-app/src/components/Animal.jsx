function Animal({ animal, onShowDetail }) {
  return (
    <button
      className="animal-card"
      type="button"
      onClick={() => onShowDetail(animal.id)}
      aria-label={`Bekijk details van ${animal.name}`}
    >
      <img className="animal-card__image" src={animal.imageUrl} alt={animal.name} />
      <span className="animal-card__content">
        <span className="animal-card__name">{animal.name}</span>
        <span className="animal-card__description">{animal.description}</span>
        <span className="animal-card__action">Bekijk dier <span aria-hidden="true">→</span></span>
      </span>
    </button>
  )
}

export default Animal