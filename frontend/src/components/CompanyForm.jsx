import { useState } from "react";
import { addCompany } from "../services/api";

const CompanyForm = ({ onCompanyAdded }) => {
    const [name, setName] = useState("");
    const [location, setLocation] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!name || !location) {
            alert("All fields required");
            return;
        }

        await addCompany({ name, location });

        setName("");
        setLocation("");
        alert("Company added");

        onCompanyAdded(); // 🔑 refresh company list
    };

    return (
        <form onSubmit={handleSubmit}>
            <h3>Add Company</h3>
            <input
                placeholder="Company Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
            <input
                placeholder="Location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
            />
            <button>Add</button>
        </form>
    );
};

export default CompanyForm;
