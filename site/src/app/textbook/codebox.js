import { escape } from "../../design/ui.js";
export const language = {
  python: "Python",
  c: "C",
  assembly: "x86-64"
};
const lex = {
  python: /#.*|"(?:\\.|[^"\\])*"?|'(?:\\.|[^'\\])*'?|\b(?:print|def|return|if|elif|match|case|super|min|tuple|while|break|continue|pass|class|import|from|as|with|and|or|not|is|True|False|type|int|str|float|bool|len|bytes|set|bytearray|range|enumerate|else|for|in|None|raise|try|except|finally|assert|yield|lambda)\b|\b(?:0b[01]+|0x[0-9a-fA-F]+|\d+(?:\.\d+)?)\b|==|!=|<=|>=|<<|>>|[|&%<>=*+(),:.{}\[\]\/-]/g,
  c: /\/\/.*|#include|'(?:\\.|[^'\\])*'?|"(?:\\.|[^"\\])*"?|\b(?:void|unsigned|signed|short|long|char|int|float|double|return|struct|union|typedef|sizeof|if|else|for|while|break|continue|const|static|switch|case|size_t|FILE|NULL|EOF|_Alignof)\b|\b(?:0x[0-9A-Fa-f]+|\d+(?:\.\d+)?)[uU]?\b|[&|!%<>.\/=+;(){},*\[\]-]/g,
  assembly: /#.*|\b(?:mov|movzx|movsx|movsxd|lea|inc|dec|shl|shr|imul|setae|setb|sete|sets|nop|js|add|sub|cmp|test|xor|and|or|jmp|je|jne|jae|jl|jb|jz|jnz|push|pop|call|ret|ax|ah|al|eax|rax|rbx|rcx|rdx|rsp|rbp|rsi|rdi|ebx|ecx|edx|edi|esi|rip|r8|r9|r10|r10d|dword|qword|word|byte|ptr)\b|\b(?:0x[a-f0-9]+|\d+)\b|[,\[\]+*:]/gi
};
export function highlighted(line, lang) {
  let end = 0, html = "";
  for (const m of line.matchAll(lex[lang])){
    const s = m[0], kind = s === "#include" ? "word" : /^(#|\/\/)/.test(s) ? "comment" : /^["']/.test(s) ? "string" : /^\d/.test(s) ? "number" : /^(True|False|None)$/.test(s) ? "literal" : /^(print|type|int|str|bool|float|len|bytes|set|bytearray|range|enumerate)$/.test(s) && lang === "python" ? "builtin" : /^\w/.test(s) ? "word" : "symbol";
    html += escape(line.slice(end, m.index)) + '<span class="tok-' + kind + '">' + escape(s) + "</span>";
    end = m.index + s.length;
  }
  return html + escape(line.slice(end));
}
export function codeBox(lines, course, file, lang, active = -1, tryHref) {
  return '<figure class="codebox" data-language="' + course + '" data-file="' + escape(file) + '"><figcaption><span dir="ltr">' + escape(file) + "</span><small>" + language[course] + '</small><button type="button" data-book="copy">' + (lang === "ar" ? "نسخ" : "Copy") + ("</button>" + (tryHref ? '<a class="code-try" href="' + escape(tryHref) + '">' + (lang === "ar" ? "جرّب بنفسك" : "Try it Yourself") + "</a>" : '<button class="code-try" type="button" data-source-transfer>' + (lang === "ar" ? "جرّب بنفسك" : "Try it Yourself") + "</button>") + "</figcaption>") + '<pre dir="ltr" tabindex="0"><code>' + lines.map((line, i)=>'<span class="code-row' + (i === active ? " is-active" : "") + '"><i aria-hidden="true">' + (i + 1) + "</i><span>" + highlighted(line, course) + "</span></span>").join("") + "</code></pre></figure>";
}
