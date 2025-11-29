import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import BottomNav from "@/components/BottomNav";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
    title: "AI Bütçe Asistanı",
    description: "Yapay zeka destekli kişisel finans yönetimi.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="tr">
            <body className={`${inter.variable} bg-black text-foreground antialiased`}>
                <main className="min-h-screen relative flex justify-center">
                    {/* Background Glow Effects (Global) */}
                    <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
                        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[100px]" />
                        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/10 rounded-full blur-[100px]" />
                    </div>

                    {/* Mobile Container */}
                    <div className="w-full max-w-md bg-background min-h-screen relative shadow-2xl border-x border-white/5 pb-24">
                        {children}
                    </div>
                </main>
                <BottomNav />
            </body>
        </html>
    );
}
