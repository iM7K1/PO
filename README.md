# Web Security CTF (offline lab)

Browser-only labs. No internet, no real target. Same ten vulnerability types
each round; the flag hides a different way and the latest round adds an extra step.

- Root     = Round 4  (HARDER: filter / double-decode / non-obvious id on every challenge)
- round3/  = Round 3  (same 10 questions, flag hidden a different way)
- round2/  = Round 2  (same 10 questions, new scenarios)

## Run on Kali

    git clone https://github.com/iM7K1/PO
    cd PO
    python3 -m http.server 8765

    Round 4:  http://127.0.0.1:8765/
    Round 3:  http://127.0.0.1:8765/round3/
    Round 2:  http://127.0.0.1:8765/round2/

Stop with Ctrl+C.

## Round 4 (harder) — same questions, one extra step each

    01 View Source     flag in assets/portal.js, but base64-encoded
    02 Invoice IDOR    exposed id is non-adjacent (follow related_ref -> 4096)
    03 Base64          data-note is encoded twice; decode twice
    04 SQL Injection   --  blocked AND a WAF blocks space-padded OR; use '/**/OR/**/'1'='1 or '||'1'='1
    05 Terminal        flag is a base64 env var (env -> decode)
    06 SSRF            127.0.0.1 and localhost blocked; use 0.0.0.0 / [::1] / 2130706433
    07 Reflected XSS   <script and onerror filtered; use "><svg onload=alert(1)>
    08 Robots.txt      flag is inside export.sql.bak, not the directory index
    09 CSRF            GET rejected (405); attacker page auto-submits a POST form
    10 Student IDOR    exposed id is non-adjacent (follow lab_partner_id -> 288)

## Reset

Reset progress button on the hub, or clear this origin's localStorage.
