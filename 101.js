// https://regex101.com/quiz/

// TODO: 7 8 9 11 13 14 15 16 17 18 19 20 21 22

// 1. Word Bondaries
/\bword\b/i // 11

// 2. Capitalizing I
/\bi\b/g // 8
I // 1
// 9

// 3. Uppercase Consonants
/[^-AEIOU[-ÿ]/g // 16

// 4. Retrieve Numbers
/\d+/g // 6

// 5. Whitespace
/\s{4,}/g // 9

// 6. Broken Keyboard
/(.)\1\1/g // 10
$1 // 2
// 12

// 7. Validate an IP
/^(?:(?:25[0-5]|2[0-4]\d|1\d\d|\d{1,2})\.?\b){4}$/ // 50/39

// 8. HTML Tags
/<?[^<>]*>|<[^>]*/gm // 20/14

// 9. Match an E-Mail (Simplified)
/^((?!\.)[\w\d](?!.*\.\.)[a-zA-Z0-9\.!#$%&'*+\-\/=?^_`{|}~]*[^\.\s])@([a-zA-Z][a-zA-Z\d-]+[a-zA-Z\d]+\.)+[a-zA-Z]{2,6}$/ // 120/45

// 10. Followed by #
/(.)(?=#)/g // 11

// 11. Validate Floating Point Numbers
/^[-+]?(\d+[,.]|\d*[.,]?\d+)(e[-+]?\d+)?$/i // 43/40

// 12. Match any number beetween 0-100
/\b(?<!-)(?:\d?\d|100)\b/g // 26
// /(?<= |^)\+?(?:100|\d\d?)\b/g // integer: 29

// 13. Match alternating 0s and 1s in any order
/^(1(?!1)|0(?!0))+$/g // 21/15
// /^1?(01)+0?\b|\b0?(10)+1?$|^[01]$/g // binary: 35

// 14. Spam Filter
/(?!.*(?:not allowed|filter|mirc)).*(?:http:\/\/|www\.|porn|credit card)/i // 75/71

// 15. Not Surrounded By Digits
/(?<!\d)\.|\.(?!\d)/g // 21
- // 1
// 22/20

// 16. Repeated Word
/\b(\w{4,})\b(?=(?:.*\b\1\b){2})(?!(?:.*\b\1\b){3})/gi // 54/41

// 17. Start before End
/^(?:(?!end).)*start/ // 21/20

// 18. Every other digit
/\G((.\D)*.)\d/gm // 17
$1* // 3
// 20/16

// 19. The Thousands
/(?=\b\d|\G)\d+?(?=(\d{3})+\b)/gmi // 34
$0, // 3
// 37/31

// 20. Quoted Text With Escapes
/^"((?:[^"\\]|\\.)*)"$/ // 23/20

// 21. Replace Text, Not Code
/(<.*?>|&\w+;)(*SKIP)(*F)|micro/g // 33
&micro; // 7
// 40/32

// 22. Tokenized List
// seens bugged
