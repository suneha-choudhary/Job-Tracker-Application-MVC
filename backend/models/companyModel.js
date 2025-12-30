const db = require("../config/db");

exports.createCompany = (name, location) => {
    return db.execute(
        "INSERT INTO companies (name, location) VALUES (?, ?)",
        [name, location]
    );
};

exports.getCompanies = () => {
    return db.execute(
        "SELECT * FROM companies"
    );
};

exports.deleteCompany = (id) => {
    return db.execute(
        "DELETE FROM companies WHERE id = ?", [id]
    );
};