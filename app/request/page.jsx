'use client';

import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import api from '@/lib/api';

export default function RequestPage() {
    const [form, setForm] = useState({
        vehicleMake: '',
        vehicleModel: '',
        vehicleYear: '',
        vehicleVariant: '',
        partName: '',
        partDescription: '',
        whatsappNumber: '',
        budgetNote: '',
        urgent: false,
        photoUrl: '',
    });
    const [submitted, setSubmitted] = useState(null);

    const mutation = useMutation({
        mutationFn: async (data) => {
            const res = await api.post('/api/requests', data);
            return res.data;
        },
        onSuccess: (data) => {
            setSubmitted(data.data);
        }
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        mutation.mutate({
            ...form,
            vehicleYear: parseInt(form.vehicleYear),
            photoUrl: form.photoUrl || null,
            vehicleVariant: form.vehicleVariant || null,
            budgetNote: form.budgetNote || null,
        });
    };

    const set = (field, value) => setForm(prev => ({ ...prev, [field]: value }));

    if (submitted) {
        return (
            <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
                <div className="bg-white rounded-2xl border border-slate-200 p-8 max-w-md w-full text-center">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-2xl">✓</span>
                    </div>
                    <h1 className="text-xl font-bold text-slate-800 mb-2">Request submitted!</h1>
                    <p className="text-sm text-slate-500 mb-4">
                        We will contact you on WhatsApp within 24 hours.
                    </p>
                    <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 mb-6">
                        <p className="text-xs text-orange-600 mb-1">Your tracking ID</p>
                        <p className="text-2xl font-bold text-orange-700 font-mono">
                            {submitted.trackingId}
                        </p>
                        <p className="text-xs text-orange-500 mt-1">
                            Save this ID to track your request
                        </p>
                    </div>
                    <div className="flex gap-3">
                        
                           <a href={'/track?id=' + submitted.trackingId}
                            className="flex-1 bg-orange-600 text-white py-2.5 rounded-xl text-sm font-semibold hover:bg-orange-700 transition-colors"
                       >
                            Track request
                        </a>
                        
                             <a href="/"
                            className="flex-1 border border-slate-200 text-slate-600 py-2.5 rounded-xl text-sm hover:bg-slate-50 transition-colors"
                       >
                            Go home
                        </a>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50">
            <nav className="bg-white border-b border-slate-100 px-4 py-3 flex items-center justify-between">
                <a href="/" className="text-lg font-bold text-orange-600">CosmoMoto</a>
                <a href="/track" className="text-sm text-slate-600 hover:text-orange-600">
                    Track request
                </a>
            </nav>

            <div className="max-w-lg mx-auto px-4 py-8">
                <div className="mb-6">
                    <h1 className="text-xl font-bold text-slate-800">Request a part</h1>
                    <p className="text-sm text-slate-500 mt-1">
                        Cannot find your part? Tell us what you need and we will source it within 24 hours.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">

                    <div className="bg-white rounded-2xl border border-slate-200 p-5">
                        <p className="text-sm font-semibold text-slate-700 mb-3">Your vehicle</p>

                        <div className="grid grid-cols-2 gap-3 mb-3">
                            <div>
                                <label className="block text-xs font-medium text-slate-600 mb-1">Make</label>
                                <input
                                    value={form.vehicleMake}
                                    onChange={e => set('vehicleMake', e.target.value)}
                                    placeholder="e.g. Toyota"
                                    required
                                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-slate-600 mb-1">Model</label>
                                <input
                                    value={form.vehicleModel}
                                    onChange={e => set('vehicleModel', e.target.value)}
                                    placeholder="e.g. Corona"
                                    required
                                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <label className="block text-xs font-medium text-slate-600 mb-1">Year</label>
                                <input
                                    type="number"
                                    value={form.vehicleYear}
                                    onChange={e => set('vehicleYear', e.target.value)}
                                    placeholder="e.g. 1993"
                                    required
                                    min="1980"
                                    max="2026"
                                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-slate-600 mb-1">Variant (optional)</label>
                                <input
                                    value={form.vehicleVariant}
                                    onChange={e => set('vehicleVariant', e.target.value)}
                                    placeholder="e.g. GL, EX"
                                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl border border-slate-200 p-5">
                        <p className="text-sm font-semibold text-slate-700 mb-3">Part details</p>

                        <div className="mb-3">
                            <label className="block text-xs font-medium text-slate-600 mb-1">Part name</label>
                            <input
                                value={form.partName}
                                onChange={e => set('partName', e.target.value)}
                                placeholder="e.g. Brake drum, Clutch plate"
                                required
                                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                            />
                        </div>

                        <div className="mb-3">
                            <label className="block text-xs font-medium text-slate-600 mb-1">Description (optional)</label>
                            <textarea
                                value={form.partDescription}
                                onChange={e => set('partDescription', e.target.value)}
                                placeholder="Any extra details about the part..."
                                rows={2}
                                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 resize-none"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-medium text-slate-600 mb-1">Photo URL (optional)</label>
                            <input
                                value={form.photoUrl}
                                onChange={e => set('photoUrl', e.target.value)}
                                placeholder="Paste image link of old part..."
                                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                            />
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl border border-slate-200 p-5">
                        <p className="text-sm font-semibold text-slate-700 mb-3">Contact</p>

                        <div className="mb-3">
                            <label className="block text-xs font-medium text-slate-600 mb-1">WhatsApp number</label>
                            <input
                                value={form.whatsappNumber}
                                onChange={e => set('whatsappNumber', e.target.value)}
                                placeholder="01700000000"
                                required
                                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                            />
                        </div>

                        <div className="mb-3">
                            <label className="block text-xs font-medium text-slate-600 mb-1">Budget (optional)</label>
                            <input
                                value={form.budgetNote}
                                onChange={e => set('budgetNote', e.target.value)}
                                placeholder="e.g. Under 2000 taka"
                                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                            />
                        </div>

                        <label className="flex items-center gap-2 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={form.urgent}
                                onChange={e => set('urgent', e.target.checked)}
                                className="w-4 h-4 accent-orange-600"
                            />
                            <span className="text-sm text-slate-600">This is urgent</span>
                        </label>
                    </div>

                    {mutation.isError && (
                        <div className="bg-red-50 text-red-600 text-sm px-4 py-3 rounded-xl">
                            Something went wrong. Please check your details and try again.
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={mutation.isPending}
                        className="w-full bg-orange-600 text-white py-3.5 rounded-xl text-sm font-semibold hover:bg-orange-700 disabled:opacity-50 transition-colors"
                    >
                        {mutation.isPending ? 'Submitting...' : 'Submit request'}
                    </button>
                </form>
            </div>
        </div>
    );
}