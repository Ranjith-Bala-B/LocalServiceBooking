import './App.css'
import { BrowserRouter, Route, Routes } from "react-router-dom";

import CustomerDashboard from "./pages/customerDashboard";
import CustomerLogin from "./pages/customerLogin";
import CustomerRegister from "./pages/customerRegister";
import CustomerProfile from "./pages/customerProfile";
import CustomerReviews from "./pages/customerReviews";
import FindProfessionals from "./pages/findProfessionals";
import MyBookings from "./pages/myBookings";
import MyRequests from "./pages/myRequests";
import Adminlayout from './pages/admin/adminlayout';
import AdminDashboard from './pages/admin/dashboard';
import UserDetails from './pages/admin/userDetails';
import Profile from './pages/customerProfile';


function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<CustomerLogin />} />
                <Route path="/customerRegister" element={<CustomerRegister />} />
                <Route path="/customerDashboard" element={<CustomerDashboard />} />
                <Route path="/customerProfile" element={<CustomerProfile />} />
                <Route path="/customerReviews" element={<CustomerReviews />} />
                <Route path="/findProfessionals" element={<FindProfessionals />} />
                <Route path="/myBookings" element={<MyBookings />} />
                <Route path="/myRequests" element={<MyRequests />} />
                <Route path="/customerProfile" element={<Profile />} />

                <Route path="/admin" element={<Adminlayout />} >
                    <Route path="dashboard" element={<AdminDashboard />} />
                    <Route path="userDetails" element={<UserDetails />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;