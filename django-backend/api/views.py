from rest_framework import viewsets
from rest_framework.decorators import action
from .models import Item
from .serializers import ItemSerializer
from django.http import JsonResponse
from .utils import hiragana_romanji_check, katakana_romanji_check, initialize_character_list, initialize_match_lists, generate_chart, generate_chart_romanji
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
            input_char = request.data.get('input_char')
            answer_char = request.data.get('answer_char')
            script_type = request.data.get('script_type')  # 'hiragana' or 'katakana'

            if len(input_char) != len(answer_char):
                return JsonResponse({'error': 'Mismatched character lengths'}, status=400)

            if script_type == 'hiragana':
                try:
                    response = hiragana_romanji_check(input_char, answer_char)
                except KeyError:
                    return JsonResponse({'error': 'Invalid character in answer_char'}, status=400)
            elif script_type == 'katakana':
                try:
                    response = katakana_romanji_check(input_char, answer_char)
                except KeyError:
                    return JsonResponse({'error': 'Invalid character in answer_char'}, status=400)
            else:
                return JsonResponse({'error': 'Invalid script type'}, status=400)

            return JsonResponse({'correct_char': response[0], 'total': response[1], 'incorrect_list': response[2]})
        else:
            return JsonResponse({'error': 'Invalid request method'}, status=405)

    @action(methods=['post', 'get'], detail=False)
    def initialize(self, request):
        if request.method == 'POST':
            amount = request.data.get('amount')
            script_type = request.data.get('script_type')

            component = request.data.get('component')  # optional, e.g. 'match'

            if script_type != 'hiragana' and script_type != 'katakana':
                return JsonResponse({'error': 'Invalid script type'}, status=400)

            if component == 'match':
                char_list, romanji_list = initialize_match_lists(int(amount), script_type)
                return JsonResponse({'char_list': char_list, 'romanji_list': romanji_list})
            elif component is not None:
                return JsonResponse({'error': 'Invalid component'}, status=400)

            response = initialize_character_list(int(amount), script_type)
            return JsonResponse({'char_list': response})
        else:
            return JsonResponse({'error': 'Invalid request method'}, status=405)
        
    @action(methods=['post', 'get'], detail=False)
    def chart(self, request):
        if request.method == "GET":
            script_type = request.query_params.get('script_type')
            response = generate_chart(script_type)
            return JsonResponse({'chart': response, 'romanji': generate_chart_romanji(script_type)})
        else:
            return JsonResponse({'error': 'Invalid request method'}, status=405)
