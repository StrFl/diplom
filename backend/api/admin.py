from django.contrib import admin
from .models import *

admin.site.site_header = "Административная панель сайта для клиентов ИФНС"
admin.site.site_title = "Административная панель"
admin.site.index_title = "Управление данными"

admin.site.register(Document)
admin.site.register(News)
