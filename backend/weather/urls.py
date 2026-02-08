from django.urls import path
from weather.views import HomeWeatherView, DefaultLocationView

urlpatterns = [
    path('home/<str:location>/', HomeWeatherView.as_view(), name='home_weather'),
    path('default-location/', DefaultLocationView.as_view(), name='add_default_location'),
] 