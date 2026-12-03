# Program Pattern

### FLOWCHART SEGITIGA SAMA KAKI
```mermaid

flowchart LR

A@{ shape: circle, label: "Mulai"}
B@{ shape: rect, label: "stars = '''' "}
C@{ shape: rect, label: "i = 5"}
D@{ shape: diam, label: "i > 0?"}
TD@{ shape: rect, label: "spaces = '''' "}
E@{ shape: rect, label: "let j = 1"}
F@{ shape: diam, label: "j < i? "}
TF@{ shape: rect, label: "space + '' '' "}
G@{ shape: rect, label: "j++"}
FF@{ shape: rect, label: "stars = stars + ''* '' "}
H@{ shape: lean-l, label: "spaces + stars"}
I@{ shape: rect, label: "i--"}
FD@{ shape: dbl-circ, label: "Selesai"}

A-->B
B-->C
C-->D
D--TRUE-->TD
TD-->E
E-->F
F--TRUE-->TF
TF-->G
G-->E
F--FALSE-->FF
FF-->H
H-->I
I-->C
D--FALSE-->FD
```

### FLOWCHART PERSEGI

```mermaid

flowchart LR

A@{ shape: circle, label: "Mulai"}
B@{ shape: rect, label: " i = 5"}
C@{ shape: diam, label: "i > 0?"}
TC@{ shape: rect, label: "stars2 = '''' "}
D@{ shape: rect, label: "j = 5"}
E@{ shape: diam, label: "j > 0? "}
TE@{ shape: diam, label: "i === 5 || i === 1 || j === 5 || j === 1 "}
TTE@{ shape: rect, label: "stars2 = stars2 + ''* ''"}
FTE@{ shape: rect, label: "stars2 = stars2 + ''  ''"}
F@{ shape: lean-l, label: "stars2"}
G@{ shape: rect, label: "i--"}
I@{ shape: rect, label: "j--"}
FC@{ shape: dbl-circ, label: "Selesai"}

A-->B
B-->C
C--TRUE-->TC
TC-->D
D-->E
E-- TRUE -->TE
TE-- TRUE -->TTE
TTE-->I
I-->D
TE--FALSE-->FTE
FTE-->I
E--FALSE-->F
F-->G
G-->B
C--FALSE-->FC
```

### FLOWCHART CHECKBOX

```mermaid

flowchart LR

A@{ shape: circle, label: "Mulai"}
B@{ shape: rect, label: "i = 5"}
C@{ shape: diam, label: "i > 0?"}
TC@{ shape: rect, label: " stars3 = '''' "}
D@{ shape: rect, label: " j = 5"}
E@{ shape: diam, label: "j > 0? "}
TE@{ shape: diam, label: "i === 5 || i === 1 || j === 5 || j === 1 || i === j || i + j === 6"}
TTE@{ shape: rect, label: "stars3 = stars3 + ''* ''"}
FTE@{ shape: rect, label: "stars3 = stars3 + ''  ''"}
F@{ shape: lean-l, label: "stars3"}
G@{ shape: rect, label: "i--"}
I@{ shape: rect, label: "j--"}
FC@{ shape: dbl-circ, label: "Selesai"}

A-->B
B-->C
C--TRUE-->TC
TC-->D
D-->E
E-- TRUE -->TE
TE-- TRUE -->TTE
TTE-->I
I-->D
TE--FALSE-->FTE
FTE-->I
E--FALSE-->F
F-->G
G-->B
C--FALSE-->FC
```
### FLOWCHART SEGITIGA SIKU-SIKU TERBALIK

```mermaid

flowchart LR

A@{ shape: circle, label: "Mulai"}
B@{ shape: rect, label: "i = 5"}
C@{ shape: diam, label: "i > 0?"}
TC@{ shape: rect, label: "stars4 = '''' "}
D@{ shape: rect, label: " j = 0"}
E@{ shape: diam, label: "j < i? "}
TE@{ shape: rect, label: "stars4 = stars4 + ''* '' "}
F@{ shape: lean-l, label: "stars4"}
G@{ shape: rect, label: "i--"}
I@{ shape: rect, label: "j++"}
FC@{ shape: dbl-circ, label: "Selesai"}

A-->B
B-->C
C--TRUE-->TC
TC-->D
D-->E
E-- TRUE -->TE
TE-->I
I-->D
E--FALSE-->F
F-->G
G-->B
C--FALSE-->FC
```
