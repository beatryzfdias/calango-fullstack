from django.db.models.signals import post_save
from django.dispatch import receiver
from .models import Onibus, Assento

@receiver(post_save, sender = Onibus)
def assentosParaOnibus(sender, instance, created, **kwargs):
    if created:
        for i in range(1, instance.numAssentos +1):
            Assento.objects.create(onibus = instance, assentoNum = f"S{i}")