import Header from '../Header/Header'
import Footer from '../Footer/Footer'

export default function Layout({ children }) {
  return (
    <>
      <Header />
      <main style={{ flex: 1, paddingBottom: '2rem' }}>{children}</main>
      <Footer />
    </>
  )
}
