const Application = require("../models/applicationModel");

exports.addApplication = async (req, res) => {
    try {
        const { companyId, role, status, appliedDate } = req.body;

        if (!companyId || !role || !status) {
            return res.status(400).json({ message: "Missing fields" });
        }

        await Application.createApplication(
            companyId,
            role,
            status,
            appliedDate
        );

        res.status(201).json({ message: "Application added" });

    } catch (error) {
        console.error("❌ ADD APPLICATION ERROR:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

exports.getAllApplications = async (req, res) => {
    try {
        const [applications] = await Application.getApplications();
        res.json(applications);
    } catch (error) {
        console.error("❌ GET APPLICATIONS ERROR:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

exports.updateStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const { id } = req.params;

        if (!status) {
            return res.status(400).json({ message: "Status required" });
        }

        await Application.updateStatus(id, status);
        res.json({ message: "Status updated" });

    } catch (error) {
        console.error("❌ UPDATE STATUS ERROR:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};


exports.deleteApplication = async (req, res) => {
    try {
        await Application.deleteApplication(req.params.id);
        res.json({ message: "Application deleted" });
    } catch (error) {
        console.error("❌ DELETE APPLICATION ERROR:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};
