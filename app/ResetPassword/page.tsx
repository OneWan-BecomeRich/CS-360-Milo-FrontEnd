"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function ResetPasswordForm() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-white p-4">
            <div className="w-full max-w-sm space-y-8">
                <div className="flex flex-col items-center space-y-2">
                    <div className="relative h-32 w-32">
                        <div className="absolute inset-0 rounded-full bg-[#F4C430]">
                            <div className="flex h-full items-center justify-center">
                                <span className="text-3xl font-serif text-white">MILO</span>
                            </div>
                        </div>
                    </div>
                    <h1 className="text-2xl font-semibold tracking-tight">Reset your Password</h1>
                    <p className="text-sm text-gray-500">
                        Please reset your Milo account password
                    </p>
                </div>
                <form className="space-y-6">
                    <div className="space-y-2">
                        <Label htmlFor="current-password">Current Password</Label>
                        <Input
                            id="current-password"
                            placeholder="Enter your current password"
                            type="password"
                            required
                            className="bg-gray-100"
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="reset-password">Reset Password</Label>
                        <Input
                            id="reset-password"
                            placeholder="Enter your new password"
                            type="password"
                            required
                            className="bg-gray-100"
                        />
                    </div>
                    <Button
                        className="w-full bg-[#F4C430] hover:bg-[#E4B420]"
                        type="submit"
                    >
                        Reset
                    </Button>
                </form>
            </div>
        </div>
    );
}