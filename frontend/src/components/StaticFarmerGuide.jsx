import React, { useState } from 'react';
import { Sun, Calendar, Droplet, Layers, Sprout, Wind, Bug, FlaskConical, CloudRain, Snowflake, ThermometerSun } from 'lucide-react';

const StaticFarmerGuide = () => {
    const [activeTab, setActiveTab] = useState('seasons');

    return (
        <div className="mt-12 border-t border-gray-200 pt-10">
            <div className="text-center mb-8">
                <h2 className="text-3xl font-extrabold text-gray-900">🌾 Comprehensive Farming Guide</h2>
                <p className="text-gray-500 mt-2 max-w-2xl mx-auto">
                    Essential knowledge for Indian farmers: Seasonal crops, best practices, and expert tips for maximum yield.
                </p>

                <div className="flex justify-center mt-6 space-x-2">
                    <button
                        onClick={() => setActiveTab('seasons')}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${activeTab === 'seasons' ? 'bg-agri-green-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                    >
                        Seasonal Guide (Rabi/Kharif/Zaid)
                    </button>
                    <button
                        onClick={() => setActiveTab('cotton')}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${activeTab === 'cotton' ? 'bg-agri-green-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                    >
                        Cotton Specific Guide
                    </button>
                </div>
            </div>

            {activeTab === 'seasons' && (
                <div className="space-y-8 animate-fade-in">
                    {/* Kharif Season */}
                    <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-100 shadow-sm">
                        <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 border-b border-green-200 pb-4">
                            <div className="flex items-center">
                                <div className="p-3 bg-green-100 text-green-700 rounded-xl mr-4">
                                    <CloudRain className="h-8 w-8" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900">Kharif Season (Monsoon Crops)</h3>
                                    <p className="text-green-700 font-medium">Sowing: June-July | Harvest: Sept-Oct</p>
                                </div>
                            </div>
                            <span className="mt-2 md:mt-0 px-3 py-1 bg-green-200 text-green-800 rounded-full text-xs font-bold uppercase tracking-wide">
                                Current / Upcoming
                            </span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div>
                                <h4 className="font-bold text-gray-800 mb-2 flex items-center">
                                    <Sprout className="h-4 w-4 mr-2 text-green-600" /> Major Crops
                                </h4>
                                <ul className="list-disc list-inside text-gray-600 text-sm space-y-1">
                                    <li>Rice (Paddy)</li>
                                    <li>Cotton</li>
                                    <li>Maize</li>
                                    <li>Bajra & Jowar</li>
                                </ul>
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-800 mb-2 flex items-center">
                                    <Droplet className="h-4 w-4 mr-2 text-blue-600" /> Water Needs
                                </h4>
                                <p className="text-gray-600 text-sm">
                                    High water requirement. Dependent on Southwest Monsoon. Requires good drainage systems to prevent waterlogging.
                                </p>
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-800 mb-2 flex items-center">
                                    <Bug className="h-4 w-4 mr-2 text-red-600" /> Key Challenges
                                </h4>
                                <p className="text-gray-600 text-sm">
                                    Monsoon variability, pest infestations (like bollworm in cotton), and weed management during rains.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Rabi Season */}
                    <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 border border-orange-100 shadow-sm">
                        <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 border-b border-orange-200 pb-4">
                            <div className="flex items-center">
                                <div className="p-3 bg-orange-100 text-orange-700 rounded-xl mr-4">
                                    <Snowflake className="h-8 w-8" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900">Rabi Season (Winter Crops)</h3>
                                    <p className="text-orange-700 font-medium">Sowing: Oct-Dec | Harvest: April-June</p>
                                </div>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div>
                                <h4 className="font-bold text-gray-800 mb-2 flex items-center">
                                    <Sprout className="h-4 w-4 mr-2 text-orange-600" /> Major Crops
                                </h4>
                                <ul className="list-disc list-inside text-gray-600 text-sm space-y-1">
                                    <li>Wheat</li>
                                    <li>Mustard</li>
                                    <li>Barley</li>
                                    <li>Peas & Grams</li>
                                </ul>
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-800 mb-2 flex items-center">
                                    <Droplet className="h-4 w-4 mr-2 text-blue-600" /> Water Needs
                                </h4>
                                <p className="text-gray-600 text-sm">
                                    Lower water requirement than Kharif. Relies on soil moisture and supplementary irrigation.
                                </p>
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-800 mb-2 flex items-center">
                                    <ThermometerSun className="h-4 w-4 mr-2 text-red-600" /> Key Challenges
                                </h4>
                                <p className="text-gray-600 text-sm">
                                    Frost damage (cold waves), unseasonal rains during harvest, and moisture stress.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Zaid Season */}
                    <div className="bg-gradient-to-br from-yellow-50 to-lime-50 rounded-2xl p-6 border border-yellow-100 shadow-sm">
                        <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 border-b border-yellow-200 pb-4">
                            <div className="flex items-center">
                                <div className="p-3 bg-yellow-100 text-yellow-700 rounded-xl mr-4">
                                    <Sun className="h-8 w-8" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900">Zaid Season (Summer Crops)</h3>
                                    <p className="text-yellow-700 font-medium">Sowing: March | Harvest: June</p>
                                </div>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div>
                                <h4 className="font-bold text-gray-800 mb-2 flex items-center">
                                    <Sprout className="h-4 w-4 mr-2 text-yellow-600" /> Major Crops
                                </h4>
                                <ul className="list-disc list-inside text-gray-600 text-sm space-y-1">
                                    <li>Watermelon & Muskmelon</li>
                                    <li>Cucumber</li>
                                    <li>Leafy Vegetables</li>
                                    <li>Fodder crops</li>
                                </ul>
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-800 mb-2 flex items-center">
                                    <Droplet className="h-4 w-4 mr-2 text-blue-600" /> Water Needs
                                </h4>
                                <p className="text-gray-600 text-sm">
                                    Requires intensive irrigation due to high summer heat. Drip irrigation is highly recommended.
                                </p>
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-800 mb-2 flex items-center">
                                    <Sun className="h-4 w-4 mr-2 text-red-600" /> Key Challenges
                                </h4>
                                <p className="text-gray-600 text-sm">
                                    Heat waves, rapid evaporation, and water scarcity. Short duration crops are preferred.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'cotton' && (
                <div className="animate-fade-in space-y-6">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <div className="flex items-center mb-6">
                            <div className="p-2 bg-agri-green-100 rounded-lg mr-3">
                                <Layers className="h-6 w-6 text-agri-green-600" />
                            </div>
                            <h3 className="font-bold text-xl text-gray-800">Cotton Cultivation Essentials</h3>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div>
                                <h4 className="font-semibold text-gray-800 mb-3 border-l-4 border-agri-green-500 pl-3">Soil & Climate</h4>
                                <ul className="space-y-3 text-sm text-gray-600">
                                    <li className="flex items-start">
                                        <span className="text-agri-green-600 mr-2">●</span>
                                        <span><strong>Best Soil:</strong> Deep Black Soil (Regur) - excellent structure and water retention.</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-agri-green-600 mr-2">●</span>
                                        <span><strong>pH Level:</strong> 6.0 to 8.0 (Neutral to slightly alkaline).</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-agri-green-600 mr-2">●</span>
                                        <span><strong>Temperature:</strong> 21°C to 30°C. Needs frost-free days.</span>
                                    </li>
                                </ul>
                            </div>

                            <div>
                                <h4 className="font-semibold text-gray-800 mb-3 border-l-4 border-blue-500 pl-3">Water Management</h4>
                                <ul className="space-y-3 text-sm text-gray-600">
                                    <li className="flex items-start">
                                        <span className="text-blue-500 mr-2">●</span>
                                        <span><strong>Method:</strong> Drip irrigation is most efficient (saves 40-50% water).</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-blue-500 mr-2">●</span>
                                        <span><strong>Critical Stages:</strong> Square formation & Flowering stages need assured moisture.</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-red-500 mr-2">!</span>
                                        <span><strong>Caution:</strong> Avoid water stagnation at any stage.</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <h4 className="font-bold text-lg text-gray-800 mb-4 flex items-center">
                                <FlaskConical className="h-5 w-5 mr-2 text-purple-600" /> Nutrient Management
                            </h4>
                            <ul className="space-y-2 text-sm text-gray-600">
                                <li><strong>NPK Ratio:</strong> 120:60:60 kg/ha (Standard recommendation)</li>
                                <li><strong>Organic:</strong> FYM @ 10-15 tonnes/ha before ploughing</li>
                                <li><strong>Micronutrients:</strong> Zinc Sulphate (25kg/ha) & Magnesium Sulphate</li>
                                <li><strong>Bio-fertilizers:</strong> Seed treatment with Azotobacter</li>
                            </ul>
                        </div>

                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <h4 className="font-bold text-lg text-gray-800 mb-4 flex items-center">
                                <Bug className="h-5 w-5 mr-2 text-red-600" /> Pest & Disease Control
                            </h4>
                            <ul className="space-y-2 text-sm text-gray-600">
                                <li><span className="text-red-600 font-bold">Pink Bollworm:</span> Install Pheromone traps (5/acre)</li>
                                <li><span className="text-green-600 font-bold">Sucking Pests:</span> Use Yellow Sticky Traps</li>
                                <li><span className="text-blue-600 font-bold">Bio-Control:</span> Release Trichogramma (egg parasitoid)</li>
                                <li><strong>Prevention:</strong> Clean cultivation and timely weed removal</li>
                            </ul>
                        </div>
                    </div>

                    <div className="bg-gradient-to-r from-slate-50 to-white p-6 rounded-xl border border-gray-200">
                        <h3 className="font-bold text-gray-900 mb-4 flex items-center">
                            <Wind className="h-5 w-5 mr-2 text-blue-500" />
                            Cotton Crop Calendar
                        </h3>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                            <div className="p-3 bg-white rounded-lg border border-gray-100 shadow-sm">
                                <div className="text-xs font-bold text-gray-400 uppercase">June-July</div>
                                <div className="font-semibold text-agri-green-700">Sowing Period</div>
                                <div className="text-xs text-gray-500 mt-1">Select hybrid seeds</div>
                            </div>
                            <div className="p-3 bg-white rounded-lg border border-gray-100 shadow-sm">
                                <div className="text-xs font-bold text-gray-400 uppercase">Aug-Sept</div>
                                <div className="font-semibold text-agri-green-700">Vegetative Growth</div>
                                <div className="text-xs text-gray-500 mt-1">Weeding & Fertilizers</div>
                            </div>
                            <div className="p-3 bg-white rounded-lg border border-gray-100 shadow-sm">
                                <div className="text-xs font-bold text-gray-400 uppercase">Oct-Nov</div>
                                <div className="font-semibold text-agri-green-700">Boll Formation</div>
                                <div className="text-xs text-gray-500 mt-1">Pest Control (Critical)</div>
                            </div>
                            <div className="p-3 bg-white rounded-lg border border-gray-100 shadow-sm">
                                <div className="text-xs font-bold text-gray-400 uppercase">Dec-Feb</div>
                                <div className="font-semibold text-agri-green-700">Harvesting</div>
                                <div className="text-xs text-gray-500 mt-1">Clean picking practices</div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default StaticFarmerGuide;
