# Web Security CTF (offline lab)

Browser-only labs. No internet, no real target. Same ten vulnerability types,
different places the flag hides.

- Root     = Round 3  (same 10 questions, flag hidden a different way each time)
- round2/  = Round 2  (same 10 questions, new scenarios)

## Run on Kali

    git clone https://github.com/iM7K1/PO
    cd PO
    python3 -m http.server 8765

Open Round 3:  http://127.0.0.1:8765/
Open Round 2:  http://127.0.0.1:8765/round2/

Stop with Ctrl+C.

## Round 3 twists (same questions, new solution path)

    01 View Source     flag is in assets/portal.js, not a page comment
    02 Invoice IDOR    exposed receipt is 7000 (the one before yours)
    03 Base64          blob hidden in a data-note attribute
    04 SQL Injection   admin'-- is blocked; use  ' OR '1'='1
    05 Terminal        no dotfile; flag is in an env var (env)
    06 SSRF            /internal/flag gone; find /internal/admin-token
    07 Reflected XSS   reflected inside value="..."; break out of the attribute
    08 Robots.txt      disallowed path is /private/old-site/
    09 CSRF            GET is rejected; attacker page auto-submits a POST form
    10 Student IDOR    exposed record is 304 (the one before yours)

## Reset

Reset progress button on the hub, or clear this origin's localStorage.
