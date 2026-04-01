import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Clock, AlertOctagon, Calendar, CheckCircle } from 'lucide-react';
import clsx from 'clsx';
import { motion } from 'framer-motion';

const SeverityBadge = ({ level }) => {
    const levelMap = {
        '-': 'Healthy',
        'I': 'Very Low',
        'II': 'Low',
        'III': 'Moderate',
        'IV': 'High',
        'V': 'Very High'
    };
    
    const colors = {
        'Healthy': 'bg-green-100 text-green-800',
        'Very Low': 'bg-green-50 text-green-700',
        'Low': 'bg-yellow-50 text-yellow-700',
        'Moderate': 'bg-yellow-100 text-yellow-800',
        'High': 'bg-orange-100 text-orange-800',
        'Very High': 'bg-red-100 text-red-800',
        'Unknown': 'bg-gray-100 text-gray-800'
    };
    
    const mappedLevel = levelMap[level] || 'Unknown';
    const defaultColor = colors['Unknown'];

    return (
        <span className={clsx("px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase", colors[mappedLevel] || defaultColor)}>
            {mappedLevel} SEVERITY
        </span>
    );
};

export default function HistoryList({ session }) {
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (session?.user?.id) {
            fetchHistory();
        }
    }, [session]);

    const fetchHistory = async () => {
        try {
            setLoading(true);
            const { data, error } = await supabase
                .from('prediction_history')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) throw error;
            setHistory(data || []);
        } catch (err) {
            console.error(err);
            setError("Failed to load prediction history.");
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center py-20">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-agri-green-600"></div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="bg-red-50 text-red-700 p-4 rounded-lg flex items-center">
                <AlertOctagon className="h-5 w-5 mr-2" />
                {error}
            </div>
        );
    }

    if (history.length === 0) {
        return (
            <div className="text-center py-20 bg-white rounded-2xl border border-gray-100 shadow-sm">
                <Clock className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-800">No History Yet</h3>
                <p className="text-gray-500 mt-2">Your past predictions will appear here once you analyze an image.</p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900 flex items-center">
                <Clock className="h-6 w-6 mr-2 text-agri-green-600" />
                Your Analysis History
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {history.map((item, index) => (
                    <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        key={item.id} 
                        className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 overflow-hidden"
                    >
                        {/* Image Header */}
                        <div className="h-40 bg-gray-900 relative flex items-center justify-center overflow-hidden">
                            {item.heatmap_base64 && !item.heatmap_base64.startsWith('mock') ? (
                                <img 
                                    src={`data:image/png;base64,${item.heatmap_base64}`} 
                                    alt="Grad-CAM Heatmap" 
                                    className="w-full h-full object-cover opacity-80"
                                />
                            ) : (
                                <Leaf className="h-12 w-12 text-gray-700" />
                            )}
                            <div className="absolute top-3 right-3">
                                {item.is_healthy ? (
                                    <span className="bg-green-500 text-white px-2 py-1 rounded text-xs font-bold flex items-center shadow-sm">
                                        <CheckCircle className="w-3 h-3 mr-1" /> Healthy
                                    </span>
                                ) : (
                                    <span className="bg-red-500 text-white px-2 py-1 rounded text-xs font-bold flex items-center shadow-sm">
                                        <AlertOctagon className="w-3 h-3 mr-1" /> Diseased
                                    </span>
                                )}
                            </div>
                        </div>

                        {/* Content */}
                        <div className="p-5">
                            <h3 className="text-lg font-bold text-gray-900 mb-1 capitalize">
                                {item.disease_category.replace(/_/g, ' ')}
                            </h3>
                            
                            <div className="flex items-center text-xs text-gray-500 mb-4">
                                <Calendar className="h-3.5 w-3.5 mr-1" />
                                {new Date(item.created_at).toLocaleDateString(undefined, {
                                    year: 'numeric', month: 'short', day: 'numeric',
                                    hour: '2-digit', minute: '2-digit'
                                })}
                            </div>

                            <div className="space-y-3">
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-gray-600">Confidence:</span>
                                    <span className="font-semibold text-gray-900">{Math.round(item.confidence_score)}%</span>
                                </div>
                                
                                {!item.is_healthy && (
                                    <>
                                        <div className="flex justify-between items-center text-sm">
                                            <span className="text-gray-600">Intensity:</span>
                                            <span className="font-semibold text-gray-900">{item.disease_intensity_percent}% affected</span>
                                        </div>
                                        <div className="pt-2 border-t border-gray-100 flex justify-between items-center">
                                            <span className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Severity</span>
                                            <SeverityBadge level={item.severity_level || '-'} />
                                        </div>
                                    </>
                                )}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}

// Ensure Leaf icon is imported up top for fallback
import { Leaf } from 'lucide-react';
