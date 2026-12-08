# SQL Connection

module - sqlite3 module

### 1. connect()
1. connect() -is used to establish the connection between the python file and the database

```
import sqlite3
var1=sqlite3.connect('database.db')
```
### 2. cursor()
2. cursor() - It helps to get the pointer pointing to the particular position in the databse and execute sql queries
```
var2 = var1.cursor()
```
"cursor" in Python's sqlite3 module is a query-execution and row-iteration handle—not a file byte-offset pointer"cursor" in Python's sqlite3 module is a query-execution and row-iteration handle—not a file byte-offset pointer

sqlite3.Cursor does not have a .seek() or backward pointer method—it is a forward-only, single-pass iterator. Once rows are fetched from it, you cannot rewind or shift that iterator back to the start.


### 3.execute()
3. execute() - It is used to write the SQL query using the cursor
```
data=var2.execute("query")
print(list(data))
```
data - if using select * to retrieve data

list(data) empties the cursor object holding the data

calling it again will give [] as the cursor has moved to end
if you want to read it again-
    1. re-execute the select * query
    2. use fetchall on top of rows and the convert to list
    ```
    data=p.execute('select * from table')
    data=data.fetchall()
    print(list(data))
    ```


### 4.commit()
4. commit() - to save the changes
```
var1.commit()
```

### 5. close()
5. close() - to close the connection
```
var1.close()
```

### SQL Injection 

Never build SQL with f-strings or string concatenation using values that come from users. That opens your program to SQL injection, where a crafted value changes the meaning of your query. With placeholders, sqlite3 passes the values separately from the SQL, so they are always treated as data.

```
# Bad: never do this
# cursor.execute(f"SELECT * FROM SqliteDb_developers WHERE name = '{user_input}'")

# Good: qmark style placeholder
cursor.execute("SELECT id, name FROM SqliteDb_developers WHERE name = ?", (user_input,))
print(cursor.fetchone())

# Good: named style placeholder
cursor.execute("SELECT id, name FROM SqliteDb_developers WHERE id = :dev_id", {"dev_id": 2})
print(cursor.fetchone())
```


### fetch


| Method | Description | when no rows left | Use case |
| ---- | ---- | ---- | ---- | 
|fetchall() |	List of tuples of all remaining rows |	[]	| Small results you need all at once |
| fetchmany(size)|List of tuples of n remaining rows|[]	|Large results processed in batches |
|fetchone()	| One row (tuple) at a time|	None | Single-row lookups, such as by primary key |




