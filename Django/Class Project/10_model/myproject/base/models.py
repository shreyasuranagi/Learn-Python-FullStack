from django.db import models

# Create your models here.

#defined the structure of table Student

class Student(models.Model):
    name = models.CharField(max_length=50, default=None)
    cgpa = models.FloatField()
    marks = models.IntegerField(default=0) #either null=True OR default='_' because by defalt all columns are given not null 
