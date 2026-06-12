import Footer from "./Components/Footer";
import Header from "./Components/Header";
import GuardBanner from "./Components/GuardBanner";
import { Outlet } from "react-router-dom";

function Layout() {
  return (
    <div className="bg-gray-50">
      <main className="overflow-hidden">
        <Header />
        <Outlet />
        <GuardBanner />
        <Footer />
      </main>
    </div>
  );
}

export default Layout;
