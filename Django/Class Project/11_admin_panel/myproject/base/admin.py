from django.contrib import admin
from .models import nothing

# to customize the admin panel - inherit from modeladmin class
# to apply the customization to a specific model we need to register 
class nothingAdmin(admin.ModelAdmin):
    list_display=['name','age','gender']
    search_fields=['name','gender','age']
    list_filter=['age','gender']
    list_per_page=5
    ordering=['-age','gender'] 
    list_display_links=['gender'] 
    list_editable=['age','name'] # cannot be the display link


# Register your models here.
admin.site.register(nothing, nothingAdmin) 

# above line is to register the model, so it will be displayed in the ADMIN panel!

# here we are specifying that the customisations 'nothingAdmin' belongs to the nothign model and applies customization ONLY to this model
