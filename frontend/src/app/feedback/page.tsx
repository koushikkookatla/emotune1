"use client";

import { GlassCard } from "@/components/ui/GlassCard";
import { Send, Zap, MessageSquare } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

export default function FeedbackPage() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const res = await fetch('/api/feedback', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            if (res.ok) {
                setSubmitted(true);
                setFormData({ name: '', email: '', message: '' }); // Reset form
            } else {
                console.error("Failed to send feedback");
            }
        } catch (error) {
            console.error("Error submitting form", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen pt-12 p-6 md:px-12 lg:px-24 mx-auto max-w-[1600px] relative pb-32 flex items-center justify-center">
            {/* Background elements */}
            <div className="absolute top-1/2 left-1/4 w-[30vw] h-[30vh] bg-purple-600/10 blur-[120px] rounded-full mix-blend-screen pointer-events-none -translate-y-1/2" />
            <div className="absolute top-1/2 right-1/4 w-[30vw] h-[30vh] bg-cyan-600/10 blur-[120px] rounded-full mix-blend-screen pointer-events-none -translate-y-1/2" />

            <div className="w-full max-w-2xl relative z-10">
                <div className="text-center mb-12">
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="inline-flex items-center justify-center p-4 rounded-full bg-cyan-500/10 border border-cyan-400/30 mb-6 shadow-[0_0_20px_rgba(0,240,255,0.2)]"
                    >
                        <MessageSquare className="w-8 h-8 text-cyan-400" />
                    </motion.div>
                    <h1 className="text-4xl font-bold tracking-widest text-white drop-shadow-md mb-2 uppercase">System Feedback</h1>
                    <p className="text-sm text-gray-400 tracking-[0.2em] uppercase">Transmit your thoughts</p>
                </div>

                <GlassCard className="p-8 md:p-12 relative overflow-hidden" glow="cyan">
                    {submitted ? (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-center py-12"
                        >
                            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-purple-500/20 border-2 border-purple-400/50 mb-6 shadow-[0_0_30px_rgba(176,38,255,0.3)]">
                                <Zap className="w-10 h-10 text-purple-400" />
                            </div>
                            <h2 className="text-2xl font-bold tracking-widest text-white mb-2 uppercase neon-text-purple">Transmission Received</h2>
                            <p className="text-gray-400 tracking-wider">Thank you for improving the Emotune network.</p>

                            <button
                                onClick={() => setSubmitted(false)}
                                className="mt-8 text-[10px] text-gray-500 hover:text-cyan-400 tracking-[0.2em] uppercase transition-colors"
                            >
                                Send another transmission
                            </button>
                        </motion.div>
                    ) : (
                        <motion.form
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            onSubmit={handleSubmit}
                            className="space-y-6"
                        >
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-[11px] text-gray-400 tracking-[0.15em] uppercase pl-1">Name / Callsign</label>
                                    <input
                                        required
                                        type="text"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        placeholder="SynthRider99"
                                        className="w-full bg-[rgba(20,20,30,0.4)] border border-cyan-500/20 focus:border-cyan-400 rounded-xl py-4 px-5 text-white placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-cyan-400/50 transition-all font-mono shadow-[inset_0_0_10px_rgba(0,100,150,0.1)]"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[11px] text-gray-400 tracking-[0.15em] uppercase pl-1">Email Address</label>
                                    <input
                                        required
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        placeholder="pilot@emotune.app"
                                        className="w-full bg-[rgba(20,20,30,0.4)] border border-cyan-500/20 focus:border-cyan-400 rounded-xl py-4 px-5 text-white placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-cyan-400/50 transition-all font-mono shadow-[inset_0_0_10px_rgba(0,100,150,0.1)]"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[11px] text-gray-400 tracking-[0.15em] uppercase pl-1">Transmission Log</label>
                                <textarea
                                    required
                                    rows={5}
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    placeholder="Report a bug, request a feature, or share your vibe..."
                                    className="w-full bg-[rgba(20,20,30,0.4)] border border-cyan-500/20 focus:border-cyan-400 rounded-xl py-4 px-5 text-white placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-cyan-400/50 transition-all font-mono resize-none shadow-[inset_0_0_10px_rgba(0,100,150,0.1)]"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 px-4 py-4 text-sm font-bold tracking-[0.2em] text-[#050510] shadow-[0_0_20px_rgba(0,240,255,0.4)] transition-all duration-300 transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed group"
                            >
                                {isSubmitting ? "TRANSMITTING..." : "SEND FEEDBACK"}
                                <Send className={`w-4 h-4 ${isSubmitting ? 'animate-pulse' : 'group-hover:translate-x-1 transition-transform'}`} />
                            </button>
                        </motion.form>
                    )}
                </GlassCard>
            </div>
        </div>
    );
}
