import { useState } from "react";
import { addApplication } from "../services/api";

const ApplicationForm = ({ companies, onApplicationAdded }) => {
    const [companyId, setCompanyId] = useState("");
    const [role, setRole] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!companyId || !role) {
            alert("Select company and role");
            return;
        }

        await addApplication({
            companyId,
            role,
            status: "Applied",
            appliedDate: new Date().toISOString().split("T")[0]
        });

        setRole("");
        alert("Application added");
        
        onApplicationAdded();
    };

    return (
        <form onSubmit={handleSubmit}>
            <h3>Add Application</h3>

            <select onChange={(e) => setCompanyId(e.target.value)}>
                <option value="">Select Company</option>
                {companies.map(c => (
                    <option key={c.id} value={c.id}>
                        {c.name}
                    </option>
                ))}
            </select>

            <input
                placeholder="Role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
            />

            <button>Add</button>
        </form>
    );
};

export default ApplicationForm;
