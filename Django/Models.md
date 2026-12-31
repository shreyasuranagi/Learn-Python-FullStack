Django does not convert your code into a single, fixed type of SQL. Instead, the Django ORM translates your Python models and queries into the specific SQL dialect required by whichever database engine you configure in your project's settings.py file

SQLite (Default): If you don't change any settings, Django defaults to SQLite (django.db.backends.sqlite3), generating SQLite-flavored SQL.

Oracle: Using django.db.backends.oracle, it generates Oracle SQL (PL/SQL).

• None is often grouped with booleans. While None represents the absence of a value (like "unknown" or "null"), its data type is NoneType, not bool. However, when evaluated in a condition, bool(None) returns False.
• Three-valued logic is a common pattern. In databases (like SQL) or data analysis (like pandas), you often need to represent Yes, No, and Unknown. Developers simulate this in Python using True, False, and None (or an Enum), checking explicitly for is None.

• Each database engine adds its own slang, specific data types, and unique functions to standard SQL to match how that specific engine is built under the hood.


Dates and Times: SQLite stores dates as plain text strings (TEXT) or numbers, whereas other dialects have dedicated DATE and TIMESTAMP types.

Why Django Matters Here

This is the main reason developers love using the Django ORM. You just write models.BooleanField() or models.AutoField() in Python once. If you run your app locally with SQLite, Django translates that into INTEGER and AUTOINCREMENT. If you later move your app to a live server running PostgreSQL, Django automatically translates that exact same Python code into BOOLEAN and SERIAL without you having to rewrite your queries.

# attributes -

superuser - id, password, lastlogin, issuperuser, username, username , lastname, isstaff, is active date joined, first name

The objective is to create models that you can refer to in future projects and understand:

Common field attributes – applicable to almost every Django field.

Data-type-specific attributes – such as max_length, max_digits, decimal_places, upload_to, etc.

Validation attributes – validators, choices, blank, null, etc.

Database-related attributes – db_index, db_column, db_comment, db_tablespace, etc.

Python/Django behaviour attributes – default, editable, auto_created, serialize, etc.

Model-level attributes – Meta, constraints, indexes, ordering, and mo

