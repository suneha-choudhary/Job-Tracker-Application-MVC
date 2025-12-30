import { useEffect, useState } from "react";
import "../styles/dashboard.css";
import CompanyForm from "../components/CompanyForm";
import ApplicationForm from "../components/ApplicationForm";
import ApplicationList from "../components/ApplicationList";
import { fetchCompanies, fetchApplications } from "../services/api";

const Dashboard = () => {
    const [companies, setCompanies] = useState([]);
    const [applications, setApplications] = useState([]);

    const loadCompanies = async () => {
        const res = await fetchCompanies();
        setCompanies(res.data);
    };

    const loadApplications = async () => {
        const res = await fetchApplications();
        setApplications(res.data);
    };

    useEffect(() => {
        loadCompanies();
        loadApplications();
    }, []);

    return (
        <div className="dashboard">
            <h2>Job Application Tracker</h2>

            <CompanyForm onCompanyAdded={loadCompanies} />
            <ApplicationForm
                companies={companies}
                onApplicationAdded={loadApplications}
            />
            <ApplicationList
                applications={applications}
                onRefresh={loadApplications}/>
        </div>
    );
};

export default Dashboard;
