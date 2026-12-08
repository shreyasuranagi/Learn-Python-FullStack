import sqlite3 

## CONNECTION AND CURSOR
# conn = sqlite3.connect(r'C:\Users\Suranagi\Desktop\Learn Python FullStack\Python\Sql_connection\product.db')
# print(conn)
# print(str(conn))

# p=conn.cursor()
# print(p)
# print(str(p))

# conn.close()
# conn.commit()

#############

## CREATE TABLE
# print(p.execute("create table Products(id number, name varchar, 'brand_name' varchar, price number)"))
# conn.commit()
# conn.close()

########

## INSERT INTO TABLE VALUES
# conn = sqlite3.connect(r'C:\Users\Suranagi\Desktop\Learn Python FullStack\Python\Sql_connection\product.db')
# p=conn.cursor()
# # p.execute('delete from Products')
# p.execute("insert into Products values(1,'milk','Nandini',54)")
# p.execute("insert into Products values(2,'apple','Fuji',34)")
# p.execute("insert into Products values(3,'dark chocolate','Dairy milk',25)")

# conn.commit()
# conn.close()

#############

## SELECT * - TO VIEW
# conn=sqlite3.connect(r'C:\Users\Suranagi\Desktop\Learn Python FullStack\Python\Sql_connection\product.db')
# p=conn.cursor()

# data=p.execute('select * from Products')
# print(data) # <sqlite3.Cursor object at 0x000001F7CF82BF40> 
# print(list(data)) # [(1, 'milk', 'Nandini', 54), (2, 'apple', 'Fuji', 34), (3, 'dark chocolate', 'Dairy milk', 25)]
# print(tuple(data)) # ()

# # print(tuple(data)) # ((1, 'milk', 'Nandini', 54), (2, 'apple', 'Fuji', 34), (3, 'dark chocolate', 'Dairy milk', 25))
# # print(list(data)) # []

# conn.commit()
# conn.close()

##############

# ## FETCH METHODS

# conn=sqlite3.connect(r'C:\Users\Suranagi\Desktop\Learn Python FullStack\Python\Sql_connection\product.db')

# cursor = conn.cursor() 

# data=cursor.execute('SELECT * from Products')

# print(data.fetchall()) #[(1, 'milk', 'Nandini', 54), (2, 'apple', 'Fuji', 34), (3, 'dark chocolate', 'Dairy milk', 25)]
# print(data.fetchone()) #None
# print(data.fetchmany(2)) #[]

# data2=cursor.execute('SELECT * from Products')
# print(data2.fetchmany(2)) #[(1, 'milk', 'Nandini', 54), (2, 'apple', 'Fuji', 34)]
# print(data2.fetchall()) #[(3, 'dark chocolate', 'Dairy milk', 25)] - ## FETCHEd the remaining
# print(data2.fetchone()) #None (nothing left to fetch)

# data3=cursor.execute('SELECT * from Products')
# print(data3.fetchone()) # (1, 'milk', 'Nandini', 54)
# print(data3.fetchone()) # (2, 'apple', 'Fuji', 34)
# print(data3.fetchall()) # [(3, 'dark chocolate', 'Dairy milk', 25)]


########

# FETCh with STORING - wrong


# conn=sqlite3.connect(r'C:\Users\Suranagi\Desktop\Learn Python FullStack\Python\Sql_connection\product.db')

# cursor = conn.cursor() 

# data=cursor.execute('SELECT * from Products')

# data_all=data.fetchall()
# # print(data_all.fetchall()) # AttributeError: 'list' object has no attribute 'fetchall' - cos it is now a list
# print(data_all) # [(1, 'milk', 'Nandini', 54), (2, 'apple', 'Fuji', 34), (3, 'dark chocolate', 'Dairy milk', 25)]

# data_one=data.fetchone()
# print(data_one) #None - cos fetchall has emptied data

# data_many = data.fetchmany()
# print(data_many) # []

# conn.commit()
# conn.close()

'''
basically, once we use any of the fetmethods to extract the data fromm the Cursor object, it moves the cursor pointer
any further fetch method calls operate from the new cursor position/row position.
solution - execute select * form table - again and then fetch
'''

###########


## FINAL FETCH - using list and indexing

# conn=sqlite3.connect(r'C:\Users\Suranagi\Desktop\Learn Python FullStack\Python\Sql_connection\product.db')

# cursor = conn.cursor() 

# data=cursor.execute('SELECT * from Products')

# data_all=data.fetchall() 
# data_all=list(data_all)

# #print all rows
# print(data_all)

# # get row by row
# print('row by row')
# for row in data_all:
#     print(row)

# # simulate getting onyl first 2 records:
# print('first 2 rows')
# for i in range(2):
#     print(data_all[i])

# conn.commit()
# conn.close()