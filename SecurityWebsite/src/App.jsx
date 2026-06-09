import "./App.css";
import Header from "./Components/Header";
import GuardBanner from "./Components/GuardBanner";
import Footer from "./Components/Footer";
import { AppProvider } from "./Context/AppContext";
import Home from "./Home/Home";

function App() {
  return (
    <AppProvider>
      <div className="bg-gray-50">
        <main className="overflow-hidden">
          <Header />
          <Home />
          <GuardBanner />
          <Footer />
        </main>
      </div>
    </AppProvider>
  );
}

export default App;