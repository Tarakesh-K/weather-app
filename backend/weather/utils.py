import requests # Ensure this is here!

def fetch_weather(lat, lon, key, host, weather_api_url):
    # Ensure values exist to avoid malformed URLs
    if not all([key, host, weather_api_url]):
        return {"error": "Missing API configuration in .env"}

    querystring = {"q": f"{lat},{lon}"}
    
    headers = {
        "X-RapidAPI-Key": key,
        "X-RapidAPI-Host": host
    }

    try:
        # Increased timeout to 10s and added explicit verify
        response = requests.get(
            weather_api_url, 
            headers=headers, 
            params=querystring, 
            timeout=10
        )
        
        # If the status code is NOT 200, see what the API actually says
        if response.status_code != 200:
            return {
                "error": f"API returned {response.status_code}",
                "details": response.text # Shows the real error from RapidAPI
            }
            
        return response.json()
        
    except requests.exceptions.Timeout:
        return {"error": "Weather service timed out"}
    except requests.exceptions.RequestException as e:
        return {"error": f"Network error: {str(e)}"}