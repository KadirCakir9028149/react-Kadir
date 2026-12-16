import { useState } from 'react'
import CreateMessage from './components/CreateMessage.jsx'
import MessageList from './components/MessageList.jsx'
import './App.css'

function App() {
  const [messages, setMessages] = useState([])
  const [author, setAuthor] = useState('')
  const [message, setMessage] = useState('')

  function addMessage(event) {
    event.preventDefault()

    if (author.trim() === '' || message.trim() === '') {
      return
    }

    const newMessage = {
      id: Date.now(),
      author: author,
      text: message,
    }

    setMessages([newMessage, ...messages])
    setAuthor('')
    setMessage('')
  }

  return (
    <main>
      <h1>Mini Twitter</h1>

      <CreateMessage
        author={author}
        message={message}
        setAuthor={setAuthor}
        setMessage={setMessage}
        onSubmit={addMessage}
      />

      <h2>Berichten</h2>
      <MessageList messages={messages} />
    </main>
  )
}

export default App
