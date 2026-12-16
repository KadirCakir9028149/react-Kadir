function CreateMessage({
  author,
  message,
  setAuthor,
  setMessage,
  onSubmit,
}) {
  return (
    <form onSubmit={onSubmit}>
      <label htmlFor="author">Jouw naam</label>
      <input
        id="author"
        name="author"
        type="text"
        placeholder="Bijvoorbeeld Alex"
        value={author}
        onChange={(event) => setAuthor(event.target.value)}
        required
      />

      <label htmlFor="message">Wat wil je delen?</label>
      <textarea
        id="message"
        name="message"
        placeholder="Schrijf hier je bericht..."
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        rows="4"
        required
      />

      <button type="submit">Bericht plaatsen</button>
    </form>
  )
}

export default CreateMessage