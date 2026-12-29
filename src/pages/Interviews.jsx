import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
    ArrowLeft,
    CalendarDays,
    Plus,
    Clock,
    Video,
    Pencil,
    Trash2
} from "lucide-react";

function Interviews() {
    const navigate = useNavigate();

    const [interviews, setInterviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this interview?"
        );

        if (!confirmDelete) return;

        const token = localStorage.getItem("token");

        try {
            await axios.delete(
                `http://localhost:8081/api/interviews/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setInterviews(prev =>
                prev.filter(interview => interview.id !== id)
            );

            alert("Interview deleted successfully!");

        } catch (error) {
            alert("Failed to delete interview.");
        }
    };

    useEffect(() => {
        const token = localStorage.getItem("token");

        axios.get("http://localhost:8081/api/interviews/all", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
            .then(response => {
                setInterviews(response.data);
            })
            .catch(error => {
                console.error("Interview API error:", error);
                setError("Unable to load interviews.");
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

    return (
        <div className="min-h-screen bg-amber-50/40 text-slate-900 p-6 md:p-10">

            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between gap-4 mb-10">

                <div>
                    <h1 className="text-3xl font-bold">
                        Interview Management
                    </h1>

                    <p className="text-slate-500 mt-2">
                        Manage and track your upcoming interviews.
                    </p>
                </div>

                <button
                    onClick={() => navigate("/add-interview")}
                    className="flex items-center gap-2 bg-gradient-to-r from-amber-400 to-yellow-500 hover:from-amber-500 hover:to-yellow-600 text-slate-900 font-semibold px-4 py-3 rounded-xl self-start"
                >
                    <Plus size={18} />
                    Add Interview
                </button>

            </div>

            {/* Interview List */}
            <div className="bg-white border border-amber-200 shadow-sm rounded-2xl p-6">

                <div className="flex justify-between items-center mb-6">

                    <h2 className="text-xl font-semibold">
                        My Interviews
                    </h2>

                    <span className="text-amber-700 text-sm font-medium">
                        Total: {interviews.length}
                    </span>

                </div>

                {loading ? (
                    <p className="text-center text-slate-500 py-10">
                        Loading interviews...
                    </p>
                ) : error ? (
                    <p className="text-center text-red-600 py-10">
                        {error}
                    </p>
                ) : interviews.length === 0 ? (
                    <div className="text-center py-12">
                        <CalendarDays
                            size={40}
                            className="mx-auto text-amber-400 mb-4"
                        />

                        <p className="text-slate-500">
                            No interviews scheduled yet.
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                        {interviews.map((interview) => (
                            <div
                                key={interview.id}
                                className="bg-white border border-amber-200 rounded-xl p-6 hover:shadow-md transition"
                            >

                                <div className="flex justify-between items-start mb-4">

                                    <div>
                                        <h3 className="text-lg font-bold">
                                            {interview.companyName}
                                        </h3>

                                        <p className="text-slate-500 text-sm mt-1">
                                            {interview.jobTitle}
                                        </p>
                                    </div>

                                    <span className="text-amber-800 bg-amber-100 whitespace-nowrap px-3 py-1 rounded-lg text-xs">
                                        {interview.status?.replaceAll("_", " ")}
                                    </span>

                                </div>

                                <div className="space-y-3 text-sm text-slate-600">

                                    <p>
                                        Interview Round: {interview.interviewRound}
                                    </p>

                                    <p className="flex items-center gap-2">
                                        <CalendarDays size={16} className="text-amber-600" />
                                        {interview.interviewDate || "-"}
                                    </p>

                                    <p className="flex items-center gap-2">
                                        <Clock size={16} className="text-amber-600" />
                                        {interview.interviewTime || "-"}
                                    </p>

                                    <p className="flex items-center gap-2">
                                        <Video size={16} className="text-amber-600" />
                                        {interview.interviewMode || "-"}
                                    </p>

                                    {interview.meetingLink && (
                                        <a
                                            href={interview.meetingLink}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="inline-block font-medium text-amber-700 hover:underline"
                                        >
                                            Join Interview
                                        </a>
                                    )}

                                    {/* Edit and Delete Buttons */}
                                    <div className="flex gap-3 pt-4 border-t border-amber-100">

                                        <button
                                            onClick={() => navigate(`/edit-interview/${interview.id}`)}
                                            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-100 text-amber-800 hover:bg-amber-200"
                                        >
                                            <Pencil size={16} />
                                            Edit
                                        </button>

                                        <button
                                            onClick={() => handleDelete(interview.id)}
                                            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-100 text-red-700 hover:bg-red-200"
                                        >
                                            <Trash2 size={16} />
                                            Delete
                                        </button>

                                    </div>

                                </div>

                            </div>
                        ))}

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

export default Interviews;