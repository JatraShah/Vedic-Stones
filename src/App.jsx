import GreyHead from './components/grey-head'
import Navbar from './components/navbar'
import OptionBar from './components/option-bar'
import Cover from './components/cover'
import Mid from './components/mid'
import ProductCategory from './components/product-categories'
import Best from './components/best'
import CustomerExperience from './components/customer.experience'
import Benefit from './components/benefit'
import Faqs from './components/faqs'
import Wholesale from './components/wholesale'
import Footer from './components/footer'
import Copyright from './components/copyright'

function App() {
  return (
    <>
      <GreyHead />
      <Navbar />
      <OptionBar />
      <Cover />
      <ProductCategory />
      <Mid/>
      <Best />
      <CustomerExperience />
      <Benefit />
      <Faqs />
      <Wholesale />
      <Footer />
      <Copyright />
    </>
  )
}

export default App