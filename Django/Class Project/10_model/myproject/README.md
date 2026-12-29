Microsoft Windows [Version 10.0.18362.1256]
(c) 2019 Microsoft Corporation. All rights reserved.

(myenv) C:\Users\Suranagi\Desktop\Learn Python FullStack\Django\Class Project\10_model\myproject>python manage.py startapp base

(myenv) C:\Users\Suranagi\Desktop\Learn Python FullStack\Django\Class Project\10_model\myproject>python manage.py makemigrations
Migrations for 'base':
  base\migrations\0001_initial.py
    + Create model Student

(myenv) C:\Users\Suranagi\Desktop\Learn Python FullStack\Django\Class Project\10_model\myproject>python manage.py migrate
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

(myenv) C:\Users\Suranagi\Desktop\Learn Python FullStack\Django\Class Project\10_model\myproject>python manage.py base 0001
Unknown command: 'base'
Type 'manage.py help' for usage.

(myenv) C:\Users\Suranagi\Desktop\Learn Python FullStack\Django\Class Project\10_model\myproject>python manage.py sqlmigrate base 0001
BEGIN;
--
-- Create model Student
--
CREATE TABLE "base_student" ("id" integer NOT NULL PRIMARY KEY AUTOINCREMENT, "name" varchar(50) NOT NULL, "cgpa" real NOT NULL);
COMMIT;

(myenv) C:\Users\Suranagi\Desktop\Learn Python FullStack\Django\Class Project\10_model\myproject>python manage.py makemigrations
No changes detected

(myenv) C:\Users\Suranagi\Desktop\Learn Python FullStack\Django\Class Project\10_model\myproject>python manage.py makemigrations      
It is impossible to add a non-nullable field 'marks' to student without specifying a default. This is because the database needs something to populate existing rows.
Please select a fix:
 1) Provide a one-off default now (will be set on all existing rows with a null value for this column)
 2) Quit and manually define a default value in models.py.
Select an option: 2         

(myenv) C:\Users\Suranagi\Desktop\Learn Python FullStack\Django\Class Project\10_model\myproject>python manage.py makemigrations
Migrations for 'base':
  base\migrations\0002_student_marks.py
    + Add field marks to student

(myenv) C:\Users\Suranagi\Desktop\Learn Python FullStack\Django\Class Project\10_model\myproject>python maange.py sqlmigrate base 0002
python: can't open file 'C:\\Users\\Suranagi\\Desktop\\Learn Python FullStack\\Django\\Class Project\\10_model\\myproject\\maange.py': [Errno 2] No such file or directory

(myenv) C:\Users\Suranagi\Desktop\Learn Python FullStack\Django\Class Project\10_model\myproject>python manage.py sqlmigrate base 0002
BEGIN;
--
-- Add field marks to student
--
CREATE TABLE "new__base_student" ("id" integer NOT NULL PRIMARY KEY AUTOINCREMENT, "marks" integer NOT NULL, "name" varchar(50) NOT NULL, "cgpa" real NOT NULL);
INSERT INTO "new__base_student" ("id", "name", "cgpa", "marks") SELECT "id", "name", "cgpa", 0 FROM "base_student";
DROP TABLE "base_student";
ALTER TABLE "new__base_student" RENAME TO "base_student";
COMMIT;

(myenv) C:\Users\Suranagi\Desktop\Learn Python FullStack\Django\Class Project\10_model\myproject>  


(myenv) C:\Users\Suranagi\Desktop\Learn Python FullStack\Django\Class Project\10_model\myproject>python manage.py migrate             
Operations to perform:
  Apply all migrations: admin, auth, base, contenttypes, sessions
Running migrations:
  Applying base.0002_student_marks... OK

(myenv) C:\Users\Suranagi\Desktop\Learn Python FullStack\Django\Class Project\10_model\myproject>