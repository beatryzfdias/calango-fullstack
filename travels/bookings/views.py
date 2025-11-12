from django.shortcuts import render
from django.contrib.auth import authenticate
from rest_framework.permissions import IsAuthenticated
from rest_framework.authtoken.models import Token
from rest_framework import status, generics
from rest_framework.views import APIView
from .serializers import UserRegisterSerializer, OnibusSerializer, BookingSerializer
from rest_framework.response import Response
from .models import Onibus, Assento, Booking

class RegisterView(APIView):
    def post(self, request):
        serializer = UserRegisterSerializer(data=request.data)
        if serializer.is_valid():
            user = serializer.save()
            token, created = Token.objects.get_or_create(user=user)
            return Response({'token': token.key}, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
class LoginView(APIView):
    def post(self, request):
        username = request.data.get('username')
        password = request.data.get('password')
        user = authenticate(username = username, password = password)

        if user:
            token, created = Token.objects.get_or_create(user=user)
            return Response({
                'token': token.key,
                'userId': user.id
            }, status = status.HTTP_200_OK)
        else:
            return Response({'error': 'Credenciais invalidas!'}, status=status.HTTP_401_UNAUTHORIZED)
    
class CriarListaOnibusView(generics.ListCreateAPIView):
    queryset = Onibus.objects.all()
    serializer_class = OnibusSerializer

class InfoOnibusView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Onibus.objects.all()
    serializer_class = OnibusSerializer

class BookingView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        assentoId = request.data.get('assento')
        try:
            assento = Assento.objects.get(id = assentoId)
            if assento.ocupacao:
                return Response({'error': 'Esse lugar está ocupado, tente outro.'}, status = status.HTTP_400_BAD_REQUEST)
            
            assento.ocupacao = True
            assento.save()

            bookings = Booking.objects.create(
                user = request.user,
                onibus = assento.onibus,
                assento = assento
            )
            serializer = BookingSerializer(bookings)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        except Assento.DoesNotExist:
            return Response({'error': 'Assento inválido'}, status=status.HTTP_400_BAD_REQUEST)
        
class UserBookingView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, userId):
        if request.user.id != userId:
            return Response({'error': 'Não autorizado'}, status = status.HTTP_401_UNAUTHORIZED)
        
        bookings = Booking.objects.filter(userId = userId)
        serializer = BookingSerializer(bookings, many = True)
        return Response(serializer.data)
                