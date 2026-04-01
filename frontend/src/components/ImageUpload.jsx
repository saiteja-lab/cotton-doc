import React, { useState, useCallback } from 'react';
import axios from 'axios';
import { UploadCloud, Image as ImageIcon, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

const ImageUpload = ({ setResult, setLoading, setError, loading }) => {
    const [dragActive, setDragActive] = useState(false);
    const [preview, setPreview] = useState(null);

    const handleDrag = useCallback((e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    }, []);

    const processFile = (file) => {
        if (!file || !file.type.startsWith('image/')) {
            setError("Please upload a valid image file.");
            return;
        }

        const reader = new FileReader();
        reader.onload = (e) => setPreview(e.target.result);
        reader.readAsDataURL(file);

        handleUpload(file);
    };

    const handleDrop = useCallback((e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            processFile(e.dataTransfer.files[0]);
        }
    }, []);

    const handleChange = (e) => {
        e.preventDefault();
        if (e.target.files && e.target.files[0]) {
            processFile(e.target.files[0]);
        }
    };

    const handleUpload = async (file) => {
        setLoading(true);
        setError(null);

        const formData = new FormData();
        // Explicitly passing the filename as the third argument here guarantees 
        // that the browser sends it as a File part in the multipart stream.
        formData.append('file', file, file.name);

        try {
            // Assuming backend is on localhost:8000
            const response = await fetch('http://localhost:8000/predict', {
                method: 'POST',
                body: formData,
            });
            
            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                const errMsg = Array.isArray(errorData.detail) 
                    ? errorData.detail[0]?.msg 
                    : errorData.detail;
                throw new Error(errMsg || `HTTP Error: ${response.status}`);
            }
            
            const data = await response.json();
            setResult(data);
        } catch (err) {
            console.error(err);
            setError(err.message || "Failed to analyze image. Ensure backend is running.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full max-w-2xl mx-auto mt-8">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={`relative border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-colors duration-200 ease-in-out ${dragActive ? "border-agri-green-500 bg-agri-green-50" : "border-gray-300 hover:border-agri-green-400 hover:bg-gray-50 bg-white"
                    }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
            >
                <input
                    type="file"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    onChange={handleChange}
                    accept="image/*"
                    disabled={loading}
                />

                {loading ? (
                    <div className="flex flex-col items-center justify-center py-8">
                        <Loader2 className="h-12 w-12 text-agri-green-600 animate-spin mb-4" />
                        <p className="text-lg font-medium text-gray-700">Analyzing Cotton Leaf...</p>
                        <p className="text-sm text-gray-500 mt-2">Consulting AI Pathologist</p>
                    </div>
                ) : preview ? (
                    <div className="flex flex-col items-center">
                        <img src={preview} alt="Preview" className="max-h-64 rounded-lg shadow-md mb-4" />
                        <p className="text-sm text-gray-500">Click or drop to choose another image</p>
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-8">
                        <div className="bg-agri-green-100 p-4 rounded-full mb-4">
                            <UploadCloud className="h-10 w-10 text-agri-green-600" />
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">
                            Click to upload or drag and drop
                        </h3>
                        <p className="text-gray-500">
                            PNG, JPG, JPEG (Max 10MB)
                        </p>
                    </div>
                )}
            </motion.div>
        </div>
    );
};

export default ImageUpload;
