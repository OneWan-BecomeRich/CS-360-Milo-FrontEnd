"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { DarkModeToggle } from "@/components/ui/Darkmode/DarkModeToggle";

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-100 to-gray-50 dark:from-gray-900 dark:to-gray-800">
            {/* Navigation */}
            <nav className="bg-gray-100 dark:bg-gray-900 shadow-sm">
                <div className="container mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-center">
                    <div className="text-2xl font-bold text-orange-500">Milo</div>
                    <div className="flex flex-wrap justify-center gap-2 sm:gap-4">
                        <Button variant="ghost" className="text-sm">
                            <Link href="/" className="text-sm hover:underline">Home</Link>
                        </Button>
                        <Button variant="ghost" className="text-sm">
                            <Link href="/features" className="text-sm hover:underline">Features</Link>
                        </Button>
                        <Button variant="ghost" className="text-sm">
                            <Link href="/pricing" className="text-sm hover:underline">Pricing</Link>
                        </Button>
                        <Button variant="ghost" className="text-sm">
                            <Link href="/about" className="text-sm hover:underline">About</Link>
                        </Button>
                        <DarkModeToggle />
                        <Link href="/login" className="text-sm border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground rounded-lg px-3 py-2">
                            Log In
                        </Link>
                        
                        <Link href="/register" className="text-sm border border-input bg-[#F4C430] shadow-sm hover:bg-accent hover:text-accent-foreground rounded-lg px-3 py-2">
                            Sign up
                        </Link>
                    </div>
                </div>
            </nav>

            {/* About Section */}
            <section className="container mx-auto px-4 py-12 sm:py-20 text-center">
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
                    About Milo Financial Technologies
                </h1>
                <p className="text-lg sm:text-xl text-gray-700 dark:text-white mt-4 max-w-2xl mx-auto">
                    Milo is designed to provide plug-and-play simplicity, making financial management effortless for small and medium-sized businesses (SMBs). With personalized insights, our platform helps business owners make smarter, data-driven decisions.
                </p>
            </section>

            {/* Our Mission */}
            <section className="container mx-auto px-4 py-12 sm:py-20">
                <h2 className="text-2xl sm:text-3xl font-bold text-center mb-6 text-gray-900 dark:text-white">Our Mission</h2>
                <p className="text-lg text-gray-700 dark:text-white text-center max-w-3xl mx-auto">
                    Milo empowers SMBs by centralizing data from popular platforms, offering real-time alerts, and delivering clear, actionable recommendations to optimize business performance.
                </p>
            </section>

            {/* How It Works */}
            <section className="container mx-auto px-4 py-12 sm:py-20">
                <h2 className="text-2xl sm:text-3xl font-bold text-center mb-6 text-gray-900 dark:text-white">How We Achieve This</h2>
                <div className="grid sm:grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 text-center">
                    <Card className="border-2">
                        <CardContent className="pt-6">
                            <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">Web Application</h3>
                            <p className="text-gray-700 dark:text-white">
                                A centralized platform where SMBs can see and understand their business at a glance.
                            </p>
                        </CardContent>
                    </Card>
                    <Card className="border-2">
                        <CardContent className="pt-6">
                            <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">Connection</h3>
                            <p className="text-gray-700 dark:text-white">
                                Milo connects to popular business platforms, streamlining data into one place for better decision-making.
                            </p>
                        </CardContent>
                    </Card>
                    <Card className="border-2">
                        <CardContent className="pt-6">
                            <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">AI Agents</h3>
                            <p className="text-gray-700 dark:text-white">
                                Our hierarchical AI system simplifies complex business processes, providing real-time insights and automation.
                            </p>
                        </CardContent>
                    </Card>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-orange-400 text-white py-12 text-center">
                <p className="text-sm">© 2025 Milo Financial Technologies, Inc.</p>
            </footer>
        </div>
    );
}
