import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
    LayoutDashboard,
    BriefcaseBusiness,
    CalendarDays,
    FileText,
    Bell,
    Settings,
    LogOut,
    User,
    Search,
    Plus,
    TrendingUp,
} from "lucide-react";

function Dashboard() {
    const [stats, setStats] = useState({
        totalApplications: 0,
        applied: 0,
        shortlisted: 0,
        interview: 0,
    });
    const [applications, setApplications] = useState([]);
    useEffect(() => {
        const token = localStorage.getItem("token");

        axios.get("http://localhost:8081/api/applications/dashboard", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
            .then(response => {
                setStats(response.data);
            })
            .catch(error => {
                console.error("Dashboard API error:", error);
            });
    }, []);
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
            });
    }, []);
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("email");
        navigate("/");
    };

    return (
        <div className="min-h-screen bg-amber-50/40 text-slate-900 flex">

            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-amber-200 p-6 hidden md:block">

                <h1 className="text-2xl font-bold mb-10">
                    Career<span className="text-amber-600">Pilot</span>
                </h1>

                <nav className="space-y-3">

                    <a className="flex items-center gap-3 bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-900 font-semibold p-3 rounded-xl">
                        <LayoutDashboard size={20} />
                        Dashboard
                    </a>

                    <button
                        onClick={() => navigate("/applications")}
                        className="w-full flex items-center gap-3 text-slate-600 hover:bg-amber-50 hover:text-amber-700 p-3 rounded-xl"
                    >
                        <BriefcaseBusiness size={20} />
                        Applications
                    </button>
                    <button
                        onClick={() => navigate("/interviews")}
                        className="w-full flex items-center gap-3 text-slate-600 font-medium hover:bg-amber-50 hover:text-amber-700 p-3 rounded-xl"
                    >
                        <CalendarDays size={20} />
                        Interviews
                    </button>

                    <button
                        onClick={() => navigate("/resumes")}
                        className="w-full flex items-center gap-3 text-slate-600 hover:bg-amber-50 hover:text-amber-700 p-3 rounded-xl"
                    >
                        <FileText size={20} />
                        Resumes
                    </button>

                    <button
                        onClick={() => navigate("/reminders")}
                        className="w-full flex items-center gap-3 text-slate-600 hover:bg-amber-50 hover:text-amber-700 p-3 rounded-xl"
                    >
                        <Bell size={20} />
                        Reminders
                    </button>
                    <button
                        onClick={() => navigate("/settings")}
                        className="w-full flex items-center gap-3 text-slate-600 hover:bg-amber-50 hover:text-amber-700 p-3 rounded-xl"
                    >
                        <Settings size={20} />
                        Settings
                    </button>

                </nav>

                <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 text-red-600 mt-20 p-3"
                >
                    <LogOut size={20} />
                    Logout
                </button>

            </aside>

            {/* Main Content */}
            <main className="flex-1 p-6 md:p-10">

                {/* Top Navbar */}
                <div className="flex justify-between items-center mb-10">

                    <div>
                        <h2 className="text-2xl font-bold">
                            Dashboard
                        </h2>

                        <p className="text-slate-500 text-sm mt-1">
                            Welcome back! Here's your career overview.
                        </p>
                    </div>

                    <div className="flex items-center gap-3">

                        <button className="bg-white p-3 rounded-xl border border-amber-200 text-amber-700">
                            <Search size={20} />
                        </button>

                        <div className="flex items-center gap-3 bg-white border border-amber-200 shadow-sm p-2 rounded-xl">
                            <div className="bg-gradient-to-br from-amber-300 to-yellow-600 text-white p-2 rounded-lg">
                                <User size={18} />
                            </div>

                            <span className="text-sm font-medium">My Profile</span>
                        </div>

                    </div>
                </div>

                {/* Welcome Section */}
                <div className="bg-gradient-to-r from-amber-100 to-white border border-amber-200 rounded-2xl p-7 mb-8">

                    <h2 className="text-2xl font-bold mb-2">
                        Welcome to CareerPilot! 🚀
                    </h2>

                    <p className="text-slate-600">
                        Track your job applications and take control of your career journey.
                    </p>

                    <button
                        onClick={() => navigate("/add-application")}
                        className="mt-5 flex items-center gap-2 bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-900 hover:from-amber-500 hover:to-yellow-600 px-5 py-3 rounded-xl font-medium"
                    >
                        <Plus size={18} />
                        Add Application
                    </button>

                </div>

                {/* Statistics */}
                <h3 className="text-lg font-semibold mb-5">
                    Application Overview
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

                    {[
                        { title: "Total Applications", value: stats.totalApplications, icon: BriefcaseBusiness },
                        { title: "Applied", value: stats.applied, icon: TrendingUp },
                        { title: "Shortlisted", value: stats.shortlisted, icon: User },
                        { title: "Interviews", value: stats.interview, icon: CalendarDays },
                    ].map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <div
                                key={index}
                                className="bg-white border border-amber-200 shadow-sm rounded-2xl p-6"
                            >
                                <div className="flex justify-between items-center mb-5">

                                    <p className="text-slate-500 text-sm">
                                        {item.title}
                                    </p>

                                    <div className="bg-amber-100 p-3 rounded-xl">
                                        <Icon className="text-amber-700" size={21} />
                                    </div>

                                </div>

                                <h2 className="text-3xl font-bold">
                                    {item.value}
                                </h2>

                            </div>
                        );
                    })}

                </div>

                {/* Recent Applications */}
                <div className="mt-10 bg-white border border-amber-200 shadow-sm rounded-2xl p-6">

                    <div className="flex justify-between items-center mb-6">

                        <h3 className="text-lg font-semibold">
                            Recent Applications
                        </h3>

                        <button
                            onClick={() => navigate("/applications")}
                            className="text-amber-700 text-sm font-medium"
                        >
                            View All
                        </button>

                    </div>

                    {applications.length === 0 ? (
                        <div className="text-center py-12">
                            <BriefcaseBusiness
                                size={40}
                                className="mx-auto text-amber-400 mb-4"
                            />

                            <p className="text-slate-500">
                                No applications found.
                            </p>

                            <p className="text-slate-500 text-sm mt-2">
                                Start by adding your first job application.
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {applications.slice(0, 5).map((app) => (
                                <div
                                    key={app.id}
                                    className="flex justify-between items-center border-b border-amber-100 pb-4"
                                >
                                    <div>
                                        <h4 className="font-semibold">{app.companyName}</h4>
                                        <p className="text-sm text-slate-500">{app.jobTitle}</p>
                                    </div>

                                    <span className="text-sm text-amber-800 bg-amber-100 px-3 py-1 rounded-lg">
                                        {app.status}
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

            </main>
        </div>
    );
}

export default Dashboard;