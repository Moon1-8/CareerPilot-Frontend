import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Pencil } from "lucide-react";

function EditApplication() {
    const navigate = useNavigate();
    const { id } = useParams();

    const [formData, setFormData] = useState({
        companyName: "",
        jobTitle: "",
        jobUrl: "",
        location: "",
        status: "APPLIED",
        appliedDate: ""
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [saving, setSaving] = useState(false);

    // Fetch existing application
    useEffect(() => {
        const token = localStorage.getItem("token");

        axios.get(`http://localhost:8081/api/applications/${id}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
            .then(response => {
                setFormData({
                    companyName: response.data.companyName || "",
                    jobTitle: response.data.jobTitle || "",
                    jobUrl: response.data.jobUrl || "",
                    location: response.data.location || "",
                    status: response.data.status || "APPLIED",
                    appliedDate: response.data.appliedDate || ""
                });
            })
            .catch(error => {
                console.error(error);
                setError("Unable to load application.");
            })
            .finally(() => {
                setLoading(false);
            });
    }, [id]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Update application
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSaving(true);

        try {
            const token = localStorage.getItem("token");

            await axios.put(
                `http://localhost:8081/api/applications/${id}`,
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setSuccess("Application updated successfully!");

            setTimeout(() => {
                navigate("/applications");
            }, 1000);

        } catch (error) {
            console.error(error);
            setError("Failed to update application.");
            setSaving(false);
        }
    };

    const inputStyle =
        "w-full bg-white border border-amber-200 rounded-xl px-4 py-3 text-slate-900 outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-100";

    if (loading) {
        return (
            <div className="min-h-screen bg-amber-50 text-slate-600 flex items-center justify-center">
                Loading application...
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-b from-white to-amber-50 text-slate-900 p-6 md:p-10">

            <button
                onClick={() => navigate("/applications")}
                className="flex items-center gap-2 text-slate-600 hover:text-amber-700 mb-8"
            >
                <ArrowLeft size={18} />
                Back to Applications
            </button>

            <div className="max-w-2xl mx-auto bg-white border border-amber-200 shadow-xl shadow-amber-900/10 rounded-2xl p-8">

                <div className="flex items-center gap-3 mb-8">

                    <div className="bg-gradient-to-br from-amber-300 to-yellow-600 text-white p-3 rounded-xl">
                        <Pencil size={24} />
                    </div>

                    <div>
                        <h1 className="text-2xl font-bold">
                            Edit Application
                        </h1>

                        <p className="text-slate-500 text-sm">
                            Update your job application details.
                        </p>
                    </div>

                </div>

                <form onSubmit={handleSubmit} className="space-y-5">

                    <div>
                        <label className="block mb-2 text-sm">
                            Company Name
                        </label>

                        <input
                            name="companyName"
                            value={formData.companyName}
                            onChange={handleChange}
                            className={inputStyle}
                            required
                        />
                    </div>

                    <div>
                        <label className="block mb-2 text-sm">
                            Job Title
                        </label>

                        <input
                            name="jobTitle"
                            value={formData.jobTitle}
                            onChange={handleChange}
                            className={inputStyle}
                            required
                        />
                    </div>

                    <div>
                        <label className="block mb-2 text-sm">
                            Job URL
                        </label>

                        <input
                            type="url"
                            name="jobUrl"
                            value={formData.jobUrl}
                            onChange={handleChange}
                            className={inputStyle}
                        />
                    </div>

                    <div>
                        <label className="block mb-2 text-sm">
                            Location
                        </label>

                        <input
                            name="location"
                            value={formData.location}
                            onChange={handleChange}
                            className={inputStyle}
                        />
                    </div>

                    <div>
                        <label className="block mb-2 text-sm">
                            Application Status
                        </label>

                        <select
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                            className={inputStyle}
                        >
                            <option value="APPLIED">Applied</option>
                            <option value="UNDER_REVIEW">Under Review</option>
                            <option value="SHORTLISTED">Shortlisted</option>
                            <option value="INTERVIEW">Interview</option>
                            <option value="SELECTED">Selected</option>
                            <option value="REJECTED">Rejected</option>
                            <option value="OFFER_RECEIVED">Offer Received</option>
                        </select>
                    </div>

                    <div>
                        <label className="block mb-2 text-sm">
                            Applied Date
                        </label>

                        <input
                            type="date"
                            name="appliedDate"
                            value={formData.appliedDate}
                            onChange={handleChange}
                            className={inputStyle}
                        />
                    </div>

                    {error && (
                        <p className="text-red-600 text-sm">{error}</p>
                    )}

                    {success && (
                        <p className="text-green-700 text-sm">{success}</p>
                    )}

                    <button
                        type="submit"
                        disabled={saving}
                        className="w-full bg-gradient-to-r from-amber-400 to-yellow-500 hover:from-amber-500 hover:to-yellow-600 text-slate-900 py-3 rounded-xl font-semibold disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                        {saving ? "Updating..." : "Update Application"}
                    </button>

                </form>

            </div>
        </div>
    );
}

export default EditApplication;