"use client";

import { Home, PieChart, PlusCircle, User } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function BottomNav() {
    const pathname = usePathname();

    const isActive = (path: string) => pathname === path;

    return (
        <div className="fixed bottom-0 left-0 right-0 z-50 flex justify-center pointer-events-none">
            <div className="w-full max-w-md bg-card border-t border-gray-800 p-4 pb-6 pointer-events-auto shadow-2xl">
                <div className="flex justify-around items-center">
                    <Link href="/" className={`flex flex-col items-center gap-1 ${isActive("/") ? "text-accent" : "text-gray-400"}`}>
                        <Home size={24} />
                        <span className="text-xs">Ana Ekran</span>
                    </Link>

                    <Link href="/raporlar" className={`flex flex-col items-center gap-1 ${isActive("/raporlar") ? "text-accent" : "text-gray-400"}`}>
                        <PieChart size={24} />
                        <span className="text-xs">Raporlar</span>
                    </Link>

                    <button className="bg-accent text-white p-3 rounded-full -mt-8 shadow-lg shadow-accent/20 hover:scale-105 transition-transform">
                        <PlusCircle size={32} />
                    </button>

                    <Link href="/profil" className={`flex flex-col items-center gap-1 ${isActive("/profil") ? "text-accent" : "text-gray-400"}`}>
                        <User size={24} />
                        <span className="text-xs">Profil</span>
                    </Link>
                </div>
            </div>
        </div>
    );
}
