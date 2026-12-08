# Web Security CTF — Round 2 (offline lab)

Same ten vulnerability types as the first lab, with new scenarios and new flags.
Everything is simulated in the browser. No internet, no real target.

## Run it on Kali

    git clone https://github.com/iM7K1/PO
    cd PO
    python3 -m http.server 8765

Then open:  http://127.0.0.1:8765/

Stop the server with Ctrl+C.

## Challenges

    01 View Source Code      hidden HTML comment
    02 Invoice IDOR          receipt id 7001 -> 7002
    03 Base64 Decoding       encoding is not encryption
    04 SQL Injection         admin' --  login bypass
    05 Terminal Explorer     ls -la / cat .secret
    06 SSRF                  fetch 127.0.0.1/internal/flag
    07 Reflected XSS         alert(1) in the search field
    08 Robots.txt Discovery  /archive/backup-2019/
    09 CSRF                  forged GET transfer
    10 Student Record IDOR   record id 305 -> 306

## Files

    index.html                      lab hub: scoring, timer, hints
    assets/style.css                shared styling
    assets/lab.js                   shared helpers (flag decode, hash, params)
    source.html invoice.html student.html login.html terminal.html
    fetcher.html search.html note.html bank.html attacker.html
    robots.txt  archive/backup-2019/index.html

## Reset

Reset progress button on the hub, or clear this origin's localStorage.
