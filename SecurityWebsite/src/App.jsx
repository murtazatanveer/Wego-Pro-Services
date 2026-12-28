import "./App.css";
import { AppProvider } from "./Context/AppContext";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./Layout";
import ScrollToTop from "./ScrollToTop";
import NotFound from "./Components/NotFound";

// Import all page components
import Home from "./Home/Home";
import Coverage from "./Coverage/Coverage";
import Membership from "./MembershipPage/Membership";
import Contact from "./Contact-Us/Contact";
import AboutPage from "./AboutPage/AboutPage";
import SocialValues from "./SocialValues/SocialValues";
import AllServices from "./Services/AllServicesPage/AllServices";

// Import all service components
import Construction from "./Services/ConstructionPage/Construction";
import Cleaning from "./Services/CleaningPage/Cleaning";
import EventSecurity from "./Services/EventSecurityPage/EventSecurity";
import Reception from "./Services/ReceptionPage/Reception";
import GateHouse from "./Services/GateHousePage/GateHouse";
import CctvSolarTower from "./Services/CctvSolarTowerPage/CctvSolarTower";
import HealthCare from "./Services/HealthCarePage/HealthCare";
import MeterReadings from "./Services/MeterReadingsPage/MeterReadings";
import TheatresAndHall from "./Services/TheatresAndHallsPage/TheatresAndHalls";
import FireMarshals from "./Services/FireMarshalsPage/FireMarshals";
import SchoolAndCollege from "./Services/SchoolCollegePage/SchoolAndCollege";
import EvictionsAndBailiffs from "./Services/EvictionsAndBailiffs/EvictionsAndBailiffs";

// Define route configuration
const mainRoutes = [
  { path: "/", element: <Home /> },
  { path: "home", element: <Home /> },
  { path: "accreditation-and-membership", element: <Membership /> },
  { path: "about-us", element: <AboutPage /> },
  { path: "coverage", element: <Coverage /> },
  { path: "contact-us", element: <Contact /> },
  { path: "social-values", element: <SocialValues /> },
  { path: "services", element: <AllServices /> },
];

// Define service routes dynamically
const serviceRoutes = [
  { path: "services/construction-security", element: <Construction /> },
  { path: "services/cleaning-services", element: <Cleaning /> },
  { path: "services/event-security", element: <EventSecurity /> },
  { path: "services/reception-and-concierge", element: <Reception /> },
  { path: "services/gate-house-security", element: <GateHouse /> },
  { path: "services/healthcare-security", element: <HealthCare /> },
  { path: "services/cctv-solar-tower", element: <CctvSolarTower /> },
  { path: "services/meter-reading", element: <MeterReadings /> },
  { path: "services/theatres-halls-security", element: <TheatresAndHall /> },
  { path: "services/waking-watch-fire-marshals", element: <FireMarshals /> },
  { path: "services/school-college-security", element: <SchoolAndCollege /> },
  { path: "services/eviction-and-bailiffs", element: <EvictionsAndBailiffs /> },
];

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Layout />}>
            {/* Main Routes */}
            {mainRoutes.map((route) => (
              <Route
                key={route.path}
                path={route.path}
                element={route.element}
              />
            ))}

            {/* Service Routes */}
            {serviceRoutes.map((route) => (
              <Route
                key={route.path}
                path={route.path}
                element={route.element}
              />
            ))}
          </Route>

          {/* 404 Fallback Route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
