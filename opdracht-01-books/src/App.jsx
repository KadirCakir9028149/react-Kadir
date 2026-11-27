import './App.css'
import Header from './components/header'
import Booklist from './components/BookList'


function App() {
  return (
    <>
      <Header/>
      <main className="site-main">
        <h1>Een goed boek brengt je verder</h1>
        <Booklist />
      </main>
    </>
  )
}

export default App