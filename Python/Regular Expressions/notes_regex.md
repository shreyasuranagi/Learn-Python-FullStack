# Regular expressions

**def** - Regex defines a pattern which is used to match against input string
- it contains a special equence of characters
- it uses re module
- == or in operator or substring can match char by char, but with regex we can match more complex patterns i.e., we can specify a pattern and we can find all substring sin string that amtch that pattern
- re module provides the functions and methods to implement pattern matching

## Metacharacters
special characters that have special meaning for pattern matching

1. [A-Z] - matches exactly one from uppercase class
2. [a-z] - matches exactly one from lowercase class
3. [0-9] - matches exactly one digit
4. [ - ]{n} - matches n no. of specified type of character
5. [ - ]{m,n} - matches any no. of characters from range of m to n
6. (+) -  1 to n no. of same characters( 1 or more)
7. (*) -  0 to n no. of same characters( 0 or more)
8. ? - 0 to 1 characters( 0 or 1)

\ for escaping OR for character class - special class
9. \d - 1 digit
10. \w - 1 alphabet/digit/_
11. \W - 1 non-alphabet (special char)
12. \s - 1 space
13. \S - 1 non-space

[[https://www.geeksforgeeks.org/python/python-regex/]]

**Function**	*Description*
re.search()	Searches for the first occurrence of a pattern anywhere in a string.

re.match()	Matches a pattern at the beginning of a string.

re.fullmatch()	Checks whether the complete string matches a pattern.

re.findall()	Returns all non-overlapping matches as a list.

re.sub()	Replaces matched portions with another string.