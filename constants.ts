export enum SupportedLanguage {
  CPP = 'C++',
  C = 'C',
  PYTHON = 'Python',
  JAVASCRIPT = 'JavaScript'
}

export const DEFAULT_TEMPLATES: Record<SupportedLanguage, string> = {
  [SupportedLanguage.CPP]: `#include <iostream>

int main() {
    std::cout << "Hello Boss, welcome to Big IDE React!" << std::endl;
    return 0;
}`,
  [SupportedLanguage.C]: `#include <stdio.h>

int main() {
    printf("Hello Boss, C is ready for you.\\n");
    return 0;
}`,
  [SupportedLanguage.PYTHON]: `def main():
    print("Hello Boss, Python is running smooth!")

if __name__ == "__main__":
    main()`,
  [SupportedLanguage.JAVASCRIPT]: `console.log("Hello Boss, JavaScript ready to roll!");`
};

export const LANGUAGE_KEYWORDS: Record<SupportedLanguage, string[]> = {
  [SupportedLanguage.CPP]: [
    'alignas', 'alignof', 'and', 'and_eq', 'asm', 'auto', 'bitand', 'bitor', 'bool', 'break', 'case', 'catch', 'char', 'char16_t', 'char32_t', 'class', 'compl', 'const', 'constexpr', 'const_cast', 'continue', 'decltype', 'default', 'delete', 'do', 'double', 'dynamic_cast', 'else', 'enum', 'explicit', 'export', 'extern', 'false', 'float', 'for', 'friend', 'goto', 'if', 'inline', 'int', 'long', 'mutable', 'namespace', 'new', 'noexcept', 'not', 'not_eq', 'nullptr', 'operator', 'or', 'or_eq', 'private', 'protected', 'public', 'register', 'reinterpret_cast', 'return', 'short', 'signed', 'sizeof', 'static', 'static_assert', 'static_cast', 'struct', 'switch', 'template', 'this', 'thread_local', 'throw', 'true', 'try', 'typedef', 'typeid', 'typename', 'union', 'unsigned', 'using', 'virtual', 'void', 'volatile', 'wchar_t', 'while', 'xor', 'xor_eq', 'std', 'iostream', 'vector', 'string', 'cout', 'cin', 'endl', 'include', 'main'
  ],
  [SupportedLanguage.C]: [
    'auto', 'break', 'case', 'char', 'const', 'continue', 'default', 'do', 'double', 'else', 'enum', 'extern', 'float', 'for', 'goto', 'if', 'int', 'long', 'register', 'return', 'short', 'signed', 'sizeof', 'static', 'struct', 'switch', 'typedef', 'union', 'unsigned', 'void', 'volatile', 'while', 'include', 'stdio', 'main', 'printf', 'scanf', 'malloc', 'free'
  ],
  [SupportedLanguage.PYTHON]: [
    'False', 'None', 'True', 'and', 'as', 'assert', 'async', 'await', 'break', 'class', 'continue', 'def', 'del', 'elif', 'else', 'except', 'finally', 'for', 'from', 'global', 'if', 'import', 'in', 'is', 'lambda', 'nonlocal', 'not', 'or', 'pass', 'raise', 'return', 'try', 'while', 'with', 'yield', 'print', 'len', 'range', 'open', 'int', 'str', 'float', 'list', 'dict', 'set', 'tuple'
  ],
  [SupportedLanguage.JAVASCRIPT]: [
    'await', 'break', 'case', 'catch', 'class', 'const', 'continue', 'debugger', 'default', 'delete', 'do', 'else', 'enum', 'export', 'extends', 'false', 'finally', 'for', 'function', 'if', 'implements', 'import', 'in', 'instanceof', 'interface', 'let', 'new', 'null', 'package', 'private', 'protected', 'public', 'return', 'super', 'switch', 'static', 'this', 'throw', 'try', 'true', 'typeof', 'var', 'void', 'while', 'with', 'yield', 'console', 'log', 'document', 'window', 'Array', 'Object', 'String', 'Number', 'Boolean', 'map', 'filter', 'reduce', 'forEach'
  ]
};