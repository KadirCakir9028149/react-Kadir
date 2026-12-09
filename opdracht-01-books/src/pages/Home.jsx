import '../App.css'
import BookList from '../components/BookList'


const Home = () => {
  return (
    <main className="site-main">
      <h1>Een goed boek brengt je verder</h1>
      <BookList />
    </main>
  )
}

export default Home