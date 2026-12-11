const BLOCKED_PATHS = new Set([
  "/members.json",
  "/local-api.js",
  "/wrangler.jsonc",
  "/_worker.js",
  "/.ds_store",
]);

function isBlockedPath(pathname) {
  const normalized = pathname.toLowerCase();
  if (BLOCKED_PATHS.has(normalized)) return true;
  if (/^\/\.[^/]+/.test(normalized)) return true;
  if (normalized.includes("password")) return true;
  return false;
}

function isBlockedSubdomain(hostname) {
  const host = hostname.toLowerCase();
  if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") {
    return false;
  }
  const parts = host.split(".");
  if (host.endsWith(".workers.dev") && parts.length === 3) {
    return false;
  }
  if (parts.length <= 2) return false;
  if (parts.length === 3 && parts[0] === "www") return false;
  return true;
}

async function renderSpaNotFound(request, env) {
  const url = new URL(request.url);
  const spaRes = await env.ASSETS.fetch(new Request(new URL("/", url.origin), { method: "GET" }));
  const html = await spaRes.text();
  const injected = html.replace(
    "<head>",
    '<head><script>history.replaceState(null,"","/__not_found__");</script>'
  );
  return new Response(injected, {
    status: 404,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Robots-Tag": "noindex, nofollow",
      "Cache-Control": "no-store",
    },
  });
}

function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
    },
  });
}

async function loadRoster(request, env) {
  if (env.MEMBERS_JSON) {
    try {
      const parsed = JSON.parse(env.MEMBERS_JSON);
      if (Array.isArray(parsed)) return parsed;
    } catch {}
  }
  const url = new URL(request.url);
  const assetRes = await env.ASSETS.fetch(
    new Request(new URL("/members.json", url.origin), { method: "GET" })
  );
  if (assetRes.ok) {
    return assetRes.json();
  }
  return [];
}

function loadPasswordMap(env) {
  if (env.MEMBER_PASSWORDS_JSON) {
    try {
      const parsed = JSON.parse(env.MEMBER_PASSWORDS_JSON);
      if (parsed && typeof parsed === "object") return parsed;
    } catch {}
  }
  return {};
}

function findMember(members, identifier) {
  const needle = String(identifier || "").trim().toLowerCase();
  if (!needle) return null;
  return (
    members.find(
      (m) =>
        String(m.memberId || "").toLowerCase() === needle ||
        String(m.name || "").toLowerCase() === needle ||
        (m.email && String(m.email).toLowerCase() === needle)
    ) || null
  );
}

async function handleApi(request, env, url) {
  const path = url.pathname;
  const method = request.method.toUpperCase();
  const members = await loadRoster(request, env);

  if ((path === "/api/members/public" || path === "/api/members") && method === "GET") {
    return jsonResponse(members);
  }

  if (path === "/api/members/stats" && method === "GET") {
    const byCategory = {};
    for (const m of members) {
      const key = m.category || "Uncategorized";
      byCategory[key] = (byCategory[key] || 0) + 1;
    }
    return jsonResponse({
      total: members.length,
      active: members.filter((m) => !m.isAlumni).length,
      alumni: members.filter((m) => m.isAlumni).length,
      byCategory,
    });
  }

  if (path.startsWith("/api/page-content/")) {
    return jsonResponse({ error: "Not found" }, 404);
  }

  if (path === "/api/auth/lookup" && method === "POST") {
    const body = await request.json().catch(() => ({}));
    const member = findMember(members, body.username);
    if (!member) {
      return jsonResponse({ error: "No member found." }, 404);
    }
    return jsonResponse({
      memberId: member.memberId,
      name: member.name,
      photoUrl: member.photoUrl || null,
    });
  }

  if (path === "/api/auth/login" && method === "POST") {
    const body = await request.json().catch(() => ({}));
    const member = findMember(members, body.username);
    if (!member) {
      return jsonResponse({ error: "Invalid credentials." }, 401);
    }
    const passwordMap = loadPasswordMap(env);
    const key = String(member.memberId || "").toUpperCase();
    const expected = passwordMap[key] ?? passwordMap[member.memberId] ?? env.DEFAULT_MEMBER_PASSWORD;
    if (!expected || String(body.password || "") !== String(expected)) {
      return jsonResponse({ error: "Invalid credentials." }, 401);
    }
    const token = btoa(JSON.stringify({ id: member.memberId, iat: Date.now() }));
    return jsonResponse({ token, user: member, needsEmail: false });
  }

  if (path === "/api/auth/me" && method === "GET") {
    const auth = request.headers.get("authorization") || "";
    const token = auth.replace(/^Bearer\s+/i, "").trim();
    if (!token) return jsonResponse({ error: "Unauthorized" }, 401);
    try {
      const decoded = JSON.parse(atob(token));
      const member = findMember(members, decoded.id);
      if (!member) return jsonResponse({ error: "Unauthorized" }, 401);
      return jsonResponse(member);
    } catch {
      return jsonResponse({ error: "Unauthorized" }, 401);
    }
  }

  if (path === "/api/auth/logout" && method === "POST") {
    return jsonResponse({ ok: true });
  }

  return jsonResponse({ error: "Not found" }, 404);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (isBlockedSubdomain(url.hostname) || isBlockedPath(url.pathname)) {
      return renderSpaNotFound(request, env);
    }
    if (url.pathname.startsWith("/api/")) {
      return handleApi(request, env, url);
    }
    return env.ASSETS.fetch(request);
  },
};
