from rest_framework import serializers
from django.contrib.auth import get_user_model
from .models import Onibus, Assento, Booking
from django.contrib.auth.models import User

class UserRegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)
    email = serializers.EmailField(required=True)

    class Meta:
        model = User 
        fields = ['username', 'email', 'password']

    def create(self, validated_data):  
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data['email'],
            password=validated_data['password']
        )
        return user

class OnibusSerializer(serializers.ModelSerializer):
    class Meta:
        model = Onibus
        fields = '__all__'

class AssentoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Assento
        fields = ['id', 'assentoNum', 'ocupacao']

class BookingSerializer(serializers.ModelSerializer):
    class Meta:
        model = Booking
        fields = '__all__'
