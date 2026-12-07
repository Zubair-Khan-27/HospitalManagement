import { useEffect, useState } from "react";
import API from "../../api/axiosConfig";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import "./AddPrescription.css";

function AddPrescription() {

    const [patients, setPatients] = useState([]);

    const [form, setForm] = useState({
        patientId: "",
        medicineName: "",
        dosage: "",
        duration: "",
        notes: ""
    });

    const [prescriptions, setPrescriptions] = useState([]);

    const [editingId, setEditingId] = useState(null);

    useEffect(() => {

        const loadPatients = async () => {

            try {

                const response = await API.get(
                    "/patients/my-patients"
                );

                setPatients(response.data);

            } catch (error) {

                console.log(error);
                alert("Unable to load assigned patients");
            }
        };

        loadPatients();

    }, []);

    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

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

        const patientId = e.target.value;

        setForm({
            ...form,
            patientId
        });

        loadPrescriptions(patientId);
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            if (editingId) {

                await API.put(
                    `/prescriptions/${editingId}`,
                    form
                );

                alert("Prescription updated");

            } else {

                await API.post(
                    "/prescriptions",
                    form
                );

                alert("Prescription added");
            }

            resetForm();

            loadPrescriptions(form.patientId);

        } catch (error) {

            console.log(error);

            alert(
                error.response?.data?.message ||
                "Prescription operation failed"
            );
        }
    };

    const editPrescription = (p) => {

        setEditingId(p.prescriptionId);

        setForm({
            patientId: selectedPatientId(),
            medicineName: p.medicineName || "",
            dosage: p.dosage || "",
            duration: p.duration || "",
            notes: p.notes || ""
        });
    };

    const selectedPatientId = () => {
        return form.patientId;
    };

    const resetForm = () => {

        setEditingId(null);

        setForm({
            patientId: form.patientId,
            medicineName: "",
            dosage: "",
            duration: "",
            notes: ""
        });
    };

    return (
        <>
            <Navbar />

            <div className="layout">

                <Sidebar />

                <main className="content">

                    <h1>Patient Prescriptions</h1>

                    <form
                        className="form-box"
                        onSubmit={handleSubmit}
                    >

                        <select
                            name="patientId"
                            value={form.patientId}
                            onChange={handlePatientChange}
                            required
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

                        <input
                            name="medicineName"
                            placeholder="Medicine Name"
                            value={form.medicineName}
                            onChange={handleChange}
                            required
                        />

                        <input
                            name="dosage"
                            placeholder="Dosage"
                            value={form.dosage}
                            onChange={handleChange}
                            required
                        />

                        <input
                            name="duration"
                            placeholder="Duration"
                            value={form.duration}
                            onChange={handleChange}
                            required
                        />

                        <textarea
                            name="notes"
                            placeholder="Notes"
                            value={form.notes}
                            onChange={handleChange}
                        />

                        <button type="submit">

                            {editingId
                                ? "Update Prescription"
                                : "Add Prescription"}

                        </button>

                        {editingId && (
                            <button
                                type="button"
                                onClick={resetForm}
                            >
                                Cancel
                            </button>
                        )}

                    </form>

                    <h2>Prescriptions</h2>

                    <table>

                        <thead>

                            <tr>
                                <th>ID</th>
                                <th>Medicine</th>
                                <th>Dosage</th>
                                <th>Duration</th>
                                <th>Notes</th>
                                <th>Action</th>
                            </tr>

                        </thead>

                        <tbody>

                            {prescriptions.map((p) => (

                                <tr key={p.prescriptionId}>

                                    <td>{p.prescriptionId}</td>

                                    <td>{p.medicineName}</td>

                                    <td>{p.dosage}</td>

                                    <td>{p.duration}</td>

                                    <td>{p.notes}</td>

                                    <td>

                                        <button
                                            onClick={() =>
                                                editPrescription(p)
                                            }
                                        >
                                            Edit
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

export default AddPrescription;


