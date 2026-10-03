import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import "./ReceptionDashboard.css";

function ReceptionDashboard() {

    return (
        <>
            <Navbar />

            <div className="layout">

                <Sidebar />

                <main className="content">

                    <h1>Receptionist Dashboard</h1>

                    <div className="cards">

                        <Link
                            to="/reception/add-patient"
                            className="card"
                        >
                            <h2>Add Patient</h2>
                            <p>Add and assign doctor</p>
                        </Link>

                        <Link
                            to="/reception/doctors"
                            className="card"
                        >
                            <h2>Doctors</h2>
                            <p>View available doctors</p>
                        </Link>

                    </div>

                </main>

            </div>
        </>
    );
}

export default ReceptionDashboard;