"use client"
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, X, Mail, Phone, ShieldCheck, Calendar } from 'lucide-react';

interface AccountDetailsModalProps {
    isOpen: boolean;
    onClose: () => void;
    userData: {
        fullName?: string;
        email?: string;
        phoneNumber?: string;
        plan?: string;
        createdAt?: string;
    } | null;
}

export default function AccountDetailsModal({ isOpen, onClose, userData }: AccountDetailsModalProps) {
    if (!isOpen) return null;

    const details = [
        { icon: <User size={20} />, label: 'Full Name', value: userData?.fullName || 'Not provided' },
        { icon: <Mail size={20} />, label: 'Email Address', value: userData?.email || 'Not provided' },
        { icon: <Phone size={20} />, label: 'Phone Number', value: userData?.phoneNumber || 'Not provided' },
        { icon: <ShieldCheck size={20} />, label: 'Membership Plan', value: userData?.plan || 'AURA Peak Member', highlight: true },
        { icon: <Calendar size={20} />, label: 'Member Since', value: userData?.createdAt ? new Date(userData.createdAt).toLocaleDateString() : 'N/A' },
    ];

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 20 }}
                    className="card-glow-border relative w-full max-w-lg bg-[#1a1a1a] border border-white/10 rounded-[30px] p-8 shadow-2xl overflow-hidden"
                >
                    {/* Make border always visible for modal */}
                    <style jsx>{`
                        .card-glow-border::before {
                            opacity: 1 !important;
                            animation: rotate-border 4s linear infinite !important;
                        }
                    `}</style>

                    <div className="relative z-10">
                        <button
                            onClick={onClose}
                            className="absolute top-0 right-0 text-white/50 hover:text-white transition-colors"
                        >
                            <X size={24} />
                        </button>

                        <div className="mb-8">
                            <h2 className="text-3xl font-bold mb-2 font-[family-name:var(--font-heading)]">
                                Account <span className="text-[var(--color-accent)]">Details</span>
                            </h2>
                            <p className="text-white/50">Your personal AURA profile information.</p>
                        </div>

                        <div className="space-y-6">
                            {details.map((detail, index) => (
                                <div key={index} className="flex items-start gap-4">
                                    <div className={`p-3 rounded-xl bg-white/5 ${detail.highlight ? 'text-[var(--color-accent)]' : 'text-white/50'}`}>
                                        {detail.icon}
                                    </div>
                                    <div className="flex-1 border-b border-white/5 pb-4">
                                        <p className="text-xs font-bold uppercase tracking-widest text-white/30 mb-1">{detail.label}</p>
                                        <p className={`text-lg font-medium ${detail.highlight ? 'text-[var(--color-accent)]' : 'text-white/90'}`}>
                                            {detail.value}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <button
                            onClick={onClose}
                            className="w-full mt-8 py-4 bg-white/5 text-white/70 rounded-2xl font-bold uppercase tracking-wider hover:bg-white/10 transition-all border border-white/10"
                        >
                            Close
                        </button>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
}
