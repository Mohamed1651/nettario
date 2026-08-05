import { Route, Routes } from 'react-router-dom'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import CookieConsentBanner from './components/layout/CookieConsentBanner'
import Home from './pages/Home'
import SalaryCalculatorPage from './pages/SalaryCalculatorPage'
import VatCalculatorPage from './pages/VatCalculatorPage'
import ExpatRulingPage from './pages/ExpatRulingPage'
import BeckhamLawPage from './pages/BeckhamLawPage'
import Box3Page from './pages/Box3Page'
import GiftTaxPage from './pages/GiftTaxPage'
import InheritanceTaxPage from './pages/InheritanceTaxPage'
import NotFound from './pages/NotFound'
import HealthCareAllowancePage from './pages/HealthCareAllowancePage'
import HuurtoeslagPage from './pages/HuurtoeslagPage'
import PrivacyPolicyPage from './pages/PrivacyPolicyPage'
import TermsPage from './pages/TermsPage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/salary-calculator" element={<SalaryCalculatorPage />} />
        <Route path="/vat-calculator" element={<VatCalculatorPage />} />
        <Route path="/30-percent-ruling" element={<ExpatRulingPage />} />
        <Route path="/beckham-law-spain" element={<BeckhamLawPage />} />
        <Route path="/box3-investment-tax" element={<Box3Page />} />
        <Route path="/gift-tax-calculator" element={<GiftTaxPage />} />
        <Route path="/inheritance-tax-calculator" element={<InheritanceTaxPage />} />
        <Route path="/healthcare-allowance-calculator" element={<HealthCareAllowancePage />} />
        <Route path="/rent-allowance-calculator" element={<HuurtoeslagPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
      <CookieConsentBanner />
    </>
  )
}

export default App
