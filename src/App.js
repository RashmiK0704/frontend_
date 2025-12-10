import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import LandingPage from "./pages/LandingPage";


import AdminHome from "./admin/AdminHome";
import AddProject from "./admin/AddProjects";
import AddClient from "./admin/AddClients";
import ContactList from "./admin/ContactList";
import SubscriptionList from "./admin/SubscriptionList";

function App() {
  return (
    <Router>
      <Navbar />

      <Routes>

        
        <Route path="/" element={<LandingPage />} />

        
        <Route path="/admin" element={<AdminHome />} />
        <Route path="/admin/add-project" element={<AddProject />} />
        <Route path="/admin/add-client" element={<AddClient />} />
        <Route path="/admin/contacts" element={<ContactList />} />
        <Route path="/admin/subscriptions" element={<SubscriptionList />} />

      </Routes>
    </Router>
  );
}

export default App;
