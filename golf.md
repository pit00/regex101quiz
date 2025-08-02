# https://alf.nu/RegexGolf

## Classic

1. Warmup [3]

`foo`

2. Anchors [2]

`k$`

3. It never ends [3]

`u\b`

4. Ranges [8]

`^[a-f]*$`

5. Backrefs [9]

`(...).*\1`

6. Abba [14]

`^(?!(.)+\1)|ef`

7. A man, a plan [13]

`^(.)[^p].*\1$`

8. Prime [14]

`^(?!(..+)\1+$)`

9. Four [11]

`/(.)(.\1){3}/g`

10. Order [11]

`^.{5}[^e]?$`

11. Triples [34]

`00($|3|6|9|12|15)|4.2|.1.+4|55|.17`

12. Glob [23]

`ai|c$|^p|[bcnrw][bnopr]`

13. Balance [26]

`.{37}|^(<(..(?!<.>$))*>)*$`

14. Powers [17]

`^(?!(.(..)+)\1*$)`

15. Long count [14]

`((.+)0\2+1){8}`

16. [23]

`.r.{32}r|a.{10}te|n.n..`

17. Powers [22]

`^(?!((...)+.|..|)\1*$)`

18. qntm [8]

`a|c|^.?$`

## Teukon

<!-- will not dumb blacklist anymore -->

1. Subtraction [20]

`^(.+)(.+) - \1 = \2$`

2. Typist [15]

`^[a-gq-tvwxz]+$`

3. Addition [23]

`^(.*)(.*)(.*) = \3\2\1$`

4. Anyway [32]

`^[aeiouy]?(.[aeiouy])+[^aeiou]?$`

5. Tic-tac-toe [31]

`(\w)(\1|..(\1|.\1.|..\1..)..)\1`

6. Modulus [92]

`^(.*)\1?(.*) % \1 = \2$`
<!-- "correct" cases -->

`^(?!x{14})(.*)\1{1,}(.*) % \1 = \2$`
<!-- "correct" cases 2 -->

`^(?!(.+) % \1 )(.*) % (.*) = \2$`
<!-- 2 cases (5 % 10 = 5 and 5 % 5 = 5 ) -->

`^(.*)\1?(.*) % \1 = \2$|^(?!x{14})(.*)\3{1,}(.*) % \3 = \4$|^(?!(.+) % \5 )(.*) % (.*) = \6$`
<!-- result -->

7. Matryoshka
