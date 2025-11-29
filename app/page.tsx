"use client";

import { ArrowDown, ArrowUp, Sparkles, Wallet, Home as HomeIcon } from "lucide-react";
import { useEffect, useState } from "react";

export default function Home() {
    const [aiMessage, setAiMessage] = useState("Verileriniz analiz ediliyor...");

    useEffect(() => {
        async function fetchAiAdvice() {
            try {
                const response = await fetch("/api/chat", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ messages: [] }), // Send empty history to trigger system prompt
                });
                const data = await response.json();
                if (data.result) {
                    setAiMessage(data.result);
                }
            } catch (error) {
                console.error("AI Fetch Error:", error);
                setAiMessage("Bağlantı hatası. Lütfen daha sonra tekrar deneyin.");
            }
        }

        fetchAiAdvice();
    }, []);

    return (
        <div className="p-6 pb-24 space-y-8">
            {/* Header / AI Assistant */}
            <header className="flex flex-col items-center space-y-6 pt-8">
                <div className="relative">
                    <div className="bg-card/50 backdrop-blur-md border border-white/10 p-4 rounded-2xl rounded-tl-none max-w-xs text-center shadow-xl">
                        <div className="flex items-center gap-2 mb-2 text-accent font-semibold text-sm">
                            <Sparkles size={16} />
                            <span>AI Asistanım</span>
                        </div>
                        <p className="text-sm text-gray-300">
                            {aiMessage}
                        </p>
                    </div>
                    <div className="absolute -left-2 -top-2 w-8 h-8 bg-accent/20 rounded-full blur-lg" />
                </div>

                <div className="text-center">
                    <h2 className="text-5xl font-bold tracking-tight bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                        ₺75.250<span className="text-2xl text-gray-500">.50</span>
                    </h2>
                    <p className="text-gray-400 mt-2 text-sm uppercase tracking-widest">Toplam Bakiye</p>
                </div>
            </header>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-4">
                <button className="bg-primary/10 hover:bg-primary/20 border border-primary/20 p-4 rounded-2xl flex flex-col items-center gap-2 transition-colors group">
                    <div className="bg-primary/20 p-3 rounded-full group-hover:scale-110 transition-transform">
                        <ArrowUp className="text-primary" size={24} />
                    </div>
                    <span className="text-primary font-medium">Gelir</span>
                    <span className="text-xs text-gray-400">₺12.500</span>
                </button>

                <button className="bg-secondary/10 hover:bg-secondary/20 border border-secondary/20 p-4 rounded-2xl flex flex-col items-center gap-2 transition-colors group">
                    <div className="bg-secondary/20 p-3 rounded-full group-hover:scale-110 transition-transform">
                        <ArrowDown className="text-secondary" size={24} />
                    </div>
                    <span className="text-secondary font-medium">Gider</span>
                    <span className="text-xs text-gray-400">₺5.000</span>
                </button>
            </div>

            {/* Recent Transactions */}
            <div className="space-y-4">
                <div className="flex justify-between items-center">
                    <h3 className="font-semibold text-lg">Son İşlemler</h3>
                    <button className="text-xs text-gray-400 hover:text-white">Tümü</button>
                </div>

                <div className="space-y-3">
                    {[
                        { title: "Maaş Hesaba Yattı", amount: 10000, type: "income", icon: Wallet },
                        { title: "Kira", amount: 3500, type: "expense", icon: HomeIcon },
                        { title: "Market Alışverişi", amount: 750, type: "expense", icon: Wallet },
                        { title: "Ek Gelir - Freelance", amount: 2500, type: "income", icon: Sparkles },
                    ].map((item, i) => (
                        <div key={i} className="bg-card p-4 rounded-xl flex items-center justify-between border border-white/5 hover:border-white/10 transition-colors">
                            <div className="flex items-center gap-4">
                                <div className={`p-3 rounded-full ${item.type === 'income' ? 'bg-primary/10 text-primary' : 'bg-secondary/10 text-secondary'}`}>
                                    <item.icon size={20} />
                                </div>
                                <div>
                                    <p className="font-medium text-sm">{item.title}</p>
                                    <p className="text-xs text-gray-500">Bugün</p>
                                </div>
                            </div>
                            <span className={`font-semibold ${item.type === 'income' ? 'text-primary' : 'text-secondary'}`}>
                                {item.type === 'income' ? '+' : '-'} ₺{item.amount.toLocaleString()}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
