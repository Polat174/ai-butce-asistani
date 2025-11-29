"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { motion } from "framer-motion";
import { Home } from "lucide-react";

const data = [
    { name: "Gıda", value: 25, color: "#10b981" }, // Primary
    { name: "Konut", value: 20, color: "#f43f5e" }, // Secondary
    { name: "Ulaşım", value: 10, color: "#0ea5e9" }, // Accent
    { name: "Eğlence", value: 15, color: "#f59e0b" }, // Amber
    { name: "Yatırım", value: 30, color: "#8b5cf6" }, // Violet
];

export default function ReportsPage() {
    return (
        <div className="p-6 pb-24 space-y-8">
            <header className="pt-8 text-center">
                <h2 className="text-gray-400 text-sm uppercase tracking-widest">Raporlar</h2>
                <h1 className="text-3xl font-bold mt-2 text-primary">Aylık Tasarruf</h1>
                <p className="text-4xl font-bold mt-2">₺7.500,00</p>
            </header>

            {/* Spending Categories Chart */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-card p-6 rounded-2xl border border-white/5"
            >
                <h3 className="font-semibold mb-6">Harcama Kategorileri</h3>
                <div className="h-[250px] w-full relative">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={data}
                                innerRadius={60}
                                outerRadius={80}
                                paddingAngle={5}
                                dataKey="value"
                                stroke="none"
                            >
                                {data.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                            </Pie>
                            <Tooltip
                                contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }}
                                itemStyle={{ color: '#fff' }}
                            />
                        </PieChart>
                    </ResponsiveContainer>
                    {/* Center Text */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="text-center">
                            <span className="text-2xl font-bold block">%65</span>
                            <span className="text-xs text-gray-400">Harcandı</span>
                        </div>
                    </div>
                </div>

                {/* Legend */}
                <div className="grid grid-cols-2 gap-3 mt-6">
                    {data.map((item, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm">
                            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                            <span className="text-gray-300">{item.name}</span>
                            <span className="ml-auto font-medium">{item.value}%</span>
                        </div>
                    ))}
                </div>
            </motion.div>

            {/* Savings Goal */}
            <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="bg-card p-6 rounded-2xl border border-white/5"
            >
                <h3 className="font-semibold mb-4 uppercase text-sm text-gray-400">Hedef Birikimi</h3>
                <div className="flex items-center gap-4 mb-4">
                    <div className="bg-primary/10 p-3 rounded-xl text-primary">
                        <Home size={24} />
                    </div>
                    <div>
                        <h4 className="font-bold">Hayalindeki Ev</h4>
                        <p className="text-xs text-gray-400">Hedefe kalan: 2 yıl</p>
                    </div>
                </div>

                <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                        <span>₺300.000</span>
                        <span className="text-gray-400">/ ₺500.000</span>
                    </div>
                    <div className="h-3 bg-gray-700 rounded-full overflow-hidden">
                        <div className="h-full bg-primary w-[60%] rounded-full" />
                    </div>
                    <p className="text-right text-xs text-primary font-bold mt-1">%60</p>
                </div>
            </motion.div>
        </div>
    );
}
