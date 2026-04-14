'use client';

import { useSearchParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { Suspense } from 'react';
import api from '@/lib/api';
import { Search } from 'lucide-react';

function PartsResults() {
    const searchParams = useSearchParams();
    const makeId = searchParams.get('makeId') || '';
    const modelId = searchParams.get('modelId') || '';
    const year = searchParams.get('year') || '';
    const condition = searchParams.get('condition') || '';

    const { data: parts, isLoading } = useQuery({
        queryKey: ['parts', makeId, modelId, year, condition],
        queryFn: async () => {
            const params = new URLSearchParams();
            if (makeId) params.append('makeId', makeId);
            if (modelId) params.append('modelId', modelId);
            if (year) params.append('year', year);
            if (condition) params.append('condition', condition);
            const res = await api.get('/api/parts/search?' + params.toString());
            return res.data.data;
        }
    });

    const conditionBadge = (c) => {
        if (c === 'GENUINE') return 'bg-green-100 text-green-700';
        if (c === 'OEM') return 'bg-blue-100 text-blue-700';
        return 'bg-amber-100 text-amber-700';
    };

    const buildFilterUrl = (c) => {
        const p = new URLSearchParams();
        if (makeId) p.append('makeId', makeId);
        if (modelId) p.append('modelId', modelId);
        if (year) p.append('year', year);
        if (c) p.append('condition', c);
        return '/parts?' + p.toString();
    };

    return (
        <div className="max-w-4xl mx-auto px-4 py-8">

            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-xl font-bold text-slate-800">Parts found</h1>
                    <p className="text-sm text-slate-500 mt-0.5">
                        {isLoading ? 'Searching...' : (parts?.length ?? 0) + ' results'}
                    </p>
                </div>
                <a href="/" className="text-sm text-orange-600 hover:underline">
                    Change vehicle
                </a>
            </div>

            <div className="flex gap-2 mb-6 flex-wrap">
                {['', 'GENUINE', 'OEM', 'USED'].map(c => (
                    <a
                        key={c}
                        href={buildFilterUrl(c)}
                        className={
                            condition === c
                                ? 'px-4 py-1.5 rounded-full text-xs font-medium border bg-orange-600 border-orange-600 text-white'
                                : 'px-4 py-1.5 rounded-full text-xs font-medium border border-slate-200 text-slate-600 hover:border-orange-400'
                        }
                    >
                        {c === '' ? 'All' : c === 'USED' ? 'Used / 2nd hand' : c}
                    </a>
                ))}
            </div>

            {isLoading && (
                <div className="text-center py-20 text-slate-400">
                    <Search size={40} className="mx-auto mb-3 opacity-30" />
                    <p className="text-sm">Searching parts...</p>
                </div>
            )}

            {!isLoading && parts?.length === 0 && (
                <div className="text-center py-20">
                    <Search size={40} className="mx-auto mb-3 text-slate-300" />
                    <p className="text-slate-600 font-medium mb-1">No parts found</p>
                    <p className="text-sm text-slate-400 mb-6">
                        We could not find parts for this vehicle in our catalog.
                    </p>
                    <a
                        href="/request"
                        className="bg-orange-600 text-white px-6 py-3 rounded-xl text-sm font-semibold hover:bg-orange-700 transition-colors"
                    >
                        Request this part
                    </a>
                </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {parts?.map(part => (
                    <div
                        key={part.id}
                        className="bg-white border border-slate-200 rounded-2xl overflow-hidden hover:border-orange-300 transition-all"
                    >
                        {part.imageUrl && (
                            <img
                                src={part.imageUrl}
                                alt={part.name}
                                onError={e => e.target.style.display = 'none'}
                                className="w-full h-40 object-cover"
                            />
                        )}
                        <div className="p-4">
                            <div className="flex items-start justify-between mb-1">
                                <p className="text-sm font-semibold text-slate-800">{part.name}</p>
                                <span className={'text-xs px-2 py-0.5 rounded-full font-medium ml-2 whitespace-nowrap ' + conditionBadge(part.condition)}>
                                    {part.condition}
                                </span>
                            </div>
                            {part.partNumber && (
                                <p className="text-xs text-slate-400 mb-2">#{part.partNumber}</p>
                            )}
                            {part.description && (
                                <p className="text-xs text-slate-500 mb-2">{part.description}</p>
                            )}
                            <p className="text-xl font-bold text-orange-600 mb-1">
                                {String.fromCodePoint(0x09F3)}{part.price?.toLocaleString()}
                            </p>
                            <div className="flex items-center justify-between mt-2">
                                <p className="text-xs text-slate-400">Stock: {part.stockQuantity}</p>
                                {part.compatibleFromYear && (
                                    <p className="text-xs text-slate-400">
                                        Fits: {part.compatibleFromYear} - {part.compatibleToYear}
                                    </p>
                                )}
                            </div>
                            <button className="w-full mt-3 bg-orange-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-orange-700 transition-colors">
                                Add to cart
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {!isLoading && parts && parts.length > 0 && (
                <div className="mt-8 bg-slate-50 rounded-2xl p-5 text-center">
                    <p className="text-sm font-medium text-slate-700 mb-1">
                        Cannot find the exact part you need?
                    </p>
                    <p className="text-xs text-slate-500 mb-3">
                        Submit a custom request and we will source it within 24 hours.
                    </p>
                    <a
                        href="/request"
                        className="bg-orange-600 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-orange-700 transition-colors"
                    >
                        Request a part
                    </a>
                </div>
            )}
        </div>
    );
}

export default function PartsPage() {
    return (
        <div className="min-h-screen bg-slate-50">
            <nav className="bg-white border-b border-slate-100 px-4 py-3 flex items-center justify-between">
                <a href="/" className="text-lg font-bold text-orange-600">CosmoMoto</a>
                <div className="flex gap-3">
                    <a href="/track" className="text-sm text-slate-600 hover:text-orange-600">
                        Track request
                    </a>
                    <a href="/request" className="text-sm bg-orange-600 text-white px-3 py-1.5 rounded-lg hover:bg-orange-700">
                        Request part
                    </a>
                </div>
            </nav>
            <Suspense fallback={<div className="text-center py-20 text-slate-400">Loading...</div>}>
                <PartsResults />
            </Suspense>
        </div>
    );
}