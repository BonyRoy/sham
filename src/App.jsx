import { BrowserRouter } from "react-router-dom";
import CommonProvider from "./context/CommonProvider";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AppRoutes from "./routes/AppRoutes";
import "./App.css";

const App = () => {
  return (
    <CommonProvider>
      <BrowserRouter>
        <Navbar />
        <main className="main-content">
          <AppRoutes />
        </main>
        <Footer />
      </BrowserRouter>
    </CommonProvider>
  );
};

export default App;
