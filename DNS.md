# rholox.com — Namecheap BasicDNS migration

Set the custom domain rholox.com in the new GitHub Pages repository (aixaria0/rholox-web > Settings > Pages) BEFORE creating the records below. Verify the Pages preview is online. Keep Namecheap BasicDNS nameservers.

| Type | Host | Target | TTL |
|---|---|---|---|
| A | @ | 185.199.108.153 | Automatic |
| A | @ | 185.199.109.153 | Automatic |
| A | @ | 185.199.110.153 | Automatic |
| A | @ | 185.199.111.153 | Automatic |
| CNAME | www | aixaria0.github.io | Automatic |

No wildcard records. Preserve TXT/MX entries if present. Allow DNS and certificate provisioning. Enable Enforce HTTPS when GitHub has provisioned TLS.

Official documentation: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site

Do not remove custom-domain bindings while stale DNS records remain; disconnect the DNS first to prevent takeover.
