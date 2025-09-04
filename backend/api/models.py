from django.db import models
from django.utils.text import slugify
import uuid

class Document(models.Model):
    title = models.CharField(max_length=200)
    file = models.FileField(upload_to='documents/')
    created_at = models.DateTimeField(auto_now_add=True)
    slug = models.SlugField(blank=True)
    fileType = models.CharField(max_length=100, default='приказ')
    date = models.CharField(max_length=100, default='01.01.1970')

    def save(self, *args, **kwargs):
        if not self.slug:
            base_slug = slugify(self.title)
            unique_slug = base_slug
            print(f"Generated slug: {unique_slug}")
            while Document.objects.filter(slug=unique_slug).exists():
                unique_slug = f"{base_slug}-{uuid.uuid4().hex[:8]}"
            self.slug = unique_slug
        print(f"Generated slug: {self.slug}")
        super().save(*args, **kwargs)

    def __str__(self):
        return self.title
    

class News(models.Model):
    title = models.CharField(max_length=200)
    content = models.TextField()
    published_at = models.DateTimeField(auto_now_add=True)
    slug = models.SlugField(blank=True)
    image = models.FileField(upload_to='news/images/')

    def save(self, *args, **kwargs):
        if not self.slug:
            base_slug = slugify(self.title)
            unique_slug = base_slug
            print(f"Generated slug: {unique_slug}")
            while Document.objects.filter(slug=unique_slug).exists():
                unique_slug = f"{base_slug}-{uuid.uuid4().hex[:8]}"
            self.slug = unique_slug
        print(f"Generated slug: {self.slug}")
        super().save(*args, **kwargs)

    def __str__(self):
        return self.title