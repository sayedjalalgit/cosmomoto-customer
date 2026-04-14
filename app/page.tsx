'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import { Search, MessageCircle, Shield, RotateCcw, Truck } from 'lucide-react';

export default function HomePage() {
    const router = useRouter();
    const [selectedType, setSelectedType] = useState('CAR');
    const [selectedMakeId, setSelectedMakeId] = useState('');
    const [selectedEra, setSelectedEra] = useState('');
    const [selectedYear, setSelectedYear] = useState('');
    const [selectedModelId, setSelectedModelId] = useState('');

    const { data: eras } = useQuery({
        queryKey: ['eras'],
        queryFn: async () => {
            const res = await api.get('/api/vehicles/eras');
            return res.data.data;
        }
    });

    const { data: makes } = useQuery({
        queryKey: ['makes', selectedType],
        queryFn: async () => {
            const res = await api.get('/api/vehicles/makes?type=' + selectedType);
            return res.data.data;
        },
        enabled: !!selectedType
    });

    const { data: models } = useQuery({
        queryKey: ['models', selectedMakeId, selectedEra],
        queryFn: async () => {
            const res = await api.get('/api/vehicles/models?makeId=' + selectedMakeId + '&era=' + selectedEra);
            return res.data.data;
        },
        enabled: !!selectedMakeId && !!selectedEra
    });

    const eraObj = eras?.find((e: any) => e.key === selectedEra);
    const years = eraObj
        ? Array.from({ length: eraObj.toYear - eraObj.fromYear + 1 }, (_: any, i: number) => eraObj.toYear - i)
        : [];

    const handleSearch = () => {
        const params = new URLSearchParams();
        if (selectedMakeId) params.append('makeId', selectedMakeId);
        if (selectedModelId) params.append('modelId', selectedModelId);
        if (selectedYear) params.append('year', selectedYear);
        router.push('/parts?' + params.toString());
    };

    const handleTypeChange = (type: string) => {
        setSelectedType(type);
        setSelectedMakeId('');
        setSelectedEra('');
        setSelectedModelId('');
        setSelectedYear('');
    };

    return (
        <div className="min-h-screen bg-white">

            <nav className="bg-white border-b border-slate-100 px-4 py-3 flex items-center justify-between">
                <span className="text-lg font-bold text-orange-600">CosmoMoto</span>
                <div className="flex gap-3">
                    <a href="/track" className="text-sm text-slate-600 hover:text-orange-600">
                        Track request
                    </a>
                    <a href="/request" className="text-sm bg-orange-600 text-white px-3 py-1.5 rounded-lg hover:bg-orange-700">
                        Request part
                    </a>
                </div>
            </nav>

            <div className="bg-slate-900 text-white px-4 py-12">
                <div className="max-w-2xl mx-auto text-center">
                    <h1 className="text-3xl font-bold mb-2">
                        Find genuine parts for your car or bike
                    </h1>
                    <p className="text-slate-400 text-sm mb-8">
                        Bangladesh trusted auto parts platform from 1980 to present
                    </p>

                    <div className="grid grid-cols-2 gap-3 max-w-xs mx-auto mb-6">
                        {['CAR', 'BIKE'].map(type => (
                            <button
                                key={type}
                                onClick={() => handleTypeChange(type)}
                                className={selectedType === type
                                    ? 'py-3 rounded-xl text-sm font-semibold bg-orange-600 text-white'
                                    : 'py-3 rounded-xl text-sm font-semibold bg-slate-700 text-slate-300 hover:bg-slate-600'}
                            >
                                {type === 'CAR' ? 'Car parts' : 'Bike parts'}
                            </button>
                        ))}
                    </div>

                    <div className="bg-white rounded-2xl p-4 text-left">
                        <p className="text-xs font-medium text-slate-500 mb-2">Select your vehicle</p>
                        <div className="grid grid-cols-2 gap-2 mb-2">
                            <select
                                value={selectedMakeId}
                                onChange={e => {
                                    setSelectedMakeId(e.target.value);
                                    setSelectedEra('');
                                    setSelectedModelId('');
                                    setSelectedYear('');
                                }}
                                className="border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-orange-400"
                            >
                                <option value="">Select make</option>
                                {makes?.map((m: any) => (
                                    <option key={m.id} value={m.id}>{m.name}</option>
                                ))}
                            </select>

                            <select
                                value={selectedEra}
                                onChange={e => {
                                    setSelectedEra(e.target.value);
                                    setSelectedModelId('');
                                    setSelectedYear('');
                                }}
                                disabled={!selectedMakeId}
                                className="border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-orange-400 disabled:opacity-40"
                            >
                                <option value="">Select era</option>
                                {eras?.map((e: any) => (
                                    <option key={e.key} value={e.key}>{e.label}</option>
                                ))}
                            </select>
                        </div>

                        <div className="grid grid-cols-2 gap-2 mb-3">
                            <select
                                value={selectedYear}
                                onChange={e => setSelectedYear(e.target.value)}
                                disabled={!selectedEra}
                                className="border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-orange-400 disabled:opacity-40"
                            >
                                <option value="">Select year</option>
                                {years.map((y: any) => (
                                    <option key={y} value={y}>{y}</option>
                                ))}
                            </select>

                            <select
                                value={selectedModelId}
                                onChange={e => setSelectedModelId(e.target.value)}
                                disabled={!selectedMakeId || !selectedEra}
                                className="border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-orange-400 disabled:opacity-40"
                            >
                                <option value="">Select model</option>
                                {models?.map((m: any) => (
                                    <option key={m.id} value={m.id}>{m.name}</option>
                                ))}
                            </select>
                        </div>

                        <button
                            onClick={handleSearch}
                            disabled={!selectedMakeId}
                            className="w-full bg-orange-600 text-white py-3 rounded-xl text-sm font-semibold hover:bg-orange-700 disabled:opacity-40 transition-colors flex items-center justify-center gap-2"
                        >
                            <Search size={16} />
                            Find parts
                        </button>
                    </div>
                </div>
            </div>

            <div className="max-w-2xl mx-auto px-4 py-8">
                <div className="bg-orange-50 border border-orange-200 rounded-2xl p-5 flex items-center justify-between">
                    <div>
                        <p className="text-sm font-semibold text-orange-800 mb-1">Cannot find your vehicle?</p>
                        <p className="text-xs text-orange-600">Submit a request. We will source it within 24 hours.</p>
                    </div>
                    <a href="/request" className="bg-orange-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-orange-700 ml-4">
                        Request part
                    </a>
                </div>
            </div>

            <div className="max-w-2xl mx-auto px-4 pb-8">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {[
                        { icon: Shield, label: 'Genuine parts', sub: 'Brand certified' },
                        { icon: RotateCcw, label: '7-day return', sub: 'No questions asked' },
                        { icon: MessageCircle, label: 'WhatsApp updates', sub: 'Order tracking' },
                        { icon: Truck, label: 'Fast delivery', sub: 'Dhaka same day' },
                    ].map(({ icon: Icon, label, sub }) => (
                        <div key={label} className="bg-slate-50 rounded-xl p-4 text-center">
                            <Icon size={20} className="mx-auto mb-2 text-orange-600" />
                            <p className="text-xs font-semibold text-slate-800">{label}</p>
                            <p className="text-xs text-slate-500 mt-0.5">{sub}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="border-t border-slate-100 px-4 py-6 text-center">
                <p className="text-xs text-slate-400">2026 CosmoMoto Bangladesh Auto Parts Platform</p>
            </div>
        </div>
    );
}