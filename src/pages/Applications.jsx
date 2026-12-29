import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
    ArrowLeft,
    BriefcaseBusiness,
    Plus,
    Search,
    Pencil,
    Trash2
} from "lucide-react";

function Applications() {
    const navigate = useNavigate();
    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this application?"
        );

        if (!confirmDelete) return;

        try {
            const token = localStorage.getItem("token");

            await axios.delete(
                `http://localhost:8081/api/applications/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setApplications((prev) =>
                prev.filter((app) => app.id !== id)
            );

            alert("Application deleted successfully!");

        } catch (error) {
            console.error("Delete error:", error);
            alert("Failed to delete application.");
        }
    };

    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    const [status, setStatus] = useState("");
    const filteredApplications = applications.filter((app) => {
        const matchesSearch = app.companyName
            ?.toLowerCase()
            .includes(search.toLowerCase());

        const matchesStatus = status === "" || app.status === status;

        return matchesSearch && matchesStatus;
    });

    useEffect(() => {
        const token = localStorage.getItem("token");

        axios.get("http://localhost:8081/api/applications/all", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
            .then(response => {
                setApplications(response.data);
            })
            .catch(error => {
                console.error("Applications API error:", error);
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

    return (
        <div className="min-h-screen bg-amber-50/40 text-slate-900 p-6 md:p-10">

            <div className="flex flex-wrap justify-between items-center gap-4 mb-10">

                <div>
                    <h1 className="text-3xl font-bold">
                        My Applications
                    </h1>

                    <p className="text-slate-500 mt-2">
                        Manage and track all your job applications.
                    </p>
                </div>

                <button
                    onClick={() => navigate("/add-application")}
                    className="flex items-center gap-2 bg-gradient-to-r from-amber-400 to-yellow-500 hover:from-amber-500 hover:to-yellow-600 text-slate-900 font-semibold px-4 py-3 rounded-xl"
                >
                    <Plus size={18} />
                    Add Application
                </button>

            </div>

            <div className="bg-white border border-amber-200 shadow-sm rounded-2xl p-6">

                <div className="flex flex-wrap justify-between items-center gap-4 mb-6">

                    <div className="flex flex-col md:flex-row md:items-center gap-4">

                        <h2 className="text-xl font-semibold">
                            All Applications
                        </h2>

                        <div className="flex flex-col sm:flex-row gap-3">

                            {/* Search */}
                            <div className="flex items-center bg-white border border-amber-200 rounded-xl px-3 focus-within:border-amber-500">
                                <Search size={18} className="text-amber-600" />

                                <input
                                    type="text"
                                    placeholder="Search company..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    className="bg-transparent p-3 outline-none text-slate-900 placeholder:text-slate-400"
                                />
                            </div>

                            {/* Status Filter */}
                            <select
                                value={status}
                                onChange={(e) => setStatus(e.target.value)}
                                className="bg-white border border-amber-200 rounded-xl px-4 py-3 text-slate-900 outline-none focus:border-amber-500"
                            >
                                <option value="">All Status</option>
                                <option value="APPLIED">Applied</option>
                                <option value="UNDER_REVIEW">Under Review</option>
                                <option value="SHORTLISTED">Shortlisted</option>
                                <option value="INTERVIEW">Interview</option>
                                <option value="SELECTED">Selected</option>
                                <option value="REJECTED">Rejected</option>
                                <option value="OFFER_RECEIVED">Offer Received</option>
                            </select>

                        </div>

                    </div>
                    <span className="text-sm font-medium text-amber-700">
                        Total: {filteredApplications.length}
                    </span>

                </div>

                {loading ? (
                    <p className="text-center text-slate-500 py-10">
                        Loading applications...
                    </p>
                ) : filteredApplications.length === 0 ? (
                    <div className="text-center py-12">
                        <BriefcaseBusiness
                            size={40}
                            className="mx-auto text-amber-400 mb-4"
                        />

                        <p className="text-slate-500">
                            No applications found.
                        </p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">

                        <table className="w-full text-left">

                            <thead>
                                <tr className="text-slate-600 bg-amber-50 border-b border-amber-200">
                                    <th className="p-4">Company</th>
                                    <th className="p-4">Job Title</th>
                                    <th className="p-4">Location</th>
                                    <th className="p-4">Status</th>
                                    <th className="p-4">Applied Date</th>
                                    <th className="p-4">Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredApplications.map((app) => (
                                    <tr
                                        key={app.id}
                                        className="border-b border-amber-100 hover:bg-amber-50/60"
                                    >
                                        <td className="p-4 font-medium">
                                            {app.companyName}
                                        </td>

                                        <td className="p-4 text-slate-700">
                                            {app.jobTitle}
                                        </td>

                                        <td className="p-4 text-slate-500">
                                            {app.location || "-"}
                                        </td>

                                        <td className="p-4">
                                            <span className="text-amber-800 bg-amber-100 whitespace-nowrap px-3 py-1 rounded-lg text-sm">
                                                {app.status?.replaceAll("_", " ")}
                                            </span>
                                        </td>

                                        <td className="p-4 text-slate-500">
                                            {app.appliedDate || "-"}
                                        </td>
                                        <td className="p-4">
                                            <div className="flex items-center gap-3">

                                                <button
                                                    onClick={() => navigate(`/edit-application/${app.id}`)}
                                                    className="text-amber-600 hover:text-amber-700"
                                                    title="Edit Application"
                                                >
                                                    <Pencil size={18} />
                                                </button>

                                                <button
                                                    onClick={() => handleDelete(app.id)}
                                                    className="text-red-500 hover:text-red-600"
                                                    title="Delete Application"
                                                >
                                                    <Trash2 size={18} />
                                                </button>

                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>

                        </table>

                    </div>
                )}

            </div>

            <button
                onClick={() => navigate("/dashboard")}
                className="flex items-center gap-2 text-slate-600 hover:text-amber-700 mt-8"
            >
                <ArrowLeft size={18} />
                Back to Dashboard
            </button>

        </div>
    );
}

export default Applications;