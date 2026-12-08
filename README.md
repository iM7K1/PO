# Web Security CTF (offline lab)

Browser-only labs. No internet, no real target. Same ten vulnerability types each
round; the flag hides differently, difficulty and order vary.

- Root     = Round 5  (same 10 questions, SHUFFLED order, fresh flags, new spots)
- round4/  = Round 4  (HARDER: an extra step on every challenge)
- round3/  = Round 3  (same 10 questions, flag hidden a different way)
- round2/  = Round 2  (same 10 questions, new scenarios)

## Run on Kali

    git clone https://github.com/iM7K1/PO
    cd PO
    python3 -m http.server 8765

    Round 5:  http://127.0.0.1:8765/
    Round 4:  http://127.0.0.1:8765/round4/
    Round 3:  http://127.0.0.1:8765/round3/
    Round 2:  http://127.0.0.1:8765/round2/

Stop with Ctrl+C.

## Round 5 order (same questions, new sequence)

    01 SSRF             fetch 127.0.0.1/internal/service-key
    02 Base64           decode the string
    03 Terminal         ls -la ; cat .flag
    04 CSRF             forged GET transfer
    05 View Source      flag in a <meta> tag in the head
    06 Student IDOR     id 305 -> 306
    07 SQL Injection    admin' --
    08 Robots.txt       /backup/
    09 Reflected XSS    alert(1) in the search field
    10 Invoice IDOR     id 5001 -> 5002

## Reset

Reset progress button on the hub, or clear this origin's localStorage.
