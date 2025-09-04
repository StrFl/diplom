from django.urls import path
from .views import *

from django.conf import settings
from django.conf.urls.static import static
import os

urlpatterns = [
    path('register/', RegisterView.as_view(), name='register'),
    path('login/', LoginView.as_view(), name='login'),
    path('logout/', LogoutView.as_view(), name='logout'),
    path('documents/<slug:document_slug>/download/', 
         DownloadDocumentAPIView.as_view(), name='download_document'),
    path('documents/', DocumentListAPIView.as_view(), name='document_list'),
    path('documents/filter/', DocumentFilterAPIView.as_view(), name='document_filter'),
    path('news/', NewsList.as_view(), name='news-list'),
    path('news/<slug:news_slug>/download/', NewsImage.as_view(), name='news-list'),
    path('news/<slug:slug>/', NewsDetail.as_view(), name='news-detail'),

] 