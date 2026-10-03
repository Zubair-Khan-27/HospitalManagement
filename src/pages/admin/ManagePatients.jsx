import { useEffect, useState } from "react";
import API from "../../api/axiosConfig";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import "./ManagePatients.css";

function ManagePatients() {

    const [patients, setPatients] = useState([]);

    const loadPatients = async () => {

        try {

            const response = await API.get("/patients");

            setPatients(response.data);

        } catch (error) {

            console.log(error);
            alert("Unable to load patients");
        }
    };

    useEffect(() => {
        loadPatients();
    }, []);

    const deletePatient = async (id) => {

        if (!window.confirm("Delete this patient?")) {
            return;
        }

        try {

            await API.delete(`/patients/${id}`);

            loadPatients();

        } catch (error) {

            console.log(error);
            alert("Unable to delete patient");
        }
    };

    return (
        <>
            <Navbar />

            <div className="layout">

                <Sidebar />

                <main className="content">

                    <h1>All Patients</h1>

                    <table>

                        <thead>

                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Age</th>
                                <th>Gender</th>
                                <th>Disease</th>
                                <th>City</th>
                                <th>Doctor</th>
                                <th>Action</th>
                            </tr>

                        </thead>

                        <tbody>

                            {patients.map((patient) => (

                                <tr key={patient.patientId}>

                                    <td>{patient.patientId}</td>

                                    <td>
                                        {patient.firstName}{" "}
                                        {patient.lastName}
                                    </td>

                                    <td>{patient.age}</td>

                                    <td>{patient.gender}</td>

                                    <td>{patient.disease}</td>

                                    <td>{patient.city}</td>

                                    <td>
                                        {patient.doctor
                                            ? patient.doctor.name
                                            : "Not Assigned"}
                                    </td>

                                    <td>

                                        <button
                                            onClick={() =>
                                                deletePatient(
                                                    patient.patientId
                                                )
                                            }
                                        >
                                            Delete
                                        </button>

                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </main>

            </div>
        </>
    );
}

export default ManagePatients;