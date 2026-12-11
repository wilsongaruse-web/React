from django.contrib import admin
from django.urls import path
from contacto.views import crear_contacto

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/contact/", crear_contacto, name="api_contact"),
]