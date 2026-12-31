from django.db import models

# Create your models here.
class nothing(models.Model):
    name = models.CharField(max_length=50)
    age = models.PositiveIntegerField(max_length=3) #maxlength wont work here
    # class gen(models.TextChoices): # used to define the choices
    #     male = 'm','Male'
    #     female = 'f','Female'
    #gender = models.CharField(choices=gen.choices) # to actually create the field having choices by using the class contianign the defined choices
    
    gender = models.CharField(choices=[('male','Male'),('female','Female')])
    
