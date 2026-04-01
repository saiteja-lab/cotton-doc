import requests
import json

def get_treatment_plan(disease_name, severity_level, model_name="llama3:latest"):
    """
    Connects to a local Ollama instance to dynamically generate a customized
    agricultural treatment plan based on the CNN's precise disease prediction.
    """
    
    # Fast path for healthy leaves to avoid wasting LLM compute resources
    if "healthy" in disease_name.lower():
        return {
            "natural_cure": "No treatment required. Leaf is perfectly healthy.",
            "artificial_cure": "None. Keep interventions at zero.",
            "prevention": "Continue maintaining good soil health, regular watering, and proper sunlight.",
            "tips_and_tricks": "Monitor your cotton crops weekly to catch early signs of pest infestations."
        }
        
    prompt = f"""
    You are an expert agricultural botanist and plant pathologist working with cotton crops. 
    One of the farmer's cotton plants has just been accurately diagnosed with the disease '{disease_name}'.
    The severity of the infection across the leaf area is currently at Level '{severity_level}/V'.
    
    Provide a specific, actionable, and accurate treatment plan in JSON format with exactly the following 4 keys:
    - "natural_cure": Best organic, natural, or physical remedies for this specific disease at this severity.
    - "artificial_cure": Specific chemical treatments, fungicides, or pesticides known to cure this.
    - "prevention": Steps to prevent this disease from spreading to the rest of the farm field.
    - "tips_and_tricks": Additional expert farming advice or secrets regarding this cotton issue.
    
    Respond ONLY with valid JSON. Do not include any markdown format tags or extra text.
    """
    
    url = "http://localhost:11434/api/generate"
    payload = {
        "model": model_name,
        "prompt": prompt,
        "format": "json", # Forces Ollama to natively output pure JSON strings
        "stream": False
    }
    
    try:
        # We cap timeout at 120 seconds. Large LLMs (like llama3) can take over a minute 
        # just to load into VRAM on laptop GPUs during their first "cold boot" inference!
        response = requests.post(url, json=payload, timeout=120)
        response.raise_for_status()
        
        result_text = response.json().get("response", "{}")
        
        # Clean up markdown blockticks if the custom model ignores format="json"
        clean_text = result_text.strip()
        if clean_text.startswith("```json"):
            clean_text = clean_text[7:]
        elif clean_text.startswith("```"):
            clean_text = clean_text[3:]
        if clean_text.endswith("```"):
            clean_text = clean_text[:-3]
            
        treatment_plan = json.loads(clean_text)
        
        return treatment_plan
        
    except requests.exceptions.ConnectionError:
        return {
            "error": "Ollama service unavailable. Please ensure Ollama is installed and running on localhost:11434.",
            "natural_cure": "N/A",
            "artificial_cure": "N/A",
            "prevention": "N/A",
            "tips_and_tricks": "N/A"
        }
    except requests.exceptions.HTTPError as he:
        # Catch errors like "Model not found" from backend
        return {
            "error": f"Ollama Rejected Request: {response.text}",
            "natural_cure": "N/A",
            "artificial_cure": "N/A",
            "prevention": "N/A",
            "tips_and_tricks": "N/A"
        }
    except Exception as e:
        print(f"Ollama Engine Error: {e}")
        return {
            "error": f"Failed to parse Ollama LLM recommendation: {str(e)}",
            "natural_cure": "N/A",
            "artificial_cure": "N/A",
            "prevention": "N/A",
            "tips_and_tricks": "N/A"
        }
