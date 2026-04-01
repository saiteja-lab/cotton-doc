import React from 'react';
import StaticFarmerGuide from './StaticFarmerGuide';
import { ShieldCheck, AlertOctagon, Activity, RefreshCcw } from 'lucide-react';
import clsx from 'clsx';

const SeverityBadge = ({ level }) => {
    // API provides '-', 'I', 'II', 'III', 'IV', 'V'
    const levelMap = {
        '-': 'Healthy',
        'I': 'Very Low',
        'II': 'Low',
        'III': 'Moderate',
        'IV': 'High',
        'V': 'Very High'
    };
    
    const colors = {
        'Healthy': 'bg-green-100 text-green-800 border-green-200',
        'Very Low': 'bg-green-50 text-green-700 border-green-100',
        'Low': 'bg-yellow-50 text-yellow-700 border-yellow-100',
        'Moderate': 'bg-yellow-100 text-yellow-800 border-yellow-200',
        'High': 'bg-orange-100 text-orange-800 border-orange-200',
        'Very High': 'bg-red-100 text-red-800 border-red-200',
        'Unknown': 'bg-gray-100 text-gray-800 border-gray-200'
    };
    
    const mappedLevel = levelMap[level] || 'Unknown';
    const defaultColor = colors['Unknown'];

    return (
        <span className={clsx("px-3 py-1 rounded-full text-sm font-bold border uppercase tracking-wide", colors[mappedLevel] || defaultColor)}>
            {mappedLevel} Severity ({level})
        </span>
    );
};

