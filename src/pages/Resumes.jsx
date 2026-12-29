import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
    ArrowLeft,
    FileText,
    Upload,
    Download,
    Trash2
} from "lucide-react";

function Resumes() {
    const navigate = useNavigate();

    const [resumes, setResumes] = useState([]);
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const token = localStorage.getItem("token");

    const fetchResumes = async () => {
        try {
            const response = await axios.get(
                "http://localhost:8081/api/resumes/all",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setResumes(response.data);
        } catch (err) {
            setError("Unable to load resumes.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchResumes();
    }, []);

    const handleUpload = async (e) => {
        e.preventDefault();

        if (!file) {
            setError("Please select a PDF file.");
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setMessage("");
            setError("File is larger than 5MB.");
            return;
        }

        const formData = new FormData();
        formData.append("file", file);

        try {
            await axios.post(
                "http://localhost:8081/api/resumes/upload",
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setMessage("Resume uploaded successfully!");
            setError("");
            setFile(null);

            document.getElementById("resumeFile").value = "";

            fetchResumes();

        } catch (err) {
            setMessage("");
            setError(
                err.response?.data?.message ||
                "Resume upload failed."
            );
        }
    };

    const handleDownload = async (id, fileName) => {
        try {
            const response = await axios.get(
                `http://localhost:8081/api/resumes/download/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    },
                    responseType: "blob"
                }
            );

            const url = window.URL.createObjectURL(
                new Blob([response.data])
            );

            const link = document.createElement("a");
            link.href = url;
            link.setAttribute("download", fileName);
            document.body.appendChild(link);
            link.click();
            link.remove();

            window.URL.revokeObjectURL(url);

        } catch (err) {
            setError("Unable to download resume.");
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this resume?")) {
            return;
        }

        try {
            await axios.delete(
                `http://localhost:8081/api/resumes/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setResumes(prev =>
                prev.filter(resume => resume.id !== id)
            );

            setMessage("Resume deleted successfully!");
            setError("");

        } catch (err) {
            setError("Unable to delete resume.");
        }
    };

    return (
        <div className="min-h-screen bg-amber-50/40 text-slate-900 p-6 md:p-10">

            <div className="max-w-6xl mx-auto">

                <div className="flex justify-between items-center mb-10">

                    <div>
                        <h1 className="text-3xl font-bold">
                            Resume Management
                        </h1>

                        <p className="text-slate-500 mt-2">
                            Upload and manage your resumes.
                        </p>
                    </div>

                    <FileText size={35} className="text-amber-600" />

                </div>

                {/* Upload Section */}
                <div className="bg-white border border-amber-200 rounded-2xl p-6 shadow-sm mb-8">

                    <h2 className="text-xl font-semibold mb-5">
                        Upload New Resume
                    </h2>

                    <form onSubmit={handleUpload} className="space-y-4">

                        <input
                            id="resumeFile"
                            type="file"
                            accept=".pdf,application/pdf"
                            onChange={(e) => setFile(e.target.files[0])}
                            className="w-full border border-amber-200 rounded-lg p-3 text-slate-600 file:mr-4 file:rounded-lg file:border-0 file:bg-amber-100 file:px-4 file:py-2 file:font-medium file:text-amber-800 hover:file:bg-amber-200"
                        />

                        <button
                            type="submit"
                            className="flex items-center gap-2 bg-amber-400 hover:bg-amber-500 text-slate-900 font-semibold px-5 py-3 rounded-xl"
                        >
                            <Upload size={18} />
                            Upload Resume
                        </button>

                    </form>

                    <p className="text-sm text-slate-500 mt-3">
                        Only PDF files are allowed. Maximum size: 5MB.
                    </p>

                    {message && (
                        <p className="text-green-600 mt-4">{message}</p>
                    )}

                    {error && (
                        <p className="text-red-600 mt-4">{error}</p>
                    )}

                </div>

                {/* Resume List */}
                <div className="bg-white border border-amber-200 rounded-2xl p-6 shadow-sm">

                    <div className="flex justify-between items-center mb-6">

                        <h2 className="text-xl font-semibold">
                            My Resumes
                        </h2>

                        <span className="text-amber-700 font-medium">
                            Total: {resumes.length}
                        </span>

                    </div>

                    {loading ? (
                        <p className="text-center py-10 text-slate-500">
                            Loading resumes...
                        </p>
                    ) : resumes.length === 0 ? (
                        <div className="text-center py-12">

                            <FileText
                                size={40}
                                className="mx-auto text-amber-400 mb-4"
                            />

                            <p className="text-slate-500">
                                No resumes uploaded yet.
                            </p>

                        </div>
                    ) : (

                        <div className="space-y-4">

                            {resumes.map((resume) => (

                                <div
                                    key={resume.id}
                                    className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border border-amber-100 rounded-xl p-5"
                                >

                                    <div className="flex items-center gap-3">

                                        <FileText
                                            size={30}
                                            className="text-amber-600"
                                        />

                                        <div>
                                            <h3 className="font-semibold">
                                                {resume.fileName}
                                            </h3>

                                            <p className="text-sm text-slate-500">
                                                {resume.fileType}
                                            </p>

                                            <p className="text-xs text-slate-400 mt-1">
                                                Uploaded: {resume.uploadedAt}
                                            </p>
                                        </div>

                                    </div>

                                    <div className="flex gap-3">

                                        <button
                                            onClick={() =>
                                                handleDownload(
                                                    resume.id,
                                                    resume.fileName
                                                )
                                            }
                                            className="flex items-center gap-2 bg-amber-100 text-amber-800 px-4 py-2 rounded-lg hover:bg-amber-200"
                                        >
                                            <Download size={16} />
                                            Download
                                        </button>

                                        <button
                                            onClick={() => handleDelete(resume.id)}
                                            className="flex items-center gap-2 bg-red-100 text-red-700 px-4 py-2 rounded-lg hover:bg-red-200"
                                        >
                                            <Trash2 size={16} />
                                            Delete
                                        </button>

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

        </div>
    );
}

export default Resumes;