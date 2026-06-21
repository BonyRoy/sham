import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import AboutUs from "../pages/AboutUs";
import MetalTesting from "../pages/MetalTesting";
import BuildingTesting from "../pages/BuildingTesting";
import Career from "../pages/Career";
import CustomerLogin from "../pages/CustomerLogin";
import CertificatesAndScopes from "../pages/CertificatesAndScopes";
import ContactUs from "../pages/ContactUs";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about-us" element={<AboutUs />} />
      <Route path="/metal-testing" element={<MetalTesting />} />
      <Route path="/building-testing" element={<BuildingTesting />} />
      <Route path="/career" element={<Career />} />
      <Route path="/customer-login" element={<CustomerLogin />} />
      <Route
        path="/certificates-and-scopes"
        element={<CertificatesAndScopes />}
      />
      <Route path="/contact-us" element={<ContactUs />} />
    </Routes>
  );
};

export default AppRoutes;
