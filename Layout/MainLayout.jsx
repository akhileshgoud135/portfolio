
import { Outlet } from "react-router-dom";
import Nav from "../components/nav";
import About from "../components/About";

const MainLayout = () => {
  return (
    <>
      <Nav />
      <main className="container mt-4">
        <Outlet/>
        
      </main>
      <About/>
    </>
  );
};

export default MainLayout;
