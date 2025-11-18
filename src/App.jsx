import './styles/design.css'
import Hero from './components/Hero'
import FeaturedProducts from './components/FeaturedProducts'
import ProductGrid from './components/ProductGrid'
import Reviews from './components/Reviews'
import BestProduct from './components/BestProduct'
import Footer from './components/Footer'

function App() {
  return (
    <div className="plant-app">
      <Hero />
      <FeaturedProducts />
      
      <main className="container">
        <section className="section products-section">
          <h2 className="section-title">Our Top Selling Plants</h2>
          <ProductGrid />
        </section>

        <section className="section reviews-section">
          <h2 className="section-title">Customer Review</h2>
          <Reviews />
        </section>

        <BestProduct />
      </main>

      <Footer />
    </div>
  )
}

export default App
