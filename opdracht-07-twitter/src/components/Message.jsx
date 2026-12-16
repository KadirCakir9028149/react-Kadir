function Message({ author, text }) {
  return (
    <article>
      <h3>{author}</h3>
      <p>{text}</p>
    </article>
  )
}

export default Message