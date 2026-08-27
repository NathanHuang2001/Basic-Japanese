from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ItemViewSet, RomanjiCheckViewSet

router = DefaultRouter()
router.register(r'items', ItemViewSet, basename='item')
router.register(r'check_romanji', RomanjiCheckViewSet, basename='check_romanji')

urlpatterns = [
    path('', include(router.urls))
]