from rest_framework import viewsets
from rest_framework.decorators import action
from .models import Item
from .serializers import ItemSerializer
from django.http import JsonResponse
from .utils import hiragana_romanji_check, katakana_romanji_check
import json

# Create your views here.
class ItemViewSet(viewsets.ModelViewSet):
    queryset = Item.objects.all()
    serializer_class = ItemSerializer

class RomanjiCheckViewSet(viewsets.ViewSet):
    @action(methods=['post', 'get'], detail=False)
    def run(self, request):
        if request.method == 'POST':
            input_char = json.loads(request.POST['input_char'])
            answer_char = json.loads(request.POST['answer_char'])
            script_type = request.POST.get('script_type')  # 'hiragana' or 'katakana'

            if script_type == 'hiragana':
                is_correct = hiragana_romanji_check(input_char, answer_char)
            elif script_type == 'katakana':
                is_correct = katakana_romanji_check(input_char, answer_char)
            else:
                return JsonResponse({'error': 'Invalid script type'}, status=400)

            return JsonResponse({'is_correct': is_correct[0], 'total': is_correct[1], 'incorrect_list': is_correct[2]})
        else:
            return JsonResponse({'error': 'Invalid request method'}, status=405)