const ResultsDashboard = ({ data, onReset }) => {
    if (!data || !data.prediction) return null;

    const { prediction, gradcam_analysis, recommendations } = data;
    const diseaseNameFormatted = (prediction.disease_category || "").replace(/_/g, ' ');
    // The backend provides confidence as a percentage (e.g., 87.5), so we don't multiply by 100 here.
    const confidenceScorePercent = Math.round(prediction.confidence_score || 0);

    const renderTextOrObj = (content) => {
        if (!content) return null;
        if (typeof content === 'string') return <span>{content}</span>;
        if (typeof content === 'object') {
            if (content.remedy) {
                return (
                    <div className="mt-1">
                        <span className="font-semibold text-gray-800 block">{content.remedy}</span>
                        {content.rationale && <span className="text-gray-600 text-sm mt-0.5 block">{content.rationale}</span>}
                    </div>
                );
            }
            return (
                <div className="mt-1 space-y-1">
                    {Object.entries(content).map(([k, v]) => (
                        <div key={k}>
                            <span className="font-semibold text-gray-800 capitalize leading-snug">{k.replace(/_/g, ' ')}:</span> 
                            <span className="text-gray-600 ml-1 text-sm">{typeof v === 'string' ? v : JSON.stringify(v)}</span>
                        </div>
                    ))}
                </div>
            );
        }
        return <span>{String(content)}</span>;
    };

    return (
        <div className="w-full max-w-5xl mx-auto animate-fade-in-up">
            <div className="flex justify-end mb-4">
                <button
                    onClick={onReset}
                    className="flex items-center text-gray-600 hover:text-agri-green-600 font-medium transition-colors"
                >
                    <RefreshCcw className="h-4 w-4 mr-2" />
                    Analyze New Image
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: Diagnosis Card */}
                <div className="lg:col-span-2 space-y-8">
                    <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
                        <div className="p-8">
                            <div className="flex justify-between items-start mb-6">
                                <div>
                                    <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">Detected Status</p>
                                    <h2 className="text-3xl font-black text-gray-900 leading-tight capitalize">
                                        {diseaseNameFormatted}
                                    </h2>
                                    <span className={clsx("inline-block mt-2 px-3 py-1 text-xs font-bold rounded-full uppercase", prediction.is_healthy ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700")}>
                                        {prediction.is_healthy ? "Healthy" : "Diseased"}
                                    </span>
                                </div>
                                <div className="text-right">
                                    <div className="inline-flex items-center justify-center h-16 w-16 rounded-full border-4 border-agri-green-500 bg-white">
                                        <span className="text-xl font-bold text-agri-green-700">{confidenceScorePercent}%</span>
                                    </div>
                                    <p className="text-xs text-gray-400 mt-1 font-medium">Confidence</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                                <div>
                                    <div className="flex items-center mb-2">
                                        <InfoIcon icon={Activity} color="text-red-500" />
                                        <span className="font-semibold text-gray-700">Severity Analysis</span>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                        <SeverityBadge level={gradcam_analysis?.severity_level || "-"} />
                                    </div>
                                </div>
                                <div>
                                    <div className="flex items-center mb-2">
                                        <InfoIcon icon={AlertOctagon} color="text-orange-500" />
                                        <span className="font-semibold text-gray-700">Disease Intensity</span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-2.5 mb-1">
                                        <div className={clsx("h-2.5 rounded-full", prediction.is_healthy ? "bg-green-500" : "bg-orange-500")} style={{ width: `${gradcam_analysis?.disease_intensity_percent || 0}%` }}></div>
                                    </div>
                                    <span className="text-sm text-gray-500">{gradcam_analysis?.disease_intensity_percent || 0}% of leaf area affected</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Treatment Section */}
                    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
                        <div className="bg-agri-green-50 px-6 py-4 border-b border-agri-green-100">
                            <h3 className="font-bold text-agri-green-800 flex items-center text-lg">
                                <ShieldCheck className="h-6 w-6 mr-2 text-agri-green-600" />
                                Treatment Recommendations
                            </h3>
                        </div>
                        <div className="p-6">
                            {recommendations?.treatment_plan ? (
                                <div className="prose prose-sm max-w-none text-gray-700 whitespace-pre-line leading-relaxed">
                                    {recommendations.treatment_plan}
                                </div>
                            ) : recommendations ? (
                                <div className="space-y-6">
                                    {recommendations.natural_cure && Array.isArray(recommendations.natural_cure) && recommendations.natural_cure.length > 0 && (
                                        <div>
                                            <h4 className="font-semibold text-agri-green-700 mb-2 border-b border-agri-green-100 pb-1">🌿 Natural Cures</h4>
                                            <ul className="list-disc pl-5 space-y-2 text-sm text-gray-700">
                                                {recommendations.natural_cure.map((item, i) => <li key={i}>{renderTextOrObj(item)}</li>)}
                                            </ul>
                                        </div>
                                    )}
                                    {recommendations.artificial_cure && Object.keys(recommendations.artificial_cure).length > 0 && (
                                        <div>
                                            <h4 className="font-semibold text-agri-green-700 mb-2 border-b border-agri-green-100 pb-1">🧪 Artificial Cures (Chemicals)</h4>
                                            <div className="space-y-3 text-sm text-gray-700">
                                                {Array.isArray(recommendations.artificial_cure) 
                                                    ? recommendations.artificial_cure.map((val, i) => (
                                                        <div key={i} className="bg-gray-50 p-4 rounded-lg border border-gray-200 shadow-sm">
                                                            <div className="text-gray-600">{renderTextOrObj(val)}</div>
                                                        </div>
                                                    ))
                                                    : Object.entries(recommendations.artificial_cure).map(([key, val], i) => (
                                                        <div key={i} className="bg-gray-50 p-4 rounded-lg border border-gray-200 shadow-sm">
                                                            <span className="font-bold text-gray-800 block mb-2 text-base">{key}</span>
                                                            <div className="text-gray-600">{renderTextOrObj(val)}</div>
                                                        </div>
                                                    ))
                                                }
                                            </div>
                                        </div>
                                    )}
                                    {recommendations.prevention && Array.isArray(recommendations.prevention) && recommendations.prevention.length > 0 && (
                                        <div>
                                            <h4 className="font-semibold text-agri-green-700 mb-2 border-b border-agri-green-100 pb-1">🛡️ Prevention Strategies</h4>
                                            <ul className="list-disc pl-5 space-y-2 text-sm text-gray-700">
                                                {recommendations.prevention.map((item, i) => <li key={i}>{renderTextOrObj(item)}</li>)}
                                            </ul>
                                        </div>
                                    )}
                                    {recommendations.tips_and_tricks && Array.isArray(recommendations.tips_and_tricks) && recommendations.tips_and_tricks.length > 0 && (
                                        <div>
                                            <h4 className="font-semibold text-agri-green-700 mb-2 border-b border-agri-green-100 pb-1">💡 Tips & Tricks</h4>
                                            <ul className="list-disc pl-5 space-y-2 text-sm text-gray-700">
                                                {recommendations.tips_and_tricks.map((item, i) => <li key={i}>{renderTextOrObj(item)}</li>)}
                                            </ul>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <p className="text-gray-500 text-sm">No specific treatment recommendations provided.</p>
                            )}
                        </div>
                    </div>
                </div>

                {/* Right Column: Grad-CAM Visualization */}
                <div className="space-y-8">
                    <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
                        <div className="bg-gray-50 px-6 py-4 border-b border-gray-100">
                            <h3 className="font-bold text-gray-800 flex items-center">
                                <Activity className="h-5 w-5 mr-2 text-blue-500" />
                                AI Analysis (Grad-CAM)
                            </h3>
                            <p className="text-xs text-gray-500 mt-1">Highlighted areas show where the AI detected signs of disease.</p>
                        </div>
                        <div className="p-6 flex justify-center items-center bg-gray-900 min-h-[250px]">
                            {gradcam_analysis?.heatmap_base64 && !gradcam_analysis.heatmap_base64.startsWith('mock') ? (
                                <img 
                                    src={`data:image/png;base64,${gradcam_analysis.heatmap_base64}`} 
                                    alt="Grad-CAM Analysis" 
                                    className="max-w-full h-auto rounded-lg shadow-md max-h-64 object-contain"
                                />
                            ) : (
                                <div className="text-gray-400 flex flex-col items-center text-center">
                                    <AlertOctagon className="h-10 w-10 mb-2 opacity-50" />
                                    <p className="text-sm">Heatmap visualization<br/>not available</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-8">
                <StaticFarmerGuide />
            </div>
        </div>
    );
};

const InfoIcon = ({ icon: Icon, color }) => (
    <div className={`p-1.5 rounded-lg bg-white shadow-sm border border-gray-100 mr-2`}>
        <Icon className={`h-4 w-4 ${color}`} />
    </div>
);

export default ResultsDashboard;
