import {
    BrowserRouter,
    Navigate,
    Route,
    Routes
} from "react-router-dom";

import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";

import AdminDashboard from "../pages/admin/AdminDashboard";
import ManageDoctors from "../pages/admin/ManageDoctors";
import ManagePatients from "../pages/admin/ManagePatients";
import ManagePrescriptions from "../pages/admin/ManagePrescriptions";

import DoctorDashboard from "../pages/doctor/DoctorDashboard";
import MyPatients from "../pages/doctor/MyPatients";
import AddPrescription from "../pages/doctor/AddPrescription";

import ReceptionDashboard from "../pages/receptionist/ReceptionDashboard";
import AddPatient from "../pages/receptionist/AddPatient";
import Doctors from "../pages/receptionist/Doctors";

function AppRoutes() {

    return (

        <BrowserRouter>

            <Routes>

                <Route
                    path="/"
                    element={<Navigate to="/login" />}
                />

                <Route
                    path="/login"
                    element={<Login />}
                />

                <Route
                    path="/register"
                    element={<Register />}
                />

                {/* ADMIN */}

                <Route
                    path="/admin"
                    element={<AdminDashboard />}
                />

                <Route
                    path="/admin/doctors"
                    element={<ManageDoctors />}
                />

                <Route
                    path="/admin/patients"
                    element={<ManagePatients />}
                />

                <Route
                    path="/admin/prescriptions"
                    element={<ManagePrescriptions />}
                />

                {/* DOCTOR */}

                <Route
                    path="/doctor"
                    element={<DoctorDashboard />}
                />

                <Route
                    path="/doctor/patients"
                    element={<MyPatients />}
                />

                <Route
                    path="/doctor/prescriptions"
                    element={<AddPrescription />}
                />

                {/* RECEPTIONIST */}

                <Route
                    path="/reception"
                    element={<ReceptionDashboard />}
                />

                <Route
                    path="/reception/add-patient"
                    element={<AddPatient />}
                />

                <Route
                    path="/reception/doctors"
                    element={<Doctors />}
                />

            </Routes>

        </BrowserRouter>
    );
}

export default AppRoutes;