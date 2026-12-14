// Recorded from reviewed examples by tests/python-depth-reference.mjs --capture
export const referenceRun = {
  "version": "3.13.2",
  "examples": 117,
  "checksum": "1a0ea52cfec1ec3b3a0b865099f072e76c145f9afbe6d26f7174ff5916945bb8",
  "messages": {
    "indentation": "IndentationError: expected an indented block after 'if' statement on line 2",
    "assignment": "NameError: name 'Count' is not defined. Did you mean: 'count'?",
    "types": "ValueError: invalid literal for int() with base 10: 'EAST'",
    "operators": "TypeError: can only concatenate str (not \"int\") to str",
    "loops": "NameError: name 'size' is not defined. Did you mean: 'slice'?",
    "bytes": "ValueError: bytes must be in range(0, 256)",
    "first-line": "SyntaxError: unterminated string literal (detected at line 1)",
    "division": "ZeroDivisionError: integer division or modulo by zero",
    "strings": "IndexError: string index out of range",
    "lists": "TypeError: object of type 'NoneType' has no len()",
    "tuples": "ValueError: too many values to unpack (expected 2)",
    "dictionaries": "KeyError: 'W'",
    "functions": "TypeError: add() missing 1 required positional argument: 'b'",
    "scope": "UnboundLocalError: cannot access local variable 'n' where it is not associated with a value",
    "modules": "NameError: name 'ceil' is not defined",
    "exceptions": "ValueError: invalid literal for int() with base 10: 'N'",
    "files": "ValueError: I/O operation on closed file",
    "objects": "AttributeError: 'Desk' object has no attribute 'count'",
    "encoding": "UnicodeDecodeError: 'utf-8' codec can't decode byte 0xd9 in position 0: unexpected end of data",
    "buffer": "ValueError: byte must be in range(0, 256)",
    "records": "IndexError: index out of range",
    "compare-captures": "IndexError: index out of range",
    "recursion": "RecursionError: maximum recursion depth exceeded",
    "lambda": "TypeError: len() takes exactly one argument (0 given)",
    "headers": "struct.error: unpack requires a buffer of 2 bytes"
  }
};
