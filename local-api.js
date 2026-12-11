(() => {
  const MEMBERS_KEY = "opcode_local_members";
  const ROSTER_VERSION = "2026-12-12-technocrats-21";
  const ROSTER_VERSION_KEY = "opcode_local_members_version";
  const SESSION_KEY = "opcode_local_session";
  const PASSWORDS_KEY = "opcode_local_passwords";
  const DEFAULT_PASSWORD = "opcode2026";
  const MEMBER_PASSWORDS = {
    OC10001: "opcode2026",
    OCA10001: "opcode2026",
    OCA10002: "opcode2026",
    OCA10003: "opcode2026",
    OCA10004: "opcode2026",
    OCA10005: "opcode2026",
    OCA10006: "opcode2026",
    OCA10007: "opcode2026",
    OCA10008: "opcode2026",
    OC10003: "opcode2026",
    OC10004: "opcode2026",
    OC10005: "opcode2026",
    OC10009: "opcode2026",
    OC100010: "opcode2026",
    OC100011: "opcode2026",
    OC100012: "opcode2026",
    OC100013: "opcode2026",
    OC100014: "opcode2026",
    OC100015: "opcode2026",
    OC100016: "opcode2026",
    OC100017: "opcode2026",
    OC100018: "opcode2026",
    OC100019: "opcode2026",
    OC100020: "opcode2026",
    OC100021: "opcode2026",
    OC100022: "opcode2026",
    OC100023: "opcode2026",
    OC100024: "opcode2026",
  };
  const nativeFetch = window.fetch.bind(window);

  function applyAccessPolicy(member) {
    if (!member) return member;
    const isAlumni = Boolean(member.isAlumni) || member.category === "Alumni";
    const isActivePresident =
      !isAlumni && String(member.role || "").trim().toLowerCase() === "president";
    const isAarush =
      String(member.memberId || "").toUpperCase() === "OC10001" ||
      String(member.name || "").trim().toLowerCase() === "aarush oberoi";
    const hasAdmin = isActivePresident || isAarush;
    return {
      ...member,
      isAdmin: hasAdmin,
      isSuperAdmin: hasAdmin,
      isModerator: hasAdmin,
      isLead: hasAdmin,
      permissions: hasAdmin ? ["*"] : [],
    };
  }

  function jsonResponse(payload, status = 200) {
    return new Response(JSON.stringify(payload), {
      status,
      headers: { "Content-Type": "application/json" },
    });
  }

  function readJsonStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeJsonStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  }

  async function loadMembers() {
    const storedVersion = localStorage.getItem(ROSTER_VERSION_KEY);
    if (storedVersion !== ROSTER_VERSION) {
      localStorage.removeItem(MEMBERS_KEY);
      localStorage.setItem(ROSTER_VERSION_KEY, ROSTER_VERSION);
    }
    const overrides = readJsonStorage(MEMBERS_KEY, null);
    if (Array.isArray(overrides) && overrides.length > 0) {
      return overrides.map(applyAccessPolicy);
    }
    try {
      const res = await nativeFetch("/members.json", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) {
          return data.map(applyAccessPolicy);
        }
      }
    } catch {}
    return [];
  }

  function nextMemberId(members, isAlumni = false) {
    const prefix = isAlumni ? "OCA1000" : "OC1000";
    const pattern = isAlumni ? /^OCA1000(\d+)$/i : /^OC1000(\d+)$/i;
    let maxNum = 0;
    for (const m of members) {
      const match = String(m.memberId || "").match(pattern);
      if (match) {
        const num = parseInt(match[1], 10);
        if (num > maxNum) maxNum = num;
      }
    }
    return `${prefix}${maxNum + 1}`;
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

  function verifyPassword(memberId, inputPassword) {
    const key = String(memberId || "").toUpperCase();
    const customMap = readJsonStorage(PASSWORDS_KEY, {});
    const expected = customMap[key] ?? MEMBER_PASSWORDS[key] ?? DEFAULT_PASSWORD;
    return String(inputPassword || "") === expected;
  }

  function getAuthToken(headers) {
    const raw =
      (headers && typeof headers.get === "function"
        ? headers.get("authorization") || headers.get("Authorization")
        : headers?.authorization || headers?.Authorization) || "";
    return raw.replace(/^Bearer\s+/i, "").trim();
  }

  async function handleLocalApi(path, method, init) {
    const headers = new Headers(init?.headers || {});
    let body = {};
    if (typeof init?.body === "string" && init.body) {
      try {
        body = JSON.parse(init.body);
      } catch {
        body = {};
      }
    }

    if ((path === "/api/members/public" || path === "/api/members") && method === "GET") {
      const members = await loadMembers();
      return jsonResponse(members);
    }

    if (path === "/api/members" && method === "POST") {
      const members = await loadMembers();
      const isAlumniMember = Boolean(body.isAlumni || body.category === "Alumni");
      const memberId =
        body.memberId && /^OCA?1000\d+$/i.test(String(body.memberId).trim())
          ? String(body.memberId).trim().toUpperCase()
          : nextMemberId(members, isAlumniMember);
      const created = {
        id: members.reduce((acc, m) => Math.max(acc, Number(m.id) || 0), 0) + 1,
        memberId,
        name: String(body.name || memberId).trim(),
        role: String(body.role || "Member").trim(),
        category: String(body.category || "Technocrats").trim(),
        sortOrder: Number(body.sortOrder) || members.length + 1,
        isAlumni: Boolean(body.isAlumni),
        isAdmin: Boolean(body.isAdmin),
        isSuperAdmin: Boolean(body.isSuperAdmin),
        isModerator: Boolean(body.isModerator),
        classYear: body.classYear || "",
        photoUrl: body.photoUrl || "",
        email: body.email || "",
        instagramId: body.instagramId || "",
        discordId: body.discordId || "",
      };
      const updated = [...members, created];
      writeJsonStorage(MEMBERS_KEY, updated);
      return jsonResponse(created, 201);
    }

    if (path === "/api/members/stats" && method === "GET") {
      const members = await loadMembers();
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
      const members = await loadMembers();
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
      const members = await loadMembers();
      const member = findMember(members, body.username);
      if (!member || !verifyPassword(member.memberId, body.password)) {
        return jsonResponse({ error: "Invalid credentials." }, 401);
      }
      const token = `local_${member.memberId}_${Date.now()}`;
      writeJsonStorage(SESSION_KEY, { token, memberId: member.memberId });
      return jsonResponse({
        token,
        user: member,
        needsEmail: false,
      });
    }

    if (path === "/api/auth/me" && method === "GET") {
      const token = getAuthToken(headers) || localStorage.getItem("token") || "";
      const session = readJsonStorage(SESSION_KEY, null);
      if (!token || !session || session.token !== token) {
        return jsonResponse({ error: "Unauthorized" }, 401);
      }
      const members = await loadMembers();
      const member = findMember(members, session.memberId);
      if (!member) {
        return jsonResponse({ error: "Unauthorized" }, 401);
      }
      return jsonResponse(member);
    }

    if (path === "/api/auth/logout" && method === "POST") {
      localStorage.removeItem(SESSION_KEY);
      return jsonResponse({ ok: true });
    }

    if (path === "/api/auth/email" && method === "PATCH") {
      const session = readJsonStorage(SESSION_KEY, null);
      if (!session) return jsonResponse({ error: "Unauthorized" }, 401);
      const members = await loadMembers();
      const updated = members.map((m) =>
        m.memberId === session.memberId
          ? { ...m, email: String(body.email || "").trim() }
          : m
      );
      writeJsonStorage(MEMBERS_KEY, updated);
      return jsonResponse(findMember(updated, session.memberId));
    }

    if (path === "/api/auth/profile" && method === "PUT") {
      const session = readJsonStorage(SESSION_KEY, null);
      if (!session) return jsonResponse({ error: "Unauthorized" }, 401);
      const members = await loadMembers();
      const current = findMember(members, session.memberId);
      if (!current) return jsonResponse({ error: "Unauthorized" }, 401);
      if (body.password) {
        if (!verifyPassword(current.memberId, body.currentPassword)) {
          return jsonResponse({ error: "Current password is incorrect." }, 400);
        }
        const customMap = readJsonStorage(PASSWORDS_KEY, {});
        customMap[current.memberId] = String(body.password);
        writeJsonStorage(PASSWORDS_KEY, customMap);
      }
      const nextId = body.username
        ? String(body.username).trim()
        : current.memberId;
      const updated = members.map((m) =>
        m.memberId === current.memberId ? { ...m, memberId: nextId } : m
      );
      writeJsonStorage(MEMBERS_KEY, updated);
      writeJsonStorage(SESSION_KEY, { token: session.token, memberId: nextId });
      return jsonResponse(findMember(updated, nextId));
    }

    return null;
  }

  window.fetch = async (input, init = {}) => {
    const rawUrl = typeof input === "string" ? input : input?.url || "";
    let url;
    try {
      url = new URL(rawUrl, window.location.origin);
    } catch {
      return nativeFetch(input, init);
    }

    if (!url.pathname.startsWith("/api/")) {
      return nativeFetch(input, init);
    }

    const method = (init?.method || (typeof input !== "string" && input?.method) || "GET").toUpperCase();
    try {
      const liveResponse = await nativeFetch(input, init);
      const contentType = liveResponse.headers.get("content-type") || "";
      if (contentType.includes("application/json")) {
        return liveResponse;
      }
    } catch {}

    const localResponse = await handleLocalApi(url.pathname, method, init);
    if (localResponse) return localResponse;
    return jsonResponse({ error: "Endpoint not available in static mode." }, 404);
  };
})();
