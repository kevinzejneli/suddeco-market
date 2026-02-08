import Layout from "./Layout.jsx";

import Home from "./Home";

import Professionals from "./Professionals";

import ProjectForm from "./ProjectForm";

import Gallery from "./Gallery";

import Messages from "./Messages";

import LocalProfessionals from "./LocalProfessionals";

import Ideas from "./Ideas";

import ProfessionalProfile from "./ProfessionalProfile";

import PhotoDetail from "./PhotoDetail";

import Login from "./Login";

import Profile from "./Profile";

import ProfessionalDashboard from "./ProfessionalDashboard";

import Contact from "./Contact";

import Help from "./Help";

import Privacy from "./Privacy";

import Terms from "./Terms";

import ProjectDetail from "./ProjectDetail";

import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';

const PAGES = {

    Home: Home,

    Professionals: Professionals,

    ProjectForm: ProjectForm,

    Gallery: Gallery,

    Messages: Messages,

    LocalProfessionals: LocalProfessionals,

    Ideas: Ideas,

    ProfessionalProfile: ProfessionalProfile,

    PhotoDetail: PhotoDetail,

    Login: Login,

    Profile: Profile,

    ProfessionalDashboard: ProfessionalDashboard,

    Contact: Contact,

    Help: Help,

    Privacy: Privacy,

    Terms: Terms,

    ProjectDetail: ProjectDetail,

}

function _getCurrentPage(url) {
    if (url.endsWith('/')) {
        url = url.slice(0, -1);
    }
    let urlLastPart = url.split('/').pop();
    if (urlLastPart.includes('?')) {
        urlLastPart = urlLastPart.split('?')[0];
    }

    const pageName = Object.keys(PAGES).find(page => page.toLowerCase() === urlLastPart.toLowerCase());
    return pageName || Object.keys(PAGES)[0];
}

// Create a wrapper component that uses useLocation inside the Router context
function PagesContent() {
    const location = useLocation();
    const currentPage = _getCurrentPage(location.pathname);
    
    return (
        <Layout currentPageName={currentPage}>
            <Routes>            
                
                    <Route path="/" element={<Home />} />
                
                
                <Route path="/Home" element={<Home />} />
                
                <Route path="/Professionals" element={<Professionals />} />
                
                <Route path="/ProjectForm" element={<ProjectForm />} />
                
                <Route path="/Gallery" element={<Gallery />} />
                
                <Route path="/Messages" element={<Messages />} />
                
                <Route path="/LocalProfessionals" element={<LocalProfessionals />} />
                
                <Route path="/Ideas" element={<Ideas />} />

                <Route path="/ProfessionalProfile" element={<ProfessionalProfile />} />

                <Route path="/PhotoDetail" element={<PhotoDetail />} />

                <Route path="/Login" element={<Login />} />

                <Route path="/Profile" element={<Profile />} />

                <Route path="/ProfessionalDashboard" element={<ProfessionalDashboard />} />

                <Route path="/Contact" element={<Contact />} />

                <Route path="/Help" element={<Help />} />

                <Route path="/Privacy" element={<Privacy />} />

                <Route path="/Terms" element={<Terms />} />

                <Route path="/ProjectDetail" element={<ProjectDetail />} />

            </Routes>
        </Layout>
    );
}

export default function Pages() {
    return (
        <Router>
            <PagesContent />
        </Router>
    );
}