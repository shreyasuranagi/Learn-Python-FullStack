from django.db import models

# Create your models here.

#defined the structure of table Student

class Student(models.Model):
    name = models.CharField(max_length=50, default=None)
    cgpa = models.FloatField()
    marks = models.IntegerField(default=0) #added after creating the model. either null=True OR default='_' because by defalt all columns are given not null 

class datatype(models.Model):
    #-----text fields(2)-----
    c1=models.CharField() # stores short text -> varchar
    c2=models.TextField() # stores large text -> text

    #-----number fields(6)-----
    c3=models.IntegerField() # to store whole number - "BigIntegerField, SmallIntegerField" -> integer
    c4=models.PositiveIntegerField() # to have only positive value -> integer unsigned
    c5=models.FloatField() # to store decimal values -> real
    c6=models.DecimalField(max_digits=5,decimal_places=2) # to store precise decimal values -> decimal
    
    #-----boolean value-----
    c7=models.BooleanField() # bool

    #-----email-----
    c8=models.EmailField() #-> varchar(254)

    #-----date and time(4)-----
    c9=models.DateField() # only for date ->date
    c10=models.TimeField() # only for time ->time
    c11=models.DateTimeField() # date and time ->datetime

    #-----url-----
    c12=models.URLField() # 200 -> varchar(200)

    #-----Files-----
    #c13=models.ImageField() #requires more setup and config, so it is commented 
    #c14=models.FileField()




#     this is presently configured to sqlie engine, query would be different acording to engine
# CREATE TABLE "base_datatype" ("id" integer NOT NULL
#                                    PRIMARY KEY AUTOINCREMENT, "c1" 
#                                    varchar NOT NULL, "c2" text NOT NULL,
#                                      "c3" integer NOT NULL, "c4" integer 
#                                      unsigned NOT NULL CHECK ("c4" >= 0), 
#                                      "c5" real NOT NULL, "c6" decimal NOT NULL, 
#                                      "c7" bool NOT NULL, "c8" varchar(254) NOT NULL,
#                                        "c9" date NOT NULL, "c10" time NOT NULL, "c11" 
#                                        datetime NOT NULL, "c12" varchar(200) NOT NULL);
# COMMIT;