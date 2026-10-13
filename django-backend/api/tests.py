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