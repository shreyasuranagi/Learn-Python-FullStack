# 1. Custom Countdown Iterator Class
# Implement a custom iterator class Countdown that takes a starting integer and yields numbers down to 0, 
# implementing both __iter__() and __next__() magic methods.

class Countdown:
    def __init__(self,n):
        # self.n=list(range(0,n)) # beats the purpose of an iterator 
        self.i=n

    def __iter__(self):
        return self 

    def __next__(self):
        
        # if self.i<=0:
        #     raise StopIteration
        # else:
        #     self.i -= 1
        #     return self.i

        #OR-
        if self.i<0:
            raise StopIteration
        else:
            val=self.i 
            self.i -= 1
            return val


c1=Countdown(10)
print(c1)
# print(list(c1))

for i in c1:
    print(i)

# OUTPUT-
'''
10
9
8
7
6
5
4
3
2
1
0

'''
###
'''
HOW IT WORKS

create a Countdown object c1 -> with 10 will create c1.i=11

when for loop executes:
1. for loop first calls iter(c1) -> which calls __iter__(c1)
this initializes and creates the iterator ,and returns it to the for loop

2. for loop uses this returned c1 as iterator for looping; as Python  now treats the same c1 object as iterator

3. Python's for loop controller will now call next(c1) repeatedly ; next(c1) internally calls __next__(c1)

4. if exhausted it raises StopIterationError - for loop catches it handles it without showing us any error and it stop loop execution

'''


# consuming iterators

c2=Countdown(5)
var=iter(c2)
print(next(var)) #5
next(var)
next(var)
print(next(var)) #2

l=iter({'ball','toy','cat','dog','apple'})
var2=iter(l)
next(var2)
next(var2)
print(next(var2))