-- SQL Schema for CottonGuard Prediction History
-- Run this in your Supabase SQL Editor

-- Create the prediction_history table
CREATE TABLE IF NOT EXISTS public.prediction_history (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    disease_category TEXT NOT NULL,
    confidence_score NUMERIC NOT NULL,
    is_healthy BOOLEAN NOT NULL,
    severity_level TEXT,
    disease_intensity_percent NUMERIC,
    heatmap_base64 TEXT, -- Optional, could be heavy if images are large, but useful for history display
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Turn on Row Level Security (RLS)
ALTER TABLE public.prediction_history ENABLE ROW LEVEL SECURITY;

-- Create policy to allow users to insert their own records
CREATE POLICY "Users can insert their own predictions"
    ON public.prediction_history
    FOR INSERT
    WITH CHECK (auth.uid() = user_id);

-- Create policy to allow users to select/view their own records
CREATE POLICY "Users can view their own predictions"
    ON public.prediction_history
    FOR SELECT
    USING (auth.uid() = user_id);

-- Create index on user_id and created_at for faster queries
CREATE INDEX IF NOT EXISTS prediction_history_user_id_idx ON public.prediction_history(user_id);
CREATE INDEX IF NOT EXISTS prediction_history_created_at_idx ON public.prediction_history(created_at DESC);
