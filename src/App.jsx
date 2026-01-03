import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

/* Context */
import { ThemeProvider } from "./Context/ThemeContext";

/* Home Components */
import ThemeToggleButton from "./components/btn/ThemeToggleButton";
import HeroHeader from "./components/HeroHeader";
import S2About from "./components/S2About";
import About from "./components/About";
import StrategicPartners from "./components/StrategicPartners";
import Upcoming from "./components/Upcoming";
import Usecases from "./components/Usecases";
import Tokenomics from "./components/Tokenomics";
import S8Roadmap from "./components/S8Roadmap";
import ContractSection from "./components/ContractSection";
import Footer from "./components/Footer";

/* Presale */
import Presale from "./components/Presale/Presale";
import BuyCard from "./components/Presale/BuyCard";
import WhyJoin from "./components/Presale/WhyJoin";
import PreAbout from "./components/Presale/PreAbout";

/* Auth Pages */
import Login from "./Login/Login";
import SignUp from "./Login/SignUP";
import ForgotPass from "./Login/ForgotPass";
import PassChange from "./Login/PassChange";

import "./i18n";
import Forgototp from "./Login/Forgototp";
import ResetPassword from "./Login/ResetPassword";
import CryptoPayment from "./Login/CryptoPayment";

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>

          {/* ===== HOME ===== */}
          <Route
            path="/"
            element={
              <>
                <ThemeToggleButton />
                <HeroHeader />
                <S2About />
                <About />
                <StrategicPartners />
                <Upcoming />
                <Usecases />
                <Tokenomics />
                <S8Roadmap />
                <ContractSection />
                <Footer />
              </>
            }
          />

          {/* ===== PRESALE ===== */}
          <Route
            path="/presale"
            element={
              <>
                <Presale />
                <BuyCard />
                <WhyJoin />
                <StrategicPartners />
                <PreAbout />
                <Footer />
              </>
            }
          />

          {/* ===== AUTH ROUTES ===== */}
          {/* <Route path="/login" element={<Login />} /> */}
          <Route path="/signup" element={<SignUp />} />
          <Route path="/forgot" element={<ForgotPass />} />

          {/* Optional (if needed) */}
          <Route path="/signin" element={<PassChange />} />

 <Route path="/forgototp" element={<Forgototp />} />
<Route path="/continue" element={<ResetPassword />} />
<Route path="/cryptopayment" element={<CryptoPayment />} />


        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
