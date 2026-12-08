'''
1. **Automated Log File Sanitizer & PII Redactor**
    - *Context*: In your job, production server logs often accidentally 
    capture sensitive customer information (like email addresses or phone numbers). 
    Write a script that scans text log files line by line and replaces any valid email 
    address or 10-digit phone number with masking characters (like `[REDACTED_EMAIL]` or
      `[REDACTED_PHONE]`) using string methods, loops, and conditional checks with and without
        regex libraries.
'''

text_log = '''
This is a server log
suranagis@outlook.com accessed /users at 19:04:00
server responded with 200 OK
server201 requested /products at 19:32:01
server responsed with 400
server sent OTP to 91234671890 
'''

#USING REGEX

import re 

email_pattern=r'\w+@[a-z]+.com'
phone_pattern = r"[1-9][0-9]{9}"

print(re.search(email_pattern,text_log))

def redact_emails(pattern,textlog):
    for e in re.findall(pattern,textlog):
        textlog.replace()
redact_emails(email_pattern,text_log)