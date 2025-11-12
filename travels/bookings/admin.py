from django.contrib import admin
from .models import Onibus, Assento

# Register your models here.

class OnibusAdmin(admin.ModelAdmin):
    list_display = ('nomeOnibus', 'numOnibus', 'origem', 'destino')

admin.site.register(Onibus, OnibusAdmin)
admin.site.register(Assento)


