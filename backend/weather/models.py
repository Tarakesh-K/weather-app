from django.db import models
from django.contrib.auth.models import User

class DefaultLocation(models.Model):
    """
    Stores the default weather location for each user.
    Each user can have only one default location.
    """
    user = models.OneToOneField(
        User,
        on_delete=models.CASCADE,
        related_name='default_location'
    )
    location = models.CharField(max_length=100)
    latitude = models.FloatField(null=True, blank=True)
    longitude = models.FloatField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.location} ({self.user.username})"