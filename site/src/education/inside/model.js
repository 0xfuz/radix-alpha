export const numeric = (en, ar)=>({
    label: [
      en,
      ar
    ],
    type: "number"
  });
export const token = (en, ar)=>({
    label: [
      en,
      ar
    ],
    type: "token"
  });
export const refs = {
  struct: [
    "Python · struct",
    "https://docs.python.org/3/library/struct.html"
  ],
  counter: [
    "Python · Counter",
    "https://docs.python.org/3/library/collections.html#collections.Counter"
  ],
  c: [
    "WG14 · N1570 §§6.2.4, 6.5.6, 6.7.2.1",
    "https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf"
  ],
  intel: [
    "Intel SDM · Vol. 2 (LEA, CMP, SETcc, RET)",
    "https://www.intel.com/content/www/us/en/developer/articles/technical/intel-sdm.html"
  ],
  abi: [
    "System V AMD64 psABI · §§3.2.2–3.2.3",
    "https://gitlab.com/x86-psABIs/x86-64-ABI"
  ],
  asan: [
    "Clang · AddressSanitizer",
    "https://clang.llvm.org/docs/AddressSanitizer.html"
  ],
  afl: [
    "AFL++ · interpreting the status screen",
    "https://aflplus.plus/docs/status_screen/"
  ],
  gcc: [
    "GCC · compilation stages",
    "https://gcc.gnu.org/onlinedocs/gcc/Overall-Options.html"
  ],
  clang: [
    "Clang · compiler driver",
    "https://clang.llvm.org/docs/CommandGuide/clang.html"
  ]
};
