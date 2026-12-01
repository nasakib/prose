# App Hosting deployment (prose.place)

- **Backend:** `prose` · **Project:** `spotlight-local-4whxz` · **Region:** `us-central1`
- **Default URL:** https://prose--spotlight-local-4whxz.us-central1.hosted.app
- **Branch:** `production` in `nasakib/studio`
- **Domain:** `prose.place` (+ `www`), registrar **Namecheap**

## Deploy

```bash
git push origin production
firebase apphosting:rollouts:create prose --git-branch production --project spotlight-local-4whxz
```

## DNS

The domain is delegated to a **Cloud DNS** zone so records can be managed with the rest of the stack:

- Zone: **`prose-place`** (project `spotlight-local-4whxz`)
- Nameservers to set at Namecheap (Custom DNS):

```text
ns-cloud-b1.googledomains.com
ns-cloud-b2.googledomains.com
ns-cloud-b3.googledomains.com
ns-cloud-b4.googledomains.com
```

Records already staged in the zone (provided by App Hosting):

| Name | Type | Value |
| :--- | :--- | :--- |
| `@` | A | `35.219.200.15` |
| `@` | TXT | `fah-claim=002-02-826a8717-a3f1-4258-ad37-90154b258bc2` |
| `www` | A | `35.219.200.15` |
| `www` | TXT | `fah-claim=002-02-6759ed7e-7f3d-4bde-a12b-f96759475a8b` |
| `_acme-challenge_gvsrh3lss5wifiym` | CNAME | `dcbd87f4-34cd-4842-a0e2-e38c96586cda.15.authorize.certificatemanager.goog.` |

Once delegation is visible, App Hosting validates ownership and issues the managed certificate
automatically. Verify with:

```bash
nslookup -type=ns prose.place 8.8.8.8
curl -I https://prose.place
```

## Firebase Auth

`prose.place`, `www.prose.place` and the App Hosting default domain are authorized domains, so Google
sign-in works on all three. Add any future custom domain there as well.
