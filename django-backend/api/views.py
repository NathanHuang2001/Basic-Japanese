from rest_framework import viewsets
from rest_framework.decorators import action
from .models import Item
from .serializers import ItemSerializer
from django.http import JsonResponse
from .utils import hiragana_romanji_check, katakana_romanji_check, initialize_character_list
import json

# Create your views here.
class ItemViewSet(viewsets.ModelViewSet):
    queryset = Item.objects.all()
    serializer_class = ItemSerializer

class RomanjiViewSet(viewsets.ViewSet):
    ## Checks the character based on user input, actual answer, and language type
    @action(methods=['post', 'get'], detail=False)
    def check(self, request):
        if request.method == 'POST':
            input_char = json.loads(request.POST['input_char'])
            answer_char = json.loads(request.POST['answer_char'])
            script_type = request.POST.get('script_type')  # 'hiragana' or 'katakana'

            if script_type == 'hiragana':
                response = hiragana_romanji_check(input_char, answer_char)
            elif script_type == 'katakana':
                response = katakana_romanji_check(input_char, answer_char)
            else:
                return JsonResponse({'error': 'Invalid script type'}, status=400)

            return JsonResponse({'correct_char': response[0], 'total': response[1], 'incorrect_list': response[2]})
        else:
            return JsonResponse({'error': 'Invalid request method'}, status=405)

    @action(methods=['post', 'get'], detail=False)
    def initialize(self, request):
        if request.method == 'POST':
            amount = json.loads(request.POST['amount'])
            script_type = json.loads(request.POST['script_type'])

            if script_type == 'hiragana' or script_type == 'katakana':
                response = initialize_character_list(amount, script_type)
            else:
                return JsonResponse({'error': 'Invalid script type'}, status=400)

            return JsonResponse({'char_list': response})
        else:
            return JsonResponse({'error': 'Invalid request method'}, status=405)