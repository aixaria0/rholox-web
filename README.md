# Rholox | Free Static Hosting

An independent, public GitHub Pages deployment of the source repository aixaria0/Rholox.

- Upstream source: https://github.com/aixaria0/Rholox (main)
- Hosting repository: https://github.com/aixaria0/rholox-web (main)
- GitHub Pages project address: `https://aixaria0.github.io/rholox-web/` (currently redirects to the intended domain over HTTP)
- Intended custom domain: `rholox.com` (HTTPS certificate validation pending)
- Existing separate HTTPS preview: https://sunaria.si/Rholox/ (reachable; left unchanged)

## Automated build

The workflow under .github/workflows/pages.yml checks out the upstream Rholox repository, runs npm ci and npm run verify, and rebuilds assets with Vite --base=./ so both GitHub project URLs and the root custom domain work.

The static artifact guard removes PHP, .htaccess and stale CNAME files and refuses sensitive files and symlinks. A synthetic regression test checks the guard. The published upstream-commit.txt records the exact upstream SHA.

A failed verification blocks the release. No merge, commit or deployment is performed in the upstream Rholox repository.

## Production custom domain

1. Verify that the independent preview above works and the publishing workflow is green.
2. In this repository's Settings > Pages, save rholox.com as Custom domain.
3. Add the DNS entries documented in DNS.md in Namecheap Advanced DNS, retaining BasicDNS nameservers.
4. Verify DNS resolution and wait for the GitHub certificate. Enable Enforce HTTPS when available.
5. Check rholox.com and www.rholox.com, compare upstream-commit.txt with the expected SHA, and test all supported static frontend functionality.

Do not change Namecheap DNS until the Pages target is verified.

## Static-hosting limitations

GitHub Pages cannot run PHP. The former Legacy REV PHP endpoint and private server-side datasets are unavailable on this hosting tier, not silently emulated. Other frontend features relying on third-party APIs depend on those services and CORS policies. No wallet secrets, keys or private validator configuration are published.

Rho Observer public HTTP agreement does not prove independent Casper finality, stake quorum or release authorization.

## Rollback

Redeploy a known-good source commit if necessary. Remove custom-domain DNS before deleting the Pages domain binding if retiring the site; dangling DNS creates takeover risk. Namecheap domain renewal remains necessary. The old Stellar hosting subscription is not needed for the static frontend.
