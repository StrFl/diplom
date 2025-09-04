from django.contrib.auth import login, logout
from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.views import APIView
from django.contrib.auth.models import User
from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.views import APIView
from django.contrib.auth import login, logout
from django_filters.rest_framework import DjangoFilterBackend

from rest_framework.permissions import AllowAny

from django.http import FileResponse
from django.shortcuts import get_object_or_404

from .serializers import *
from .filters import *
from .models import *

class RegisterView(generics.CreateAPIView):
    serializer_class = RegisterSerializer
    permission_classes = [AllowAny]  

class LoginView(APIView):
    permission_classes = [AllowAny]  

    def post(self, request, *args, **kwargs):
        serializer = LoginSerializer(data=request.data)
        if serializer.is_valid():
            user = serializer.validated_data
            login(request, user)
            return Response({"message": "Вы успешно вошли в систему"}, 
                            status=status.HTTP_200_OK)
        return Response(serializer.errors, 
                        status=status.HTTP_400_BAD_REQUEST)

class LogoutView(APIView):
    permission_classes = [AllowAny]  

    def post(self, request, *args, **kwargs):
        logout(request)
        return Response({"message": "Вы успешно вышли из системы"}, 
                        status=status.HTTP_200_OK)
    
class DownloadDocumentAPIView(APIView):
    permission_classes = [AllowAny]
    
    def get(self, request, document_slug):
        document = get_object_or_404(Document, slug=document_slug)
        document_file = document.file
        try:
            return FileResponse(open(document_file.path, 'rb'), 
                                as_attachment=True, filename=document_file.name)
        except FileNotFoundError:
            return Response({"error": "Файл не найден"}, 
                            status=status.HTTP_404_NOT_FOUND)
        
class DocumentListAPIView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        documents = Document.objects.all()
        serializer = DocumentSerializer(documents, many=True)
        return Response(serializer.data)

class DocumentFilterAPIView(generics.ListAPIView):
    permission_classes = [AllowAny]

    queryset = Document.objects.all()
    serializer_class = DocumentSerializer
    filter_backends = [DjangoFilterBackend]
    filterset_class = DocumentFilter


class NewsList(generics.ListCreateAPIView):
    permission_classes = [AllowAny]
    queryset = News.objects.all()
    serializer_class = NewsSerializer

    
class NewsImage(generics.ListCreateAPIView):
    permission_classes = [AllowAny]
    queryset = News.objects.all()
    serializer_class = NewsSerializer


    def get(self, request, news_slug):
        news = get_object_or_404(News, slug=news_slug)
        news_file = news.image
        try:
            return FileResponse(open(news_file.path, 'rb'), 
                                as_attachment=True, filename=news_file.name)
        except FileNotFoundError:
            return Response({"error": "Файл не найден"}, 
                            status=status.HTTP_404_NOT_FOUND)

class NewsDetail(generics.RetrieveAPIView):
    permission_classes = [AllowAny]
    queryset = News.objects.all()
    serializer_class = NewsSerializer
    lookup_field = 'slug'