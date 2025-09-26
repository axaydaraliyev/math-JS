// ===================== 1. length =====================
// Masala 1: String uzunligini toping
function stringLength1(str) {
  return str.length;
}
// Input: "Salom" => Output: 5

// Masala 2: Ism uzunligi 10 dan katta yoki kichikligini tekshiring
function stringLength2(name) {
  return name.length > 10 ? "Uzun ism" : "Qisqa ism";
}
// Input: "Abdulloh" => Output: "Qisqa ism"


// ===================== 2. charAt() =====================
// Masala 1: "JavaScript" so'zining 4-indexidagi belgini qaytaring
function charAtExample1() {
  return "JavaScript".charAt(4);
}
// Output: "S"

// Masala 2: Ismning oxirgi harfini qaytaring
function charAtExample2(name) {
  return name.charAt(name.length - 1);
}
// Input: "Asad" => Output: "d"


// ===================== 3. charCodeAt() =====================
// Masala 1: "A" harfining Unicode qiymatini toping
function charCodeAt1() {
  return "A".charCodeAt(0);
}
// Output: 65

// Masala 2: "salom" so'zining 2-indexidagi belgining Unicode qiymatini toping
function charCodeAt2() {
  return "salom".charCodeAt(2);
}
// Output: 108


// ===================== 4. codePointAt() =====================
// Masala 1: 🙂 emoji codePoint qiymatini chiqaring
function codePointAt1() {
  return "🙂".codePointAt(0);
}

// Masala 2: "Hello" so'zidagi 1-indexdagi belgining codePoint qiymatini chiqaring
function codePointAt2() {
  return "Hello".codePointAt(1);
}


// ===================== 5. concat() =====================
// Masala 1: "Salom" va "Dunyo" so'zlarini birlashtiring
function concat1() {
  return "Salom".concat(" ", "Dunyo");
}

// Masala 2: Ism va familiyani concat yordamida birlashtiring
function concat2(firstName, lastName) {
  return firstName.concat(" ", lastName);
}


// ===================== 6. at() =====================
// Masala 1: "JavaScript" oxirgi belgisi
function at1() {
  return "JavaScript".at(-1);
}

// Masala 2: "Frontend" 2-indexdagi belgi
function at2() {
  return "Frontend".at(2);
}


// ===================== 7. [ ] =====================
// Masala 1: "Backend" 3-indexdagi belgi
function bracket1() {
  return "Backend"[3];
}

// Masala 2: "Developer" birinchi harfi
function bracket2() {
  return "Developer"[0];
}


// ===================== 8. slice() =====================
// Masala 1: "JavaScript" dan "Script" qismini ajrating
function slice1() {
  return "JavaScript".slice(4);
}

// Masala 2: Birinchi 5 ta belgini ajrating
function slice2(str) {
  return str.slice(0, 5);
}


// ===================== 9. substring() =====================
// Masala 1: "Frontend" dan "end" qismini ajrating
function substring1() {
  return "Frontend".substring(5, 8);
}

// Masala 2: "Salom Dunyo" dan "Salom" qismini ajrating
function substring2() {
  return "Salom Dunyo".substring(0, 5);
}


// ===================== 10. substr() =====================
// Masala 1: "JavaScript" substr(4, 6)
function substr1() {
  return "JavaScript".substr(4, 6);
}

// Masala 2: "Developer" oxirgi 3 ta belgisi
function substr2() {
  return "Developer".substr(-3);
}


// ===================== 11. toUpperCase() =====================
// Masala 1: "javascript" so'zini katta harflarga o'tkazing
function toUpperCase1() {
  return "javascript".toUpperCase();
}

// Masala 2: Ism-familiyani katta harfda chiqaring
function toUpperCase2(name) {
  return name.toUpperCase();
}


// ===================== 12. toLowerCase() =====================
// Masala 1: "HELLO WORLD" kichik harflarga o'tkazing
function toLowerCase1() {
  return "HELLO WORLD".toLowerCase();
}

