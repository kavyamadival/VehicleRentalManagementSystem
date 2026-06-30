import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

// Import CSS files

import "./styles/modules.css"; // Modules page styles
import "./styles/login-registration.css"; // Login and Registration page styles
import "./styles/dashboard.css"; // Dashboard page styles
import "./styles/user-module.css"; // User module styles


import HomePage from './pages/HomePage';
import Login1 from "./pages/Login1";

import ModulesPage from './pages/ModulesPage';
import LoginPage from './pages/LoginPage';
import UserLoginPage from './pages/UserLoginPage';
import RegistrationPage from './pages/RegistrationPage';
import UserDetailsPage from './pages/UserDetailsPage';
import VehicleSelectionPage from './pages/VehicleSelectionPage';
import FourWheelerSelection from './pages/FourWheelerSelection';
import TempoTravellerSelection from './pages/TempoTravellerSelection';
import PaymentPage from './pages/PaymentPage';
import PaymentSuccessPage from './pages/PaymentSuccessPage';
import FinalPage from './pages/FinalPage';
import LogoutPage from './pages/LogoutPage';
import DriverLoginPage from './pages/DriverLoginPage';
import DriverDetailsPage from './pages/DriverDetailsPage';
import DriverDashboard from './pages/DriverDashboard';
import ApplyLeavePage from './pages/ApplyLeavePage';
import DriverRegistrationPage from './pages/DriverRegistrationPage';
import MechanicRegistrationPage from './pages/MechanicRegistrationPage';
import MechanicLoginPage from './pages/MechanicLoginPage';
import MechanicDetailsPage from './pages/MechanicDetailsPage';
import MechanicDashboard from './pages/MechanicDashboard';
import VehicleTestReportPage from './pages/VehicleTestReportPage';
import ApplyLeavePage1 from './pages/ApplyLeavePage1';
import LogoutPage2 from './pages/LogoutPage2';
import OwnerLoginPage from './pages/OwnerLoginPage';
import OwnerDashboard from './pages/OwnerDashboard';
import CheckUserDetailsPage from './pages/CheckUserDetailsPage';
import CheckDriverDetailsPage from './pages/CheckDriverDetailsPage';
import CheckMechanicDetailsPage from './pages/CheckMechanicDetailsPage';


import ProvideSalaryPage from './pages/ProvideSalaryPage';
import SalaryForDriverPage from './pages/SalaryForDriverPage';
import SalaryForMechanicPage from './pages/SalaryForMechanicPage';
import AdminDashboard from './pages/AdminDashboard';
import AddDriver from './pages/AddDriver';
import AddMechanic from './pages/AddMechanic';
import SalaryToOwnerPage from './pages/SalaryToOwnerPage';
import LogoutPage1 from "./pages/LogoutPage1"; // Ensure the file exists
import StaffLogin from "./pages/Stafflogin";
import AboutUs from "./pages/Aboutus";
import Contact from "./pages/Contact";
import Job from "./pages/Job";
import Applydriver from "./pages/Applydriver";
import Driverlist from "./pages/Driverlist";
import Machanicapp from "./pages/Machanicapp";
import Mechaniclist from "./pages/Mechaniclist";
import Mechaniclogin from "./pages/Mechaniclogin";
import Driverlogin from "./pages/Driverlogin";
import Triplist from "./pages/Triplist";
import Vechicleselect from "./pages/Vechicleselect";
import Mytrips from "./pages/Mytrips";
import Payment from "./pages/Payment";
import Profil from "./pages/Profil";



