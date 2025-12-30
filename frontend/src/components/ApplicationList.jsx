import { updateStatus, deleteApplication } from "../services/api";

const ApplicationList = ({ applications, onRefresh }) => {
    return (
        <div>
            <h3>Applications</h3>

            <table>
                <thead>
                    <tr>
                        <th>Company</th>
                        <th>Role</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {applications.length === 0 ? (
                        <tr>
                            <td colSpan="4" style={{ textAlign: "center" }}>
                                No applications found
                            </td>
                        </tr>
                    ) : (
                        applications.map(app => (
                            <tr key={app.id}>
                                <td>{app.company_name}</td>
                                <td>{app.role}</td>
                                <td>
                                    <select
                                        value={app.status}
                                        onChange={(e) =>
                                            updateStatus(app.id, e.target.value)
                                                .then(onRefresh)
                                        }
                                    >
                                        <option>Applied</option>
                                        <option>Interview</option>
                                        <option>Offer</option>
                                        <option>Rejected</option>
                                    </select>
                                </td>
                                <td>
                                    <button
                                        onClick={() =>
                                            deleteApplication(app.id)
                                                .then(onRefresh)
                                        }
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default ApplicationList;
