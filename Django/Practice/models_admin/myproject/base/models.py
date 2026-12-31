from django.db import models

#2 new import statements
from decimal import Decimal
from django.core.validators import RegexValidator

# Create your models here.
class Department(models.Model):
    name=models.CharField(max_length=20, verbose_name='Department Name', 
                          unique=True, null=False, blank=False,
                          error_messages={
                              'unique':'this is  not unique',
                              'blank':'it should not be blank',
                              'max_length':'exceeded 20 char limit',
                          })
    
    class cat(models.TextChoices):
        arts='ART','arts',
        sciences='SCI','sciences',
        commerce='COM','commerce',
        engineering='ENG','engineering'
    
    category=models.CharField(max_length=20, verbose_name='Department Type/Category', 
                              blank=False, null=False, 
                              choices=cat.choices, default=cat.engineering)
    
    budget=models.DecimalField(max_digits=7,decimal_places=2,null=True,blank=True,
                               default=Decimal('0.00')) # be ause 0 is int and 0.00 is flaot 
    #both give type error ass we eed Decimal type ehre for Decimal FIeld

    created=models.DateField(auto_now_add=True)

    updated=models.DateField(auto_now=True)

    website=models.URLField(help_text="enter website link",
                            blank=True, null=True,
                            validators=[
                                RegexValidator(
                                    regex=r'https://www.[a-zA-Z-]+.mlacw.edu.in',
                                    message='Enter valid format - domain mlacw.edu.in',
                                    code='invalid website url',
                                )
                            ])
    
    funded=models.BooleanField(help_text='tells whether it is funded or not')

    net_growth=models.SmallIntegerField(help_text='net growth in department activities over 20 years')

    net_passed=models.BigIntegerField(help_text='net no of students passed')


    '''
    -- Create model Department
    --
    CREATE TABLE "base_department" ("id" integer NOT NULL PRIMARY KEY AUTOINCREMENT, 
    "name" varchar(20) NOT NULL UNIQUE, "category" varchar(20) NOT NULL,
      "budget" decimal NULL, "created" date NOT NULL, "updated" date NOT NULL,
        "website" varchar(200) NULL, "funded" bool NOT NULL, "net_growth" smallint NOT NULL, 
    "net_passed" bigint NOT NULL);
    COMMIT;    
    '''


    class Teacher(models.Model):
        name = models.CharField(unique=True, null=True, blank=False)
        address=models.TextField(null=True,blank=True)
        class dept(models.TextField):
            arts='ART','arts',
            sciences='SCI','sciences',
            commerce='COM','commerce',
            engineering='ENG','engineering'
        department=models.CharField()

