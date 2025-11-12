from django.urls import path
from .views import RegisterView, LoginView, BookingView, CriarListaOnibusView, UserBookingView, InfoOnibusView

urlpatterns = [
    path('onibusS/', CriarListaOnibusView.as_view(), name = 'listaOnibus'),
    path('register/', RegisterView.as_view(), name = 'register'),
    path('user/<int:userId>/bookings/', UserBookingView.as_view(), name = 'userBookings'),
    path('login/', LoginView.as_view(), name = 'login'),
    path('booking/', BookingView.as_view(), name = 'booking')
]