const App = () => {
  return (
    <Router>
     
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/modules" element={<ModulesPage />} />
        <Route path="/pro" element={<Profil />} />
        <Route path="/pa" element={<Payment />} />
        <Route path="/mo" element={<Mytrips/>} />
        <Route path="/drive" element={<Driverlogin/>} />
        <Route path="/vs" element={<Vechicleselect/>} />
        <Route path="/tr" element={<Triplist/>} />
        <Route path="/mechanic" element={<Mechaniclogin />} />
        <Route path="/Ml" element={<Mechaniclist />} />
        <Route path="/ma" element={<Machanicapp/>} />
        <Route path="/Dl" element={<Driverlist/>} />
        <Route path="/driver" element={<Applydriver/>} />
        <Route path="/login1" element={<Login1 />} />
        <Route path="/staff" element={<StaffLogin />} />
        <Route path="/c" element={<Contact/>} />
        <Route path="/job" element={<Job/>} />
        <Route path="/admin" element={<LoginPage title="Admin" />} />
        <Route path="/owner" element={<LoginPage title="Owner" />} />
        <Route path="/user" element={<RegistrationPage title="User" />} />
        <Route path="/user/login" element={<UserLoginPage />} />
        <Route path="/UserDetailsPage" element={<UserDetailsPage />} />
        <Route path="/receptionist" element={<LoginPage title="Receptionist" />} />
        <Route path="/driver" element={<RegistrationPage title="Driver" />} />
        <Route path="/mechanic" element={<RegistrationPage title="Mechanic" />} />
        <Route path="/user/details" element={<UserDetailsPage />} />
        <Route path="/select-vehicle" element={<VehicleSelectionPage />} />
        <Route path="/vehicles/4-wheeler" element={<FourWheelerSelection />} />
        <Route path="/vehicles/tempo-traveller" element={<TempoTravellerSelection />} />
        <Route path="/payment" element={<PaymentPage />} />
        <Route path="/payment-success" element={<PaymentSuccessPage />} />
        <Route path="/final-page" element={<FinalPage />} />
        <Route path="/logout" element={<LogoutPage />} />
        <Route path="/driver/login" element={<DriverLoginPage />} />
        <Route path="/driver/details" element={<DriverDetailsPage />} />
        <Route path="/driver/dashboard" element={<DriverDashboard />} />
        <Route path="/driver/leave" element={<ApplyLeavePage />} />
        <Route path="/driver" element={<DriverRegistrationPage />} />
        <Route path="/logout" element={<LogoutPage1 />} />
        <Route path="/mechanic/register" element={<MechanicRegistrationPage />} />
        <Route path="/mechanic/login" element={<MechanicLoginPage />} />
        <Route path="/mechanic/details" element={<MechanicDetailsPage />} />
        <Route path="/mechanic/dashboard" element={<MechanicDashboard />} />
        <Route path="/mechanic/vehicle-test-report" element={<VehicleTestReportPage />} />
        <Route path="/mechanic/apply-leave" element={<ApplyLeavePage1 />} />
        <Route path="/mechanic/logout" element={<LogoutPage2 />} />
        <Route path="/owner/login" element={<OwnerLoginPage />} />
        <Route path="/owner/dashboard" element={<OwnerDashboard />} />
        <Route path="/user/login" element={<UserLoginPage />} />
        <Route path="/user/register" element={<RegistrationPage title="User" />} />
        <Route path="/driver/register" element={<DriverRegistrationPage />} />
        <Route path="/owner/check-user-details" element={<CheckUserDetailsPage />} />
        <Route path="/owner/check-driver-details" element={<CheckDriverDetailsPage />} />
        <Route path="/owner/check-mechanic-details" element={<CheckMechanicDetailsPage />} />
        <Route path="/about" element={<AboutUs/>} />

        <Route path="/owner/provide-salary" element={<ProvideSalaryPage />} />
        <Route path="/owner/salary-driver" element={<SalaryForDriverPage />} />
        <Route path="/owner/salary-mechanic" element={<SalaryForMechanicPage />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/admin/add-driver" element={<AddDriver />} />
        <Route path="/admin/add-mechanic" element={<AddMechanic />} />
        <Route path="/admin/owner-salary" element={<SalaryToOwnerPage />} />
      </Routes>
    </Router>
  );
};

export default App;