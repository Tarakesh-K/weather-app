import os
import requests
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework import status
from .models import DefaultLocation
from .serializers import DefaultLocationSerializer
from .utils import fetch_weather

RAPIDAPI_KEY = os.getenv("RAPIDAPI_KEY")

class DefaultLocationView(APIView):
    permission_classes = [IsAuthenticated]

class DefaultLocationView(APIView):
    def get(self, request):
        try:
            default_location = DefaultLocation.objects.filter(user=request.user).first()

            if not default_location:
                return Response({
                    "no_default": True,
                    "location": None,
                    "weather": None
                }, status=status.HTTP_200_OK)

            # Accessing the key using your existing os.getenv pattern
            api_key = os.getenv('RAPIDAPI_KEY')
            rapidapi_host = os.getenv('RAPIDAPI_HOST')
            weather_api_url = os.getenv('WEATHER_API_URL')
            
            # 1. Fetch from RapidAPI
            weather_data = fetch_weather(
                default_location.latitude, 
                default_location.longitude, 
                api_key,
                rapidapi_host,
                weather_api_url
            )

            return Response({
                "no_default": False,
                "location": {
                    "city": default_location.location,
                    "latitude": default_location.latitude,
                    "longitude": default_location.longitude
                },
                "weather": weather_data
            }, status=status.HTTP_200_OK)

        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

    # views.py
    def post(self, request):
        # Pass the data to the serializer
        serializer = DefaultLocationSerializer(data=request.data)
        
        # raise_exception=True will catch if 'location' is missing in request.data
        serializer.is_valid(raise_exception=True) 
        
        # Inject the user into the save process
        try:
            obj = serializer.save(user=request.user)
            
            return Response({
                "message": "New location added successfully",
                "location": {
                    "id": obj.id,
                    "city": obj.location,
                    "latitude": obj.latitude,
                    "longitude": obj.longitude
                }
            }, status=status.HTTP_201_CREATED)
        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)

class HomeWeatherView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, location=None):
        # location from URL (/home/<location>/) or query ?location=
        loc = location or request.query_params.get('location')
        if not loc:
            try:
                default = DefaultLocation.objects.get(user=request.user)
                loc = default.location
            except DefaultLocation.DoesNotExist:
                return Response({"error": "Location is required"}, status=status.HTTP_400_BAD_REQUEST)

        url = "https://api.weatherbit.io/v2.0/current"
        params = {"city": loc, "key": RAPIDAPI_KEY}
        try:
            resp = requests.get(url, params=params, timeout=5)
            resp.raise_for_status()
            return Response(resp.json(), status=resp.status_code)
        except requests.RequestException as e:
            return Response({"error": "Weather API request failed", "details": str(e)}, status=status.HTTP_502_BAD_GATEWAY)