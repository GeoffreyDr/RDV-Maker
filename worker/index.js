/**
 * Worker Cloudflare de www.rdvmaker.io
 *
 * 1. Le site statique (dossier dist/) est servi en priorité par Cloudflare (assets).
 *    Ce script ne s'exécute QUE pour les adresses que le site ne connaît pas.
 * 2. Les anciennes adresses listées dans _redirects sont redirigées (301) par Cloudflare.
 * 3. Tout le reste (tunnels, bons de commande, pages de remerciement… créés dans l'éditeur de tunnels)
 *    est relayé de façon transparente vers l'hôte GHL (GHL_ORIGIN) : l'adresse affichée reste www.rdvmaker.io.
 * 4. Les chemins listés dans REDIRECT_TO_ORIGIN sont redirigés vers l'hôte GHL au lieu d'être relayés
 *    (solution de repli si une page ne fonctionne pas bien en relais, typiquement un paiement).
 * 5. Si l'hôte GHL répond 404, on affiche la page 404 du site.
 */

const HOP_BY_HOP = ['connection', 'keep-alive', 'proxy-connection', 'transfer-encoding', 'upgrade'];

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Miniatures des vidéos Wistia servies depuis www.rdvmaker.io (même origine : pas de connexion de plus,
    // affichage plus rapide de la vidéo du haut de page). /vthumb/<empreinte>-<largeur>.webp, mises en cache 30 jours.
    const vt = url.pathname.match(/^\/vthumb\/([a-f0-9]{32})-(\d{3,4})\.webp$/);
    if (vt) {
      const w = Math.min(1280, Math.max(160, Number(vt[2])));
      const src = `https://embed-ssl.wistia.com/deliveries/${vt[1]}.webp?image_crop_resized=${w}x${Math.round((w * 9) / 16)}`;
      const r = await fetch(src, { cf: { cacheEverything: true, cacheTtl: 2592000 } });
      if (!r.ok) return new Response('Introuvable', { status: 404 });
      return new Response(r.body, { headers: { 'content-type': 'image/webp', 'cache-control': 'public, max-age=2592000, immutable' } });
    }

    const origin = env.GHL_ORIGIN; // ex. "pages.rdvmaker.io"
    if (!origin) return env.ASSETS.fetch(new Request(new URL('/404', url), request));

    const redirectList = (env.REDIRECT_TO_ORIGIN || '').split(',').map((s) => s.trim()).filter(Boolean);
    if (redirectList.some((p) => url.pathname === p || url.pathname.startsWith(p + '/'))) {
      return Response.redirect(`https://${origin}${url.pathname}${url.search}`, 302);
    }

    // Relais transparent vers l'hôte GHL
    const scheme = env.GHL_SCHEME || 'https'; // 'http' uniquement pour les tests locaux
    const target = new URL(url.pathname + url.search, `${scheme}://${origin}`);
    const headers = new Headers(request.headers);
    HOP_BY_HOP.forEach((h) => headers.delete(h));
    headers.set('x-forwarded-host', url.host);
    const init = { method: request.method, headers, redirect: 'manual' };
    if (!['GET', 'HEAD'].includes(request.method)) init.body = request.body;

    let res;
    try {
      res = await fetch(target, init);
    } catch {
      return new Response('Service momentanément indisponible.', { status: 502 });
    }

    if (res.status === 404) {
      const notFound = await env.ASSETS.fetch(new Request(new URL('/404', url), request));
      return new Response(notFound.body, { status: 404, headers: notFound.headers });
    }

    const out = new Headers(res.headers);
    // Les redirections émises par GHL restent sur www.rdvmaker.io
    const loc = out.get('location');
    if (loc) out.set('location', loc.replace(`https://${origin}`, `https://${url.host}`));
    // Les cookies posés par GHL doivent valoir pour www.rdvmaker.io
    const cookies = res.headers.getSetCookie ? res.headers.getSetCookie() : [];
    if (cookies.length) {
      out.delete('set-cookie');
      cookies.forEach((c) => out.append('set-cookie', c.replace(new RegExp(`;\\s*domain=\\.?${origin.replace(/\./g, '\\.')}`, 'i'), '')));
    }

    const type = out.get('content-type') || '';
    if (type.includes('text/html')) {
      // Liens absolus et balise canonical réécrits vers www.rdvmaker.io
      const rewriter = new HTMLRewriter()
        .on('a[href], link[href], form[action]', {
          element(el) {
            for (const attr of ['href', 'action']) {
              const v = el.getAttribute(attr);
              if (v && v.startsWith(`https://${origin}`)) el.setAttribute(attr, v.replace(`https://${origin}`, `https://${url.host}`));
            }
          },
        });
      return rewriter.transform(new Response(res.body, { status: res.status, statusText: res.statusText, headers: out }));
    }
    return new Response(res.body, { status: res.status, statusText: res.statusText, headers: out });
  },
};
