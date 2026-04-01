import React from 'react';
import { Thermometer, CloudRain, Calendar, Sprout, AlertTriangle, BookOpen } from 'lucide-react';

const CropEducation = ({ education }) => {
    if (!education) return null;

    return (
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden mt-8">
            <div className="bg-gradient-to-r from-agri-green-600 to-agri-green-800 px-6 py-4">
                <h3 className="text-xl font-bold text-white flex items-center">
                    <BookOpen className="mr-2 h-6 w-6" />
                    Agricultural Intelligence & Education
                </h3>
            </div>

            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Crop Basic Info */}
                <div className="space-y-4">
                    <h4 className="font-semibold text-gray-900 border-b pb-2">Optimal Growth Conditions</h4>

                    <div className="flex items-start">
                        <div className="bg-blue-100 p-2 rounded-lg mr-3">
                            <Calendar className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-gray-500">Suitable Seasons</p>
                            <p className="text-gray-900">{education.suitable_seasons?.join(", ") || "N/A"}</p>
                        </div>
                    </div>

                    <div className="flex items-start">
                        <div className="bg-orange-100 p-2 rounded-lg mr-3">
                            <Thermometer className="h-5 w-5 text-orange-600" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-gray-500">Ideal Temperature</p>
                            <p className="text-gray-900">{education.ideal_temperature || "N/A"}</p>
                        </div>
                    </div>

                    <div className="flex items-start">
                        <div className="bg-cyan-100 p-2 rounded-lg mr-3">
                            <CloudRain className="h-5 w-5 text-cyan-600" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-gray-500">Rainfall Requirement</p>
                            <p className="text-gray-900">{education.ideal_rainfall || "N/A"}</p>
                        </div>
                    </div>
                </div>

                {/* Disease Context */}
                <div className="space-y-4">
                    <h4 className="font-semibold text-gray-900 border-b pb-2">Disease Context</h4>

                    <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                        <div className="flex items-center mb-2">
                            <Sprout className="h-5 w-5 text-amber-600 mr-2" />
                            <span className="font-medium text-amber-900">Affected Stage</span>
                        </div>
                        <p className="text-amber-800 text-sm">
                            {education.growth_stage_affected || "General"}
                        </p>
                    </div>

                    <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                        <div className="flex items-center mb-2">
                            <AlertTriangle className="h-5 w-5 text-red-600 mr-2" />
                            <span className="font-medium text-red-900">Seasonal Risk</span>
                        </div>
                        <p className="text-red-800 text-sm">
                            {education.seasonal_risk || "Unknown"}
                        </p>
                    </div>
                </div>

                {/* Farmer Awareness - Full Width */}
                <div className="md:col-span-2 mt-2">
                    <h4 className="font-semibold text-gray-900 border-b pb-2 mb-3">Farmer Awareness</h4>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {education.farmer_awareness?.map((tip, idx) => (
                            <li key={idx} className="flex items-start bg-gray-50 p-3 rounded-lg">
                                <span className="flex-shrink-0 h-6 w-6 rounded-full bg-agri-green-100 text-agri-green-800 flex items-center justify-center text-xs font-bold mr-3 border border-agri-green-200">
                                    {idx + 1}
                                </span>
                                <span className="text-sm text-gray-700">{tip}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default CropEducation;
