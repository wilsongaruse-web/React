import json
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_POST
from .models import MensajeContacto


@csrf_exempt
@require_POST
def crear_contacto(request):
    try:
        data = json.loads(request.body)
        nombre = (data.get("nombre") or "").strip()
        email = (data.get("email") or "").strip()
        asunto = (data.get("asunto") or "").strip()
        mensaje = (data.get("mensaje") or "").strip()

        if not all([nombre, email, asunto, mensaje]):
            return JsonResponse(
                {"error": "Todos los campos son obligatorios."},
                status=400,
            )

        registro = MensajeContacto.objects.create(
            nombre=nombre,
            email=email,
            asunto=asunto,
            mensaje=mensaje,
        )

        return JsonResponse(
            {"id": registro.id, "mensaje": "Mensaje guardado correctamente."},
            status=201,
        )
    except json.JSONDecodeError:
        return JsonResponse({"error": "JSON inválido."}, status=400)