import './App.css'
import Header from './components/header'
import Booklist from './components/BookList'
import Layout from './components/Layout'

function App() {
  return (
    <Layout>
      <Header/>
      <main className="site-main">
        <h1>Een goed boek brengt je verder</h1>
        <Booklist />
      </main>
    </Layout>
  )
}

export default App