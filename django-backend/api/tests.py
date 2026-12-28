from django.test import TestCase
from rest_framework.test import APIClient
from rest_framework import status
from django.urls import reverse

class RomanjiViewSetTest(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.check_url = reverse('romanji-check')
        self.initialize_url = reverse('romanji-initialize')

    def test_check_hiragana_correct(self):
        data = {
            'input_char': ['a', 'i'],
            'answer_char': ['あ', 'い'],
            'script_type': 'hiragana'
        }
        response = self.client.post(self.check_url, data, format='json')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.json()['correct_char'], 2)
        self.assertEqual(response.json()['total'], 2)
        self.assertEqual(response.json()['incorrect_list'], [])

    def test_check_katakana_correct(self):
        data = {
            'input_char': ['a', 'i'],
            'answer_char': ['ア', 'イ'],
            'script_type': 'katakana'
        }
        response = self.client.post(self.check_url, data, format='json')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.json()['correct_char'], 2)
        self.assertEqual(response.json()['total'], 2)
        self.assertEqual(response.json()['incorrect_list'], [])

    def test_check_hiragana_incorrect(self):
        data = {
            'input_char': ['i'],
            'answer_char': ['あ'],
            'script_type': 'hiragana'
        }
        response = self.client.post(self.check_url, data, format='json')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.json()['correct_char'], 0)
        self.assertEqual(response.json()['total'], 1)
        self.assertEqual(response.json()['incorrect_list'], ['あ'])

    def test_check_katakana_incorrect(self):
        data = {
            'input_char': ['i'],
            'answer_char': ['ア'],
            'script_type': 'katakana'
        }
        response = self.client.post(self.check_url, data, format='json')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.json()['correct_char'], 0)
        self.assertEqual(response.json()['total'], 1)
        self.assertEqual(response.json()['incorrect_list'], ['ア'])

    def test_check_mismatched_lengths(self):
        data = {
            'input_char': ['i', 'b', 'c'],
            'answer_char': ['あ'],
            'script_type': 'hiragana'
        }
        response = self.client.post(self.check_url, data, format='json')
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)

    def test_check_hiragana_invalid_character(self):
        data = {
            'input_char': ['a'],
            'answer_char': ['ba'],
            'script_type': 'hiragana'
        }
        response = self.client.post(self.check_url, data, format='json')
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)

    def test_check_katakana_invalid_character(self):
        data = {
            'input_char': ['a'],
            'answer_char': ['ba'],
            'script_type': 'katakana'
        }
        response = self.client.post(self.check_url, data, format='json')
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)

    def test_initialize_hiragana(self):
        data = {
            'amount': 5,
            'script_type': 'hiragana'
        }
        response = self.client.post(self.initialize_url, data, format='json')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.json()['char_list']), 5)

    def test_initialize_katakana(self):
        data = {
            'amount': 5,
            'script_type': 'katakana'
        }
        response = self.client.post(self.initialize_url, data, format='json')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.json()['char_list']), 5)

    def test_initialize_max(self):
        data = {
            'amount': 1000,
            'script_type': 'hiragana'
        }
        response = self.client.post(self.initialize_url, data, format='json')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.json()['char_list']), 104)  # Should be limited to 104 characters
class InitializeMatchTest(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.initialize_url = reverse('romanji-initialize')
    def test_match_lists_pair_up(self):
        from .utils import hiragana_hashmap
        data = {'amount': 10, 'script_type': 'hiragana', 'component': 'match'}
        response = self.client.post(self.initialize_url, data, format='json')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        chars = response.json()['char_list']
        readings = response.json()['romanji_list']
        self.assertEqual(len(chars), 10)
        self.assertEqual(sorted(readings), sorted(hiragana_hashmap[c] for c in chars))
    def test_match_katakana(self):
        data = {'amount': 5, 'script_type': 'katakana', 'component': 'match'}
        response = self.client.post(self.initialize_url, data, format='json')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.json()['romanji_list']), 5)
    def test_without_component_has_no_romanji_list(self):
        data = {'amount': 5, 'script_type': 'hiragana'}
        response = self.client.post(self.initialize_url, data, format='json')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertNotIn('romanji_list', response.json())
    def test_invalid_component(self):
        data = {'amount': 5, 'script_type': 'hiragana', 'component': 'unknown'}
        response = self.client.post(self.initialize_url, data, format='json')
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
    def test_match_invalid_script(self):
        data = {'amount': 5, 'script_type': 'kanji', 'component': 'match'}
        response = self.client.post(self.initialize_url, data, format='json')
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
class ChartViewTest(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.chart_url = reverse('romanji-chart')
    def test_chart_hiragana(self):
        response = self.client.get(self.chart_url, {'script_type': 'hiragana'})
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.json()['chart']), 104)
        self.assertEqual(response.json()['chart'][:2], ['あ', 'い'])
    def test_chart_katakana(self):
        response = self.client.get(self.chart_url, {'script_type': 'katakana'})
        self.assertEqual(response.json()['chart'][:2], ['ア', 'イ'])
    def test_chart_romanji_lines_up_with_chart(self):
        from .utils import hiragana_hashmap
        response = self.client.get(self.chart_url, {'script_type': 'hiragana'})
        chart = response.json()['chart']
        romanji = response.json()['romanji']
        self.assertEqual(len(romanji), len(chart))
        self.assertEqual(romanji, [hiragana_hashmap[c] for c in chart])
    def test_chart_post_not_allowed(self):
        response = self.client.post(self.chart_url, {'script_type': 'hiragana'}, format='json')
        self.assertEqual(response.status_code, status.HTTP_405_METHOD_NOT_ALLOWED)