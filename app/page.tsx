"use client";

import {
  ArrowRight,
  BarChart3,
  Bell,
  Globe,
  Lock,
  MessageSquare,
  PieChart,
  Shield,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type React from "react";
import Link from "next/link";
import Image from "next/image";
import image from "@/public/image.jpg";
import { DarkModeToggle } from "@/components/ui/Darkmode/DarkModeToggle";
import { useEffect } from "react";

export default function MiloBankingStyle() {
  useEffect(() => {
    const isDarkMode = localStorage.getItem("darkMode") === "true";
    document.documentElement.classList.toggle("dark", isDarkMode);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white -300 -400 -50 to-white-200 dark:from-gray-900">
      {/* Navigation */}
      <nav className="bg-white-300 shadow-sm">
        <div className="container mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-center">
          <div className="text-2xl font-bold text-orange-500 -700 ">Milo</div>

          <div className="flex flex-wrap justify-center gap-2 sm:gap-4">
            <Button variant="ghost" className="text-sm">
              <Link href="/" className="text-sm hover:underline">
                Home
              </Link>
            </Button>
            <Button variant="ghost" className="text-sm">
              Features
            </Button>
            <Button variant="ghost" className="text-sm">
              Pricing
            </Button>
            <Button variant="ghost" className="text-sm">
              <Link href="/about" className="text-sm hover:underline">
                About
              </Link>
            </Button>
            <DarkModeToggle />
            <Link
              href="/login"
              className="text-sm border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground rounded-lg px-3 py-2"
            >
              Log In
            </Link>
            <Link
              href="/register"
              className="text-sm border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground rounded-lg px-3 py-2"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-12 sm:py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white">
              Secure Financial Management for Your Business
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 ">
              milo provides bank-grade security with intuitive tools to help
              your business thrive financially.
            </p>
            <Button
              size="lg"
              className="bg-orange-400 -700 hover:bg-black -300 -800 text-white"
            >
              Start Your Free Trial <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-2xl bg-white shadow-xl p-6">
              <Image
                src={image}
                width={1200}
                height={1200}
                alt="milo Dashboard Preview"
                className="w-full h-full object-cover rounded-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="bg-white dark:bg-gray-900 py-8 sm:py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-8">
            <div className="flex items-center">
              <Shield className="h-6 w-6 text-orange-500 700 mr-2" />
              <span className="text-sm font-medium">Bank-Grade Security</span>
            </div>
            <div className="flex items-center">
              <Lock className="h-6 w-6 text-orange-500 -700 mr-2" />
              <span className="text-sm font-medium">End-to-End Encryption</span>
            </div>
            <div className="flex items-center">
              <Globe className="h-6 w-6 text-orange-500 -700 mr-2" />
              <span className="text-sm font-medium">24/7 Global Support</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-4 py-12 sm:py-20">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8 sm:mb-12">
          Comprehensive Financial Tools
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          <FeatureCard
            icon={<PieChart className="h-8 w-8 text-orange-500 -700" />}
            title="Advanced Analytics"
            description="Gain deep insights into your financial performance"
          />
          <FeatureCard
            icon={<BarChart3 className="h-8 w-8 text-orange-500 -700" />}
            title="Cash Flow Management"
            description="Visualize and optimize your business cash flow"
          />
          <FeatureCard
            icon={<Bell className="h-8 w-8 text-orange-500 -700" />}
            title="Smart Alerts"
            description="Receive timely notifications on important financial events"
          />
          <FeatureCard
            icon={<Lock className="h-8 w-8 text-orange-500 -700" />}
            title="Secure Transactions"
            description="Conduct business with peace of mind"
          />
          <FeatureCard
            icon={<MessageSquare className="h-8 w-8 text-orange-500 -700" />}
            title="Expert Support"
            description="Access financial advisors when you need them"
          />
          <FeatureCard
            icon={<Shield className="h-8 w-8 text-orange-500 -700" />}
            title="Compliance Tools"
            description="Stay compliant with automated checks and balances"
          />
        </div>
      </section>

      {/* Dashboard Preview */}
      <section className="container mx-auto px-4 py-12 sm:py-20 text-center">
        <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">
          Your Financial Command Center
        </h2>
        <p className="text-lg sm:text-xl text-gray-600 mb-8 sm:mb-12 max-w-2xl mx-auto">
          Get a clear view of your business finances with our intuitive
          dashboard.
        </p>
        <div className="rounded-2xl bg-white shadow-2xl p-4 sm:p-6 max-w-5xl mx-auto">
          <img
            src="/placeholder.svg?height=600&width=1200"
            alt="milo Dashboard Interface"
            className="w-full rounded-xl"
          />
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-orange-400 -700 text-white py-12 sm:py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-8 sm:mb-12">
            Trusted by Businesses Worldwide
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="bg-orange-300-800 text-white">
                <CardContent className="pt-6">
                  <p className="mb-4">
                    &quot;milo has transformed how we manage our finances.
                    It&apos;s like having a CFO in your pocket.&quot;
                  </p>
                  <p className="font-semibold">- CEO, Tech Startup</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-12 sm:py-20">
        <div className="bg-gray-100 rounded-3xl p-8 sm:p-12 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">
            Ready to Optimize Your Business Finances?
          </h2>
          <p className="text-lg sm:text-xl mb-6 sm:mb-8 max-w-2xl mx-auto">
            Join thousands of businesses that trust milo for secure, intelligent
            financial management.
          </p>
          <Button
            size="lg"
            className="bg-orange-500 -700 hover:bg-black -800 text-white"
          >
            Start Your 30-Day Free Trial <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-orange-400 -900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <h1 className="text-lg font-semibold mb-4">Milo</h1>
              <p className="text-sm text-white -400">
                Secure, intelligent financial management for your business.
              </p>
            </div>
            <div>
              <h1 className="text-lg font-semibold mb-4">Product</h1>
              <ul className="space-y-2 text-sm text-white -400">
                <li>Features</li>
                <li>Pricing</li>
                <li>Security</li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-white -400">
                <li>About Us</li>
                <li>Careers</li>
                <li>Contact</li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-white -400">
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
                <li>Cookie Policy</li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-800 text-center text-sm text-white -400">
            © 2025 milo Financial Technologies, Inc. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <Card className="border-2">
      <CardContent className="pt-6">
        <div className="mb-4">{icon}</div>
        <h3 className="text-xl font-semibold mb-2">{title}</h3>
        <p className="text-gray-600">{description}</p>
      </CardContent>
    </Card>
  );
}
