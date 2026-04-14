'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api';

const statusColors = {
    RECEIVED:   'bg-blue-100 text-blue-700',
    VERIFIED:   'bg-purple-100 text-purple-700',
    SOURCING:   'bg-yellow-100 text-yellow-700',
    FOUND:      'bg-green-100 text-green-700',
    QUOTED:     'bg-orange-100 text-orange-700',
    CONFIRMED:  'bg-teal-100 text-teal-700',
    DISPATCHED: 'bg-indigo-100 text-indigo-700',
    DELIVERED:  'bg-green-200 text-green-800',
    CANCELLED:  'bg-red-100 text-red-700',
};

const statusSteps = [
    'RECEIVED', 'VERIFIED', 'SOURCING',
    'FOUND', 'QUOTED', 'CONFIRMED',
    'DISPATCHED', 'DELIVERED'
];

export default function TrackPage() {
    const [trackingId, setTrackingId] = useState('');
    const [searchId, setSearchId] = useState('');

    const { data: request, isLoading, isError } = useQuery({
        queryKey: ['track', searchId],
        queryFn: async () => {
            const res = await api.get('/api/requests/track/' + searchId);
            return res.data.data;
        },
        enabled: !!searchId,
        retry: false,
    });

    const handleTrack = (e) => {
        e.preventDefault();
        setSearchId(trackingId.trim().toUpperCase());
    };

    const currentStep = request ? statusSteps.indexOf(request.status) : -1;

    return (
        <div className="min-h-screen bg-slate-50">
            <nav className="bg-white border-b border-slate-100 px-4 py-3 flex items-center justify-between">
                <a href="/" className="text-lg font-bold text-orange-600">CosmoMoto</a>
                <a href="/request" className="text-sm bg-orange-600 text-white px-3 py-1.5 rounded-lg hover:bg-orange-700">
                    Request part
                </a>
            </nav>

            <div className="max-w-lg mx-auto px-4 py-8">
                <div className="mb-6">
                    <h1 className="text-xl font-bold text-slate-800">Track your request</h1>
                    <p className="text-sm text-slate-500 mt-1">
                        Enter your tracking ID to see the latest status.
                    </p>
                </div>

                <form onSubmit={handleTrack} className="flex gap-2 mb-6">
                    <input
                        value={trackingId}
                        onChange={e => setTrackingId(e.target.value)}
                        placeholder="e.g. CMR-260414010423"
                        required
                        className="flex-1 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 font-mono"
                    />
                    <button
                        type="submit"
                        className="bg-orange-600 text-white px-5 py-3 rounded-xl text-sm font-semibold hover:bg-orange-700 transition-colors"
                    >
                        Track
                    </button>
                </form>

                {isLoading && (
                    <div className="text-center py-10 text-slate-400">
                        <p className="text-sm">Looking up your request...</p>
                    </div>
                )}

                {isError && (
                    <div className="bg-red-50 border border-red-200 rounded-2xl p-5 text-center">
                        <p className="text-sm font-medium text-red-700 mb-1">Request not found</p>
                        <p className="text-xs text-red-500">
                            Check your tracking ID and try again.
                        </p>
                    </div>
                )}

                {request && (
                    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">

                        <div className="bg-orange-600 px-5 py-4">
                            <div className="flex items-center justify-between">
                                <p className="text-orange-100 text-xs">Tracking ID</p>
                                <span className={'text-xs px-2 py-1 rounded-full font-medium ' + (statusColors[request.status] || 'bg-slate-100 text-slate-700')}>
                                    {request.status}
                                </span>
                            </div>
                            <p className="text-white font-bold text-lg font-mono mt-1">
                                {request.trackingId}
                            </p>
                        </div>

                        <div className="p-5">
                            <div className="mb-5">
                                <p className="text-xs text-slate-400 mb-1">Part requested</p>
                                <p className="text-sm font-semibold text-slate-800">{request.partName}</p>
                                <p className="text-xs text-slate-500 mt-0.5">
                                    {request.vehicleMake} {request.vehicleModel} {request.vehicleYear}
                                    {request.vehicleVariant && ' - ' + request.vehicleVariant}
                                </p>
                            </div>

                            {request.adminNote && (
                                <div className="bg-slate-50 rounded-xl p-3 mb-5">
                                    <p className="text-xs text-slate-400 mb-1">Note from CosmoMoto</p>
                                    <p className="text-sm text-slate-700">{request.adminNote}</p>
                                </div>
                            )}

                            {request.quotedPrice && (
                                <div className="bg-orange-50 border border-orange-200 rounded-xl p-3 mb-5">
                                    <p className="text-xs text-orange-600 mb-1">Quoted price</p>
                                    <p className="text-xl font-bold text-orange-700">
                                        {String.fromCodePoint(0x09F3)}{request.quotedPrice?.toLocaleString()}
                                    </p>
                                </div>
                            )}

                            <div>
                                <p className="text-xs text-slate-400 mb-3">Progress</p>
                                <div className="space-y-2">
                                    {statusSteps.map((step, index) => (
                                        <div key={step} className="flex items-center gap-3">
                                            <div className={
                                                'w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ' +
                                                (index < currentStep
                                                    ? 'bg-green-500 text-white'
                                                    : index === currentStep
                                                    ? 'bg-orange-600 text-white'
                                                    : 'bg-slate-100 text-slate-400')
                                            }>
                                                {index < currentStep ? '✓' : index + 1}
                                            </div>
                                            <p className={
                                                'text-xs ' +
                                                (index === currentStep
                                                    ? 'font-semibold text-slate-800'
                                                    : index < currentStep
                                                    ? 'text-slate-400 line-through'
                                                    : 'text-slate-400')
                                            }>
                                                {step.charAt(0) + step.slice(1).toLowerCase()}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}