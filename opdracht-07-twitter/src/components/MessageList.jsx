import Message from './Message.jsx'

function MessageList({ messages }) {
  if (messages.length === 0) {
    return <p>Er zijn nog geen berichten.</p>
  }

  return (
    <div>
      {messages.map((message) => (
        <Message key={message.id} author={message.author} text={message.text} />
      ))}
    </div>
  )
}

export default MessageList