"""Small data-only KiCad S-expression reader. No board import or routing reuse."""
import re,json

def parse(text):
    tokens=re.findall(r'"(?:\\.|[^"\\])*"|[()]|[^\s()]+',text)
    stack=[]; root=None
    for t in tokens:
        if t=='(':
            item=[]
            if stack: stack[-1].append(item)
            else: root=item
            stack.append(item)
        elif t==')':stack.pop()
        else:
            if t.startswith('"'):value=json.loads(t)
            else:
                try:value=float(t)
                except ValueError:value=t
            stack[-1].append(value)
    return root

def fields(node,key):return [n for n in node[1:] if isinstance(n,list) and n and n[0]==key]
def field(node,key,default=None):
    matches=fields(node,key)
    return matches[0][1:] if matches else default
