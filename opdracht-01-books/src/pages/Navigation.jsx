import { Outlet } from 'react-router'
import Header from '../components/Header'

const Navigation = () => {
  return (
    <>
      <Header />
      <Outlet />
    </>
  )
}

export default Navigation