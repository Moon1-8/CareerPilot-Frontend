import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
    ArrowLeft,
    Bell,
    Plus,
    Trash2,
    CalendarDays
} from "lucide-react";

function Reminders() {
    const navigate = useNavigate();

    const [reminders, setReminders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        reminderDate: ""
    });

    const token = localStorage.getItem("token");

    const fetchReminders = async () => {
        try {
            const response = await axios.get(
                "http://localhost:8081/api/reminders/all",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setReminders(response.data);
        } catch (err) {
            setError("Unable to load reminders.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchReminders();
    }, []);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await axios.post(
                "http://localhost:8081/api/reminders/add",
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setMessage("Reminder added successfully!");
            setError("");

            setFormData({
                title: "",
                description: "",
                reminderDate: ""
            });

            fetchReminders();

        } catch (err) {
            setMessage("");
            setError(
                err.response?.data?.message ||
                "Failed to add reminder."
            );
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this reminder?")) return;

        try {
            await axios.delete(
                `http://localhost:8081/api/reminders/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setReminders(prev =>
                prev.filter(reminder => reminder.id !== id)
            );

            setMessage("Reminder deleted successfully!");
            setError("");

        } catch (err) {
            setError("Unable to delete reminder.");
        }
    };

    return (
        <div className="min-h-screen bg-amber-50/40 text-slate-900 p-6 md:p-10">

            <div className="max-w-5xl mx-auto">

                <div className="flex justify-between items-center mb-10">

                    <div>
                        <h1 className="text-3xl font-bold">
                            Reminder Management
                        </h1>

                        <p className="text-slate-500 mt-2">
                            Keep track of important career tasks.
                        </p>
                    </div>

                    <Bell size={35} className="text-amber-600" />

                </div>

                {/* Add Reminder Form */}
                <div className="bg-white border border-amber-200 rounded-2xl p-6 shadow-sm mb-8">

                    <h2 className="text-xl font-semibold mb-5">
                        Add New Reminder
                    </h2>

                    <form onSubmit={handleSubmit} className="space-y-4">

                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="Reminder title"
                            required
                            className="w-full border border-amber-200 rounded-lg p-3 outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-100"
                        />

                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Description"
                            className="w-full border border-amber-200 rounded-lg p-3 outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-100"
                            rows="3"
                        />

                        <input
                            type="date"
                            name="reminderDate"
                            value={formData.reminderDate}
                            onChange={handleChange}
                            required
                            className="w-full border border-amber-200 rounded-lg p-3 outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-100"
                        />

                        <button
                            type="submit"
                            className="flex items-center gap-2 bg-amber-400 hover:bg-amber-500 px-5 py-3 rounded-xl font-semibold"
                        >
                            <Plus size={18} />
                            Add Reminder
                        </button>

                    </form>

                    {message && (
                        <p className="text-green-600 mt-4">{message}</p>
                    )}

                    {error && (
                        <p className="text-red-600 mt-4">{error}</p>
                    )}

                </div>

                {/* Reminder List */}
                <div className="bg-white border border-amber-200 rounded-2xl p-6 shadow-sm">

                    <div className="flex justify-between items-center mb-6">

                        <h2 className="text-xl font-semibold">
                            My Reminders
                        </h2>

                        <span className="text-amber-700 font-medium">
                            Total: {reminders.length}
                        </span>

                    </div>

                    {loading ? (
                        <p className="text-center py-10 text-slate-500">
                            Loading reminders...
                        </p>
                    ) : reminders.length === 0 ? (
                        <div className="text-center py-12">
                            <Bell
                                size={40}
                                className="mx-auto text-amber-400 mb-4"
                            />

                            <p className="text-slate-500">
                                No reminders found.
                            </p>
                        </div>
                    ) : (

                        <div className="space-y-4">

                            {reminders.map((reminder) => (

                                <div
                                    key={reminder.id}
                                    className="flex justify-between items-center border border-amber-100 rounded-xl p-5"
                                >

                                    <div>
                                        <h3 className="font-semibold">
                                            {reminder.title}
                                        </h3>

                                        <p className="text-sm text-slate-500 mt-1">
                                            {reminder.description}
                                        </p>

                                        <p className="flex items-center gap-2 text-sm text-amber-700 mt-2">
                                            <CalendarDays size={16} />
                                            {reminder.reminderDate
                                                ? (() => {
                                                    const [year, month, day] = reminder.reminderDate.split("-");
                                                    return new Date(
                                                        Number(year),
                                                        Number(month) - 1,
                                                        Number(day)
                                                    ).toLocaleDateString("en-IN", {
                                                        dateStyle: "medium"
                                                    });
                                                })()
                                                : "-"}
                                        </p>
                                    </div>

                                    <button
                                        onClick={() => handleDelete(reminder.id)}
                                        aria-label="Delete reminder"
                                        className="bg-red-100 text-red-700 p-3 rounded-lg hover:bg-red-200"
                                    >
                                        <Trash2 size={18} />
                                    </button>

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

export default Reminders;