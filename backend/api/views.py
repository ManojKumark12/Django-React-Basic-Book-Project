from django.shortcuts import render
from .serializers import BookSerializer
from .models import Book
from rest_framework import generics

class BooksView(generics.ListCreateAPIView):
    queryset = Book.objects.all()  # Fetch all Book objects
    serializer_class = BookSerializer  # Use your serializer for validation & representation

# Create your views here.
