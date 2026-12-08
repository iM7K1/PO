# Web Security CTF (offline lab)

Browser-only labs. No internet, no real target. Same ten vulnerability types each
round; order, hiding spots and difficulty vary.

- Root     = Round 6  (shuffled order + HARDER: one extra step on every challenge)
- round5/  = Round 5  (shuffled order, fresh flags, new spots)
- round4/  = Round 4  (harder variant of the original order)
- round3/  = Round 3  (same questions, flag hidden a different way)
- round2/  = Round 2  (same questions, new scenarios)

## Run on Kali

    git clone https://github.com/iM7K1/PO
    cd PO
    python3 -m http.server 8765

    Round 6:  http://127.0.0.1:8765/
    Round 5:  http://127.0.0.1:8765/round5/
    Round 4:  http://127.0.0.1:8765/round4/
    Round 3:  http://127.0.0.1:8765/round3/
    Round 2:  http://127.0.0.1:8765/round2/

Stop with Ctrl+C.

## Round 6 (shuffled + harder)

    01 SSRF          127.0.0.1/localhost blocked; use 0.0.0.0 or [::1], then /internal/service-key
    02 Base64        encoded twice; decode twice
    03 Terminal      flag in vault/.key (ls -la vault ; cat vault/.key)
    04 CSRF          GET rejected (405); attacker page auto-submits a POST form
    05 View Source   meta tag content is base64; decode it
    06 Student IDOR  non-adjacent; follow lab_partner_id -> 288
    07 SQL Injection -- stripped and WAF blocks space-padded OR; use '/**/OR/**/'1'='1 or '||'1'='1
    08 Robots.txt    flag is inside /backup/db.sql, not the index
    09 Reflected XSS <script and onerror filtered; use <svg onload=alert(1)>
    10 Invoice IDOR  non-adjacent; follow related_ref -> 4096

## Reset

Reset progress button on the hub, or clear this origin's localStorage.
