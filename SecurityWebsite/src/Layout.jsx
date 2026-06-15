import Footer from "./Components/Footer";
import Header from "./Components/Header";
import GuardBanner from "./Components/GuardBanner";
import { Outlet } from "react-router-dom";
import useScrollReveal from "./Hooks/useScrollReveal";
import usePageTitle from "./Hooks/usePageTitle";

function Layout() {
  usePageTitle();
  useScrollReveal();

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
