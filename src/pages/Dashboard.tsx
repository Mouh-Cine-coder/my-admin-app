import Navbar from "../components/NavBar";
import SideBar from "../components/SideBar";
import Footer from "../components/Footer";
import { useAuth } from "../context/AuthContext";
import { useEffect, useState } from "react";
import { getUserCount, getDomainCount } from "../api/auth";
import UsersDomainsChart from "../charts/UsersDomainCharts";

export default function Dashboard() {
    const { user, logout, isSuperAdmin } = useAuth();
    const [userCount, setUserCount] = useState<number | null>(null);
    const [domainCount, setDomainCount] = useState<number | null>(null);

    useEffect(() => {
        const fetchCounts = async () => {
            try {
                const [users, domains] = await Promise.all([
                    getUserCount(),
                    getDomainCount(),
                ]);
                setUserCount(users);
                setDomainCount(domains);
            } catch (err) {
                console.error("Error fetching counts", err);
            }
        };
        fetchCounts();
    }, []);

    if (!user) return null;

    return (
        <div className="flex h-screen bg-gray-100">
            <SideBar />
            <div className="flex flex-col flex-1">
                <Navbar />
                {isSuperAdmin() && (
                    <main className="flex-1 p-8 space-y-6">
                        <h1 className="text-2xl font-bold text-gray-800">
                            Welcome, {user?.name ?? "User"}
                        </h1>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="p-6 bg-white border border-gray-200 rounded-xl shadow hover:shadow-md transition">
                                <h2 className="text-lg font-semibold text-gray-600">
                                    Users
                                </h2>
                                <p className="text-4xl font-bold text-blue-600 mt-2">
                                    {userCount ?? "..."}
                                </p>
                            </div>

                            <div className="p-6 bg-white border border-gray-200 rounded-xl shadow hover:shadow-md transition">
                                <h2 className="text-lg font-semibold text-gray-600">
                                    Domains
                                </h2>
                                <p className="text-4xl font-bold text-green-600 mt-2">
                                    {domainCount ?? "..."}
                                </p>
                            </div>
                        </div>
                        
                        <UsersDomainsChart
                            users={userCount ?? 0}
                            domains={domainCount ?? 0}
                        />

                        <button
                            onClick={logout}
                            className="mt-6 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                        >
                            Logout
                        </button>
                    </main>
                )}

                <Footer />
            </div>
        </div>
    );
}
