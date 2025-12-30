const db = require("../config/db");

exports.createApplication = (companyId, role, status, appliedDate) => {
    return db.execute(
        `INSERT INTO applications (company_id, role, status, applied_date) VALUES (?, ?, ?, ?)`,
        [companyId, role, status, appliedDate]
    );
};

exports.getApplications = () => {
    return db.execute(
        `SELECT a.id, c.name AS company_name, a.role, a.status FROM applications a JOIN companies c ON a.company_id = c.id`
    );
};

exports.updateStatus = (id, status) => {
    return db.execute(
        "UPDATE applications SET status = ? WHERE id = ?",
        [status, id]
    );
};

exports.deleteApplication = (id) => {
    return db.execute(
        "DELETE FROM applications WHERE id = ?",
        [id]
    );
};