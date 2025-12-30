const Company = require("../models/companyModel");

exports.addCompany = async (req, res) => {
    try {
        const { name, location } = req.body;

        if (!name || !location) {
            return res.status(400).json({ message: "Missing fields" });
        }

        await Company.createCompany(name, location);
        res.status(201).json({ message: "Company added" });

    } catch (error) {
        console.error("❌ ERROR ADDING COMPANY:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

exports.getAllCompanies = async (req, res) => {
    try {
        const [companies] = await Company.getCompanies();
        res.json(companies);
    } catch (error) {
        console.error("❌ ERROR FETCHING COMPANIES:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

exports.removeCompany = async (req, res) => {
    try {
        const { id } = req.params;
        await Company.deleteCompany(id);
        res.json({ message: "Company deleted" });
    } catch (error) {
        console.error("❌ ERROR DELETING COMPANY:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};
