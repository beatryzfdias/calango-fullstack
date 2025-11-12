from django.db import models
from django.contrib.auth.models import User

# Create your models here.

class Onibus(models.Model):
    nomeOnibus = models.CharField(max_length=100)
    numOnibus = models.CharField(max_length=20, unique=True)
    origem = models.CharField(max_length=50)
    destino = models.CharField(max_length=50)
    tipoOnibus = models.TextField()
    numAssentos = models.PositiveBigIntegerField()
    partida = models.TimeField()
    chegada = models.TimeField()
    valor = models.DecimalField(max_digits=8, decimal_places=2)

    def __str__(self):
        return f"{self.nomeOnibus} {self.numOnibus} {self.origem} {self.destino}"

class Assento(models.Model):
    onibus = models.ForeignKey('Onibus', on_delete=models.CASCADE, related_name='assentos')
    assentoNum = models.CharField(max_length=10)
    ocupacao = models.BooleanField(default=False)

    def __str__(self):
        return f"{self.onibus.nomeOnibus} {self.assentoNum}"

class Booking(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    onibus = models.ForeignKey(Onibus, on_delete=models.CASCADE)
    assento = models.ForeignKey(Assento, on_delete=models.CASCADE)
    bookingTime = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.username}-{self.onibus.nomeOnibus}-{self.onibus.partida}-{self.onibus.chegada}-{self.assento.assentoNum}"