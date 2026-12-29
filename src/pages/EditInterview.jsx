import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, CalendarDays } from "lucide-react";

function EditInterview() {
    const navigate = useNavigate();
    const { id } = useParams();

    const [formData, setFormData] = useState({
        companyName: "",
        jobTitle: "",
        interviewRound: "",
        interviewDate: "",
        interviewTime: "",
        interviewMode: "Online",
        meetingLink: "",
        status: "Scheduled",
    });

    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        const token = localStorage.getItem("token");

        axios.get(`http://localhost:8081/api/interviews/${id}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
            .then(response => {
                const data = response.data;

                setFormData({
                    companyName: data.companyName || "",
                    jobTitle: data.jobTitle || "",
                    interviewRound: data.interviewRound || "",
                    interviewDate: data.interviewDate || "",
                    interviewTime: data.interviewTime?.slice(0, 5) || "",
                    interviewMode: data.interviewMode || "Online",
                    meetingLink: data.meetingLink || "",
                    status: data.status || "Scheduled",
                });
            })
            .catch(err => {
                setError("Unable to load interview details.");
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

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSaving(true);

        const token = localStorage.getItem("token");

        try {
            await axios.put(
                `http://localhost:8081/api/interviews/${id}`,
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setMessage("Interview updated successfully!");

            setTimeout(() => {
                navigate("/interviews");
            }, 1000);

        } catch (err) {
            setSaving(false);
            setError(
                err.response?.data?.message ||
                "Failed to update interview."
            );
        }
    };

    const inputStyle =
        "w-full p-3 rounded-lg bg-white border border-amber-200 text-slate-900 outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-100";

    if (loading) {
        return (
            <div className="min-h-screen bg-amber-50 text-slate-600 flex items-center justify-center">
                Loading interview details...
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-b from-white to-amber-50 text-slate-900 p-6">

            <div className="max-w-3xl mx-auto">

                <button
                    onClick={() => navigate("/interviews")}
                    className="flex items-center gap-2 text-slate-600 hover:text-amber-700 mb-6"
                >
                    <ArrowLeft size={18} />
                    Back to Interviews
                </button>

                <div className="bg-white p-8 rounded-2xl border border-amber-200 shadow-xl shadow-amber-900/10">

                    <div className="flex items-center gap-3 mb-6">
                        <CalendarDays size={28} className="text-amber-600" />

                        <h1 className="text-2xl font-bold">
                            Edit Interview
                        </h1>
                    </div>

                    {message && (
                        <p className="text-green-700 mb-4">{message}</p>
                    )}

                    {error && (
                        <p className="text-red-600 mb-4">{error}</p>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">

                        <div>
                            <label className="block mb-2">Company Name</label>
                            <input
                                type="text"
                                name="companyName"
                                value={formData.companyName}
                                onChange={handleChange}
                                className={inputStyle}
                                required
                            />
                        </div>

                        <div>
                            <label className="block mb-2">Job Title</label>
                            <input
                                type="text"
                                name="jobTitle"
                                value={formData.jobTitle}
                                onChange={handleChange}
                                className={inputStyle}
                                required
                            />
                        </div>

                        <div>
                            <label className="block mb-2">Interview Round</label>
                            <input
                                type="text"
                                name="interviewRound"
                                value={formData.interviewRound}
                                onChange={handleChange}
                                className={inputStyle}
                                required
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                            <div>
                                <label className="block mb-2">Interview Date</label>
                                <input
                                    type="date"
                                    name="interviewDate"
                                    value={formData.interviewDate}
                                    onChange={handleChange}
                                    className={inputStyle}
                                    required
                                />
                            </div>

                            <div>
                                <label className="block mb-2">Interview Time</label>
                                <input
                                    type="time"
                                    name="interviewTime"
                                    value={formData.interviewTime}
                                    onChange={handleChange}
                                    className={inputStyle}
                                    required
                                />
                            </div>

                        </div>

                        <div>
                            <label className="block mb-2">Interview Mode</label>
                            <select
                                name="interviewMode"
                                value={formData.interviewMode}
                                onChange={handleChange}
                                className={inputStyle}
                            >
                                <option value="Online">Online</option>
                                <option value="Offline">Offline</option>
                            </select>
                        </div>

                        <div>
                            <label className="block mb-2">Meeting Link</label>
                            <input
                                type="url"
                                name="meetingLink"
                                value={formData.meetingLink}
                                onChange={handleChange}
                                className={inputStyle}
                            />
                        </div>

                        <div>
                            <label className="block mb-2">Status</label>
                            <input
                                type="text"
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                                className={inputStyle}
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={saving}
                            className="w-full bg-gradient-to-r from-amber-400 to-yellow-500 hover:from-amber-500 hover:to-yellow-600 text-slate-900 p-3 rounded-lg font-semibold disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {saving ? "Updating..." : "Update Interview"}
                        </button>

                    </form>
                </div>
            </div>
        </div>
    );
}

export default EditInterview;