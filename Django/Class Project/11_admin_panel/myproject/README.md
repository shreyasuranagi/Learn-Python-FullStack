
(myenv) C:\Users\Suranagi\Desktop\Learn Python FullStack\Django\Class Project\11_admin_panel\myproject>python 
manage.py makemigrations
System check identified some issues:

WARNINGS:
base.nothing.age: (fields.W122) 'max_length' is ignored when used with PositiveIntegerField.
        HINT: Remove 'max_length' from field
Migrations for 'base':
  base\migrations\0001_initial.py
    + Create model nothing

(myenv) C:\Users\Suranagi\Desktop\Learn Python FullStack\Django\Class Project\11_admin_panel\myproject>python 
manage.py sqlmigrate base 0001
System check identified some issues:

WARNINGS:
base.nothing.age: (fields.W122) 'max_length' is ignored when used with PositiveIntegerField.
        HINT: Remove 'max_length' from field
BEGIN;
--
-- Create model nothing
--
CREATE TABLE "base_nothing" ("id" integer NOT NULL PRIMARY KEY AUTOINCREMENT, "name" varchar(50) NOT NULL, "age" integer unsigned NOT NULL CHECK ("age" >= 0), "gender" varchar NOT NULL);
COMMIT;

(myenv) C:\Users\Suranagi\Desktop\Learn Python FullStack\Django\Class Project\11_admin_panel\myproject>python 
manage.py migrate
System check identified some issues:

WARNINGS:
base.nothing.age: (fields.W122) 'max_length' is ignored when used with PositiveIntegerField.
        HINT: Remove 'max_length' from field
Operations to perform:
  Apply all migrations: admin, auth, base, contenttypes, sessions
Running migrations:
  Applying contenttypes.0001_initial... OK
  Applying auth.0001_initial... OK
  Applying admin.0001_initial... OK
  Applying admin.0002_logentry_remove_auto_add... OK
  Applying admin.0003_logentry_add_action_flag_choices... OK
  Applying contenttypes.0002_remove_content_type_name... OK
  Applying auth.0002_alter_permission_name_max_length... OK
  Applying auth.0003_alter_user_email_max_length... OK
  Applying auth.0004_alter_user_username_opts... OK
  Applying auth.0005_alter_user_last_login_null... OK
  Applying auth.0006_require_contenttypes_0002... OK
  Applying auth.0007_alter_validators_add_error_messages... OK
  Applying auth.0008_alter_user_username_max_length... OK
  Applying auth.0009_alter_user_last_name_max_length... OK
  Applying auth.0010_alter_group_name_max_length... OK
  Applying auth.0011_update_proxy_permissions... OK
  Applying auth.0012_alter_user_first_name_max_length... OK
  Applying base.0001_initial... OK
  Applying sessions.0001_initial... OK

(myenv) C:\Users\Suranagi\Desktop\Learn Python FullStack\Django\Class Project\11_admin_panel\myproject>python 
manage.py makemigrations      
Traceback (most recent call last):
  File "C:\Users\Suranagi\Desktop\Learn Python FullStack\Django\Class Project\11_admin_panel\myproject\manage.py", line 22, in <module>
    main()
    ~~~~^^
  File "C:\Users\Suranagi\Desktop\Learn Python FullStack\Django\Class Project\11_admin_panel\myproject\manage.py", line 18, in main
    execute_from_command_line(sys.argv)
    ~~~~~~~~~~~~~~~~~~~~~~~~~^^^^^^^^^^
  File "C:\Users\Suranagi\Desktop\Learn Python FullStack\Django\Class Project\11_admin_panel\myenv\Lib\site-packages\django\core\management\__init__.py", line 443, in execute_from_command_line
    utility.execute()
    ~~~~~~~~~~~~~~~^^
  File "C:\Users\Suranagi\Desktop\Learn Python FullStack\Django\Class Project\11_admin_panel\myenv\Lib\site-packages\django\core\management\__init__.py", line 417, in execute
    django.setup()
    ~~~~~~~~~~~~^^
  File "C:\Users\Suranagi\Desktop\Learn Python FullStack\Django\Class Project\11_admin_panel\myenv\Lib\site-packages\django\__init__.py", line 24, in setup
    apps.populate(settings.INSTALLED_APPS)
    ~~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^
  File "C:\Users\Suranagi\Desktop\Learn Python FullStack\Django\Class Project\11_admin_panel\myenv\Lib\site-packages\django\apps\registry.py", line 116, in populate
    app_config.import_models()
    ~~~~~~~~~~~~~~~~~~~~~~~~^^
  File "C:\Users\Suranagi\Desktop\Learn Python FullStack\Django\Class Project\11_admin_panel\myenv\Lib\site-packages\django\apps\config.py", line 269, in import_models
    self.models_module = import_module(models_module_name)
                         ~~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^
  File "C:\Python313\Lib\importlib\__init__.py", line 88, in import_module
    return _bootstrap._gcd_import(name[level:], package, level)
           ~~~~~~~~~~~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "<frozen importlib._bootstrap>", line 1387, in _gcd_import
  File "<frozen importlib._bootstrap>", line 1360, in _find_and_load
  File "<frozen importlib._bootstrap>", line 1331, in _find_and_load_unlocked
  File "<frozen importlib._bootstrap>", line 935, in _load_unlocked
  File "<frozen importlib._bootstrap_external>", line 1026, in exec_module
  File "<frozen importlib._bootstrap>", line 488, in _call_with_frames_removed
  File "C:\Users\Suranagi\Desktop\Learn Python FullStack\Django\Class Project\11_admin_panel\myproject\base\models.py", line 4, in <module>
    class nothing(models.Model):
    ...<7 lines>...
        gender = models.CharField([('m','Male'),('f','Female')])
  File "C:\Users\Suranagi\Desktop\Learn Python FullStack\Django\Class Project\11_admin_panel\myproject\base\models.py", line 6, in nothing
    age = models.PositiveIntegerField(max_digits=3)
TypeError: Field.__init__() got an unexpected keyword argument 'max_digits'

# create super user

(myenv) C:\Users\Suranagi\Desktop\Learn Python FullStack\Django\Class Project\11_admin_panel\myproject>python 
manage.py createsuperuser
System check identified some issues:

WARNINGS:
base.nothing.age: (fields.W122) 'max_length' is ignored when used with PositiveIntegerField.
        HINT: Remove 'max_length' from field
Username (leave blank to use 'suranagi'): user1
Email address: 
Password: 
Password (again): 
The password is too similar to the username.
This password is too short. It must contain at least 8 characters.
Bypass password validation and create user anyway? [y/N]: y
Superuser created successfully.


(myenv) C:\Users\Suranagi\Desktop\Learn Python FullStack\Django\Class Project\11_admin_panel\myproject>python 
manage.py makemigrations
System check identified some issues:

WARNINGS:
base.nothing.age: (fields.W122) 'max_length' is ignored when used with PositiveIntegerField.
        HINT: Remove 'max_length' from field
Migrations for 'base':
  base\migrations\0002_alter_nothing_gender.py
    ~ Alter field gender on nothing

(myenv) C:\Users\Suranagi\Desktop\Learn Python FullStack\Django\Class Project\11_admin_panel\myproject>python 
manage.py migrate
System check identified some issues:

WARNINGS:
base.nothing.age: (fields.W122) 'max_length' is ignored when used with PositiveIntegerField.
        HINT: Remove 'max_length' from field
Operations to perform:
  Apply all migrations: admin, auth, base, contenttypes, sessions
Running migrations:
  Applying base.0002_alter_nothing_gender... OK