// Masala 2: Emailni kichik harfda qaytaring
function toLowerCase2(email) {
  return email.toLowerCase();
}


// ===================== 13. isWellFormed() =====================
// Masala 1: "Salom" stringi well-formedligini tekshiring
function isWellFormed1() {
  return "Salom".isWellFormed();
}

// Masala 2: Noto'g'ri emoji stringini tekshiring
function isWellFormed2(str) {
  return str.isWellFormed();
}


// ===================== 14. toWellFormed() =====================
// Masala 1: Noto'g'ri kodlangan belgini to'g'rilang
function toWellFormed1() {
  return "\uD800".toWellFormed();
}

// Masala 2: "Hello\\uD800" ni to'g'ri stringga o'tkazing
function toWellFormed2() {
  return "Hello\uD800".toWellFormed();
}


// ===================== 15. trim() =====================
// Masala 1: "   Salom   " ni tozalang
function trim1() {
  return "   Salom   ".trim();
}

// Masala 2: Inputdagi probelni tozalang
function trim2(str) {
  return str.trim();
}


// ===================== 16. trimStart() =====================
// Masala 1: "   Dunyo" boshidagi bo'sh joylarni olib tashlang
function trimStart1() {
  return "   Dunyo".trimStart();
}

// Masala 2: Parolning boshidagi probellarni olib tashlang
function trimStart2(password) {
  return password.trimStart();
}


// ===================== 17. trimEnd() =====================
// Masala 1: "Salom   " oxiridagi probellarni olib tashlang
function trimEnd1() {
  return "Salom   ".trimEnd();
}

// Masala 2: Input oxiridagi probellarni olib tashlang
function trimEnd2(str) {
  return str.trimEnd();
}


// ===================== 18. padStart() =====================
// Masala 1: "7" ni "007" ko'rinishiga keltiring
function padStart1() {
  return "7".padStart(3, "0");
}

// Masala 2: "42" sonini uzunligi 5 bo'lishi uchun oldidan 0 qo'shing
function padStart2() {
  return "42".padStart(5, "0");
}


// ===================== 19. padEnd() =====================
// Masala 1: "Salom" ni uzunligi 10 bo'lishi uchun * bilan to'ldiring
function padEnd1() {
  return "Salom".padEnd(10, "*");
}

// Masala 2: Telefon raqamiga oxiridan 0000 qo'shing
function padEnd2(phone) {
  return phone.padEnd(phone.length + 4, "0");
}


// ===================== 20. repeat() =====================
// Masala 1: "*" belgisi 10 marta
function repeat1() {
  return "*".repeat(10);
}

// Masala 2: "Ha" so'zi 3 marta
function repeat2() {
  return "Ha".repeat(3);
}


// ===================== 21. replace() =====================
// Masala 1: "Salom Dunyo"dagi "Dunyo"ni "JavaScript"ga almashtiring
function replace1() {
  return "Salom Dunyo".replace("Dunyo", "JavaScript");
}

// Masala 2: Jumladagi birinchi bo'sh joyni - bilan almashtiring
function replace2(str) {
  return str.replace(" ", "-");
}


// ===================== 22. replaceAll() =====================
// Masala 1: "a-a-a-a" stringidagi barcha a ni b ga almashtiring
function replaceAll1() {
  return "a-a-a-a".replaceAll("a", "b");
}

// Masala 2: "Java Java Java"dagi barcha "Java"ni "JS"ga almashtiring
function replaceAll2() {
  return "Java Java Java".replaceAll("Java", "JS");
}


// ===================== 23. split() =====================
// Masala 1: "apple,banana,orange" ni massivga ajrating
function split1() {
  return "apple,banana,orange".split(",");
}

// Masala 2: "Hello World" ni bo'sh joy orqali massivga bo'ling
function split2() {
  return "Hello World".split(" ");
}
