import { useEffect, useState } from "react";
import API from "../../api/axiosConfig";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import "./ManagePrescriptions.css";

function ManagePrescriptions() {

    const [patients, setPatients] = useState([]);
    const [selectedPatient, setSelectedPatient] = useState("");
    const [prescriptions, setPrescriptions] = useState([]);

    useEffect(() => {

        const loadPatients = async () => {

            try {

                const response = await API.get("/patients");

                setPatients(response.data);

            } catch (error) {

                console.log(error);
                alert("Unable to load patients");
            }
        };

        loadPatients();

    }, []);

    const loadPrescriptions = async (patientId) => {

        if (!patientId) {
            setPrescriptions([]);
            return;
        }

        try {

            const response = await API.get(
                `/prescriptions/patient/${patientId}`
            );

            setPrescriptions(response.data);

        } catch (error) {

            console.log(error);
            alert("Unable to load prescriptions");
        }
    };

    const handlePatientChange = (e) => {

        const id = e.target.value;

        setSelectedPatient(id);

        loadPrescriptions(id);
    };

    return (
        <>
            <Navbar />

            <div className="layout">

                <Sidebar />

                <main className="content">

                    <h1>Manage Prescriptions</h1>

                    <select
                        value={selectedPatient}
                        onChange={handlePatientChange}
                    >

                        <option value="">
                            Select Patient
                        </option>

                        {patients.map((patient) => (

                            <option
                                key={patient.patientId}
                                value={patient.patientId}
                            >
                                {patient.firstName}{" "}
                                {patient.lastName}
                            </option>

                        ))}

                    </select>

                    {selectedPatient && (
                        <>
                            <h2>Prescriptions</h2>

                            <table>

                                <thead>

                                    <tr>
                                        <th>ID</th>
                                        <th>Medicine</th>
                                        <th>Dosage</th>
                                        <th>Duration</th>
                                        <th>Notes</th>
                                        <th>Date</th>
                                    </tr>

                                </thead>

                                <tbody>

                                    {prescriptions.map((p) => (

                                        <tr key={p.prescriptionId}>

                                            <td>
                                                {p.prescriptionId}
                                            </td>

                                            <td>
                                                {p.medicineName}
                                            </td>

                                            <td>
                                                {p.dosage}
                                            </td>

                                            <td>
                                                {p.duration}
                                            </td>

                                            <td>
                                                {p.notes}
                                            </td>

                                            <td>
                                                {p.prescriptionDate}
                                            </td>

                                        </tr>

                                    ))}

                                </tbody>

                            </table>

                            {prescriptions.length === 0 && (
                                <p>
                                    No prescriptions found.
                                </p>
                            )}
                        </>
                    )}

                </main>

            </div>
        </>
    );
}

export default ManagePrescriptions;
