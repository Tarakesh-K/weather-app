# serializers.py
from rest_framework import serializers
from .models import DefaultLocation

class DefaultLocationSerializer(serializers.ModelSerializer):
    class Meta:
        model = DefaultLocation
        # We explicitly list the fields coming from the frontend
        fields = ['location', 'latitude', 'longitude']
        
    def create(self, validated_data):
        # This is a backup way to ensure the user is saved if 
        # passing it via .save() in the view feels finicky
        return DefaultLocation.objects.create(**validated_data)