data='''
employee mail 4456643456 id is pallavi@gmail.com   9876543212 TYP2697 Yashwanth123@gmail.com 
 PENT456   ashwini.k@pqr.in  99888776655  12-09-2026
'''
import re
#match phone number
# pattern=r'[0-9]{10}'
# phno = re.findall(pattern,data)
# print(phno) #['4456643456', '9876543212', '9988877665'] 

#employee id
# pattern=r'[A-Z]{3,4}[0-9]{3,4}'
# pattern=r'[A-Z]{3,4}\d+'
# empid = re.findall(pattern,data)
# print(empid) #['TYP2697', 'PENT456']

# #date
# pattern=r'\d{2}-\d{2}-\d{4}'
# dates = re.search(pattern,data)
# print(dates) # <re.Match object; span=(137, 147), match='12-09-2026'>

#email
# # pattern=r'[A-Z]*[a-z]*\d*.[a-z]+.com'
# pattern = r'\w+.\w+.com'
# emails = re.findall(pattern,data)
# print(emails) # ['pallavi@gmail.com', 'Yashwanth123@gmail.com']
