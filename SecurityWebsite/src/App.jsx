import "./App.css";
import { AppProvider } from "./Context/AppContext";
import Home from "./Home/Home";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./Layout";
import Coverage from "./Coverage/Coverage";
import Membership from "./MembershipPage/Membership";
import Contact from "./Contact-Us/Contact";
import Header from "./Components/Header";
import GuardBanner from "./Components/GuardBanner";
import Footer from "./Components/Footer";
import AboutPage from "./AboutPage/AboutPage";

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="home" element={<Home />} />
            <Route
              path="accreditation-and-membership"
              element={<Membership />}
            />
            <Route path="about-us" element={<AboutPage />} />
            <Route path="coverage" element={<Coverage />} />
            <Route path="contact-us" element={<Contact />} />
          </Route>

          <Route
            path="*"
            element={
              <>
                <Header />
                <Home />
                <GuardBanner />
                <Footer />
              </>
            }
          />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
