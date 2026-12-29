import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, User, Mail, Shield, CalendarDays, LogOut } from "lucide-react";

function Settings() {
    const navigate = useNavigate();

    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const token = localStorage.getItem("token");

        axios.get("http://localhost:8081/api/users/profile", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
        .then(response => {
            setProfile(response.data);
        })
        .catch(err => {
            console.error(err);
            setError("Unable to load profile information.");
        })
        .finally(() => {
            setLoading(false);
        });
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("email");
        navigate("/");
    };

    return (
        <div className="min-h-screen bg-amber-50/40 text-slate-900 p-6 md:p-10">
            <div className="max-w-4xl mx-auto">

                <h1 className="text-3xl font-bold mb-2">Settings</h1>
                <p className="text-slate-500 mb-8">
                    Manage your account information.
                </p>

                <div className="bg-white border border-amber-200 rounded-2xl p-8 shadow-sm">

                    <div className="flex items-center gap-4 mb-8">
                        <div className="bg-amber-100 p-4 rounded-full">
                            <User size={35} className="text-amber-700" />
                        </div>

                        <div>
                            <h2 className="text-xl font-bold">
                                My Profile
                            </h2>
                            <p className="text-slate-500 text-sm">
                                Your account details
                            </p>
                        </div>
                    </div>

                    {loading ? (
                        <p className="text-slate-500">Loading profile...</p>
                    ) : error ? (
                        <p className="text-red-600">{error}</p>
                    ) : profile && (
                        <div className="space-y-6">

                            <div className="flex items-center gap-4 border-b border-amber-100 pb-4">
                                <User className="text-amber-600" />
                                <div>
                                    <p className="text-sm text-slate-500">Name</p>
                                    <p className="font-semibold">{profile.name}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 border-b border-amber-100 pb-4">
                                <Mail className="text-amber-600" />
                                <div>
                                    <p className="text-sm text-slate-500">Email</p>
                                    <p className="font-semibold">{profile.email}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 border-b border-amber-100 pb-4">
                                <Shield className="text-amber-600" />
                                <div>
                                    <p className="text-sm text-slate-500">Role</p>
                                    <p className="font-semibold">{profile.role}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 border-b border-amber-100 pb-4">
                                <CalendarDays className="text-amber-600" />
                                <div>
                                    <p className="text-sm text-slate-500">Account Created</p>
                                    <p className="font-semibold">{profile.createdAt
                                            ? new Date(profile.createdAt).toLocaleDateString("en-IN", { dateStyle: "medium" })
                                            : "-"}</p>
                                </div>
                            </div>

                        </div>
                    )}

                </div>

                <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 bg-red-100 text-red-700 hover:bg-red-200 px-5 py-3 rounded-xl font-semibold mt-8"
                >
                    <LogOut size={18} />
                    Logout
                </button>

                <button
                    onClick={() => navigate("/dashboard")}
                    className="flex items-center gap-2 text-slate-600 hover:text-amber-700 mt-6"
                >
                    <ArrowLeft size={18} />
                    Back to Dashboard
                </button>

            </div>
        </div>
    );
}

export default Settings;