(() => {
  const MEMBERS_KEY = "opcode_local_members";
  const DELETED_IDS_KEY = "opcode_local_deleted_ids";
  const JR_MEMBERS_KEY = "opcode_local_jr_members";
  const PAGE_CONTENT_KEY = "opcode_local_page_content";
  const PORTAL_ITEMS_KEY = "opcode_local_portal_items";
  const CHAT_MESSAGES_KEY = "opcode_local_chat_messages";
  const PROFILE_OVERRIDES_KEY = "opcode_local_profile_overrides";
  const ROSTER_VERSION = "2026-12-13-samarth-director";
  const ROSTER_VERSION_KEY = "opcode_local_members_version";
  const SESSION_KEY = "opcode_local_session";
  const PASSWORDS_KEY = "opcode_local_passwords";
  const DEFAULT_PASSWORD_KEY = "opcode_local_default_password";
  const DEFAULT_PASSWORD = "opcode 2026";
  const MEMBER_PASSWORDS = {
    OC10002: "opcode 2026",
    OC10003: "opcode 2026",
    OC10004: "opcode 2026",
    OC10005: "opcode 2026",
    OC10001: "opcode 2026",
    OC10006: "opcode 2026",
    OC10007: "opcode 2026",
    OC10008: "opcode 2026",
    OC10009: "opcode 2026",
    OC100010: "opcode 2026",
    OC100011: "opcode 2026",
    OC100012: "opcode 2026",
    OC100013: "opcode 2026",
    OC100014: "opcode 2026",
    OC100015: "opcode 2026",
    OC100016: "opcode 2026",
    OC100017: "opcode 2026",
    OC100019: "opcode 2026",
    OC100020: "opcode 2026",
    OC100021: "opcode 2026",
    OC100022: "opcode 2026",
    OCA10001: "opcode 2026",
    OCA10002: "opcode 2026",
    OCA10003: "opcode 2026",
    OCA10004: "opcode 2026",
    OCA10005: "opcode 2026",
    OCA10006: "opcode 2026",
    OCA10007: "opcode 2026",
    OCA10008: "opcode 2026",
    OCA10009: "opcode 2026",
    OCA100010: "opcode 2026",
    OCA100011: "opcode 2026",
    OCA100012: "opcode 2026",
    OCA100013: "opcode 2026",
    OCM10001: "opcode 2026",
    OCM10002: "opcode 2026",
    OCM10003: "opcode 2026",
    OCM10004: "opcode 2026",
    OCM10005: "opcode 2026",
    OCM10006: "opcode 2026",
    OC100018: "opcode 2026",
    OCA100014: "opcode 2026",
    OC100023: "opcode 2026",
    OCA100015: "opcode 2026",
    OCJ10001: "opcode 2026",
    OCJ10002: "opcode 2026",
    OCJ10003: "opcode 2026",
    OCJ10004: "opcode 2026",
    OCJ10005: "opcode 2026",
    OCJ10006: "opcode 2026",
    OCJ10007: "opcode 2026",
    OCJ10008: "opcode 2026",
    OCJ10009: "opcode 2026",
    OCJ100010: "opcode 2026",
    OCJ100011: "opcode 2026",
    OCJ100012: "opcode 2026",
    OCJ100013: "opcode 2026",
    OCJ100014: "opcode 2026",
    OCJ100015: "opcode 2026",
    OCJ100016: "opcode 2026",
    OCJ100017: "opcode 2026",
    OCJ100018: "opcode 2026",
    OCJ100019: "opcode 2026",
    OCJ100020: "opcode 2026",
  };
  const nativeFetch = window.fetch.bind(window);
  const PHOTO_DB_NAME = "opcode_media_db";
  const PHOTO_STORE_NAME = "photos";

  const GALLERY_KEY = "opcode_local_gallery";
  const REVOKED_ADMINS_KEY = "opcode_local_revoked_admins";
  const STATE_REV_KEY = "opcode_local_state_revision";
  const DIR_HANDLE_IDB_KEY = "__opcode_project_dir_handle__";
  const SYNCED_KEYS = new Set([
    GALLERY_KEY,
    JR_MEMBERS_KEY,
    PAGE_CONTENT_KEY,
    PORTAL_ITEMS_KEY,
    PROFILE_OVERRIDES_KEY,
    PASSWORDS_KEY,
    REVOKED_ADMINS_KEY,
    DELETED_IDS_KEY,
    CHAT_MESSAGES_KEY,
    DEFAULT_PASSWORD_KEY,
  ]);
  let syncTimer = null;
  let hydrationPromise = null;

  function buildSiteStatePayload() {
    const nextRev = (Number(localStorage.getItem(STATE_REV_KEY)) || 1) + 1;
    localStorage.setItem(STATE_REV_KEY, String(nextRev));
    return {
      updatedAt: new Date().toISOString(),
      revision: nextRev,
      defaultPassword: localStorage.getItem(DEFAULT_PASSWORD_KEY) || DEFAULT_PASSWORD,
      jrMembers: readJsonStorage(JR_MEMBERS_KEY, []),
      pageContent: readJsonStorage(PAGE_CONTENT_KEY, []),
      portalBoards: readJsonStorage(PORTAL_ITEMS_KEY, {
        xenium: { notes: "", items: [] },
        competitions: { notes: "", items: [] },
        annualDay: { notes: "", items: [] },
      }),
      profileOverrides: readJsonStorage(PROFILE_OVERRIDES_KEY, {}),
      passwords: readJsonStorage(PASSWORDS_KEY, {}),
      revokedAdmins: readJsonStorage(REVOKED_ADMINS_KEY, []),
      deletedIds: readJsonStorage(DELETED_IDS_KEY, []),
      chatMessages: readJsonStorage(CHAT_MESSAGES_KEY, []),
      galleryItems: readJsonStorage(GALLERY_KEY, []),
    };
  }

  async function saveDirHandle(handle) {
    const db = await openPhotoDb();
    if (!db) return false;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(PHOTO_STORE_NAME, "readwrite");
        tx.objectStore(PHOTO_STORE_NAME).put(handle, DIR_HANDLE_IDB_KEY);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      } catch {
        resolve(false);
      }
    });
  }

  async function loadDirHandle() {
    const db = await openPhotoDb();
    if (!db) return null;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(PHOTO_STORE_NAME, "readonly");
        const req = tx.objectStore(PHOTO_STORE_NAME).get(DIR_HANDLE_IDB_KEY);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
  }

  async function writeFileInHandle(dirHandle, filename, content) {
    const fileHandle = await dirHandle.getFileHandle(filename, { create: true });
    const writable = await fileHandle.createWritable();
    await writable.write(content);
    await writable.close();
  }

  function sanitizePublicMemberForCode(member) {
    const clean = stripPhotoForStorage({ ...member });
    delete clean.loginUsername;
    delete clean.password;
    return clean;
  }

  async function syncMemberProfileIntoRoster(memberId, patch) {
    try {
      const targetKey = String(memberId || "").toUpperCase();
      if (!targetKey || !patch || typeof patch !== "object") return;
      const publicPatch = {};
      for (const field of ["email", "instagramId", "discordId", "photoUrl", "name", "role", "category", "classYear"]) {
        if (Object.prototype.hasOwnProperty.call(patch, field)) {
          publicPatch[field] = patch[field];
        }
      }
      if (Object.keys(publicPatch).length === 0) return;
      const members = await loadMembers();
      let found = false;
      const updated = members.map((m) => {
        if (String(m.memberId || "").toUpperCase() === targetKey) {
          found = true;
          return applyAccessPolicy({ ...m, ...publicPatch });
        }
        return m;
      });
      if (found) {
        saveMembersList(updated);
      } else {
        const jrList = readJsonStorage(JR_MEMBERS_KEY, []);
        if (Array.isArray(jrList) && jrList.some((j) => String((j && j.memberId) || "").toUpperCase() === targetKey)) {
          const nextJr = jrList.map((j) =>
            String((j && j.memberId) || "").toUpperCase() === targetKey ? { ...j, ...publicPatch } : j
          );
          writeJsonStorage(JR_MEMBERS_KEY, nextJr);
        } else {
          scheduleCodeFileSync();
        }
      }
    } catch {}
  }

  async function flushCodeFilesToDisk(notify = false) {
    try {
      const activeSession = readJsonStorage(SESSION_KEY, null);
      if (!activeSession || !activeSession.memberId) return false;
      const sessionId = String(activeSession.memberId).trim().toUpperCase();
      if (sessionId !== "OC10001") {
        const cached = readJsonStorage(MEMBERS_KEY, []);
        const matched = Array.isArray(cached) ? findMember(cached, sessionId) : null;
        if (!matched || !isAarushMember(matched)) return false;
      }
      let membersRaw = readJsonStorage(MEMBERS_KEY, null);
      if (!Array.isArray(membersRaw) || membersRaw.length === 0) {
        const res = await nativeFetch("/members.json", { cache: "no-store" }).catch(() => null);
        if (res && res.ok) {
          const parsed = await res.json().catch(() => null);
          if (Array.isArray(parsed)) membersRaw = parsed;
        }
      }
      const overridesMap = readJsonStorage(PROFILE_OVERRIDES_KEY, {});
      const idbPhotos = await loadAllPhotosIdb();
      const resolveCodePhoto = (key, rawVal) => {
        const v = rawVal !== undefined && rawVal !== null ? String(rawVal) : "";
        if (v === "") return "";
        if (v.startsWith("idb://")) return idbPhotos[key] || "";
        return v;
      };
      const membersData = Array.isArray(membersRaw)
        ? membersRaw.map((m) => {
            const key = String(m.memberId || "").toUpperCase();
            const ov = overridesMap[key] || {};
            const merged = { ...m };
            for (const field of ["email", "instagramId", "discordId", "photoUrl", "name", "role", "category", "classYear"]) {
              if (Object.prototype.hasOwnProperty.call(ov, field)) {
                merged[field] = ov[field];
              }
            }
            merged.photoUrl = resolveCodePhoto(key, merged.photoUrl);
            delete merged.loginUsername;
            delete merged.password;
            return merged;
          })
        : null;
      const stateData = buildSiteStatePayload();
      const dirHandle = await loadDirHandle();
      if (dirHandle && typeof dirHandle.queryPermission === "function") {
        let perm = await dirHandle.queryPermission({ mode: "readwrite" });
        if (perm !== "granted" && typeof dirHandle.requestPermission === "function") {
          try {
            perm = await dirHandle.requestPermission({ mode: "readwrite" });
          } catch {}
        }
        if (perm === "granted") {
          const deletedSet = new Set(
            readJsonStorage(DELETED_IDS_KEY, []).map((v) => String(v).toUpperCase())
          );
          const filteredMembers = membersData
            ? membersData.filter((m) => !deletedSet.has(String(m.memberId || "").toUpperCase()))
            : null;
          if (filteredMembers) {
            await writeFileInHandle(
              dirHandle,
              "members.json",
              JSON.stringify(filteredMembers, null, 2) + "\n"
            );
          }
          await writeFileInHandle(
            dirHandle,
            "site-state.json",
            JSON.stringify(stateData, null, 2) + "\n"
          );
          try {
            const apiHandle = await dirHandle.getFileHandle("local-api.js", { create: false });
            const apiFile = await apiHandle.getFile();
            const apiText = await apiFile.text();
            const customPw = stateData.passwords || {};
            const allIds = [];
            const seenId = new Set();
            for (const m of filteredMembers || []) {
              const id = String(m.memberId || "").toUpperCase();
              if (id && !seenId.has(id)) {
                seenId.add(id);
                allIds.push(id);
              }
            }
            for (const jm of stateData.jrMembers || []) {
              const id = String((jm && jm.memberId) || "").toUpperCase();
              if (id && !seenId.has(id)) {
                seenId.add(id);
                allIds.push(id);
              }
            }
            const lines = allIds.map((id) => {
              const pw = Object.prototype.hasOwnProperty.call(customPw, id) && customPw[id] !== ""
                ? String(customPw[id])
                : stateData.defaultPassword || DEFAULT_PASSWORD;
              return `    ${id}: ${JSON.stringify(pw)},`;
            });
            const nextApiText = apiText.replace(
              /const MEMBER_PASSWORDS = \{[\s\S]*?\n  \};/,
              `const MEMBER_PASSWORDS = {\n${lines.join("\n")}\n  };`
            );
            if (nextApiText !== apiText) {
              await writeFileInHandle(dirHandle, "local-api.js", nextApiText);
            }
          } catch {}
          if (notify) showToast("✓ Code files updated on disk");
          return true;
        }
      }
    } catch {}
    return false;
  }

  function scheduleCodeFileSync() {
    if (syncTimer) clearTimeout(syncTimer);
    syncTimer = setTimeout(() => {
      flushCodeFilesToDisk(false);
    }, 150);
  }

  function hydrateFromSiteStateFile() {
    if (hydrationPromise) return hydrationPromise;
    hydrationPromise = (async () => {
      try {
        const res = await nativeFetch("/site-state.json", { cache: "no-store" });
        if (!res.ok) return;
        const disk = await res.json();
        if (!disk || typeof disk !== "object") return;
        const localRev = Number(localStorage.getItem(STATE_REV_KEY)) || 0;
        const diskRev = Number(disk.revision) || 0;
        if (diskRev >= localRev) {
          if (typeof disk.defaultPassword === "string" && disk.defaultPassword && !localStorage.getItem(DEFAULT_PASSWORD_KEY)) {
            localStorage.setItem(DEFAULT_PASSWORD_KEY, disk.defaultPassword);
          }
          if (Array.isArray(disk.jrMembers) && disk.jrMembers.length > 0) {
            const localJr = readJsonStorage(JR_MEMBERS_KEY, []);
            if (!Array.isArray(localJr) || localJr.length === 0) {
              localStorage.setItem(JR_MEMBERS_KEY, JSON.stringify(disk.jrMembers));
            }
          }
          if (Array.isArray(disk.pageContent) && disk.pageContent.length > 0) {
            const localPages = readJsonStorage(PAGE_CONTENT_KEY, []);
            if (!Array.isArray(localPages) || localPages.length === 0) {
              localStorage.setItem(PAGE_CONTENT_KEY, JSON.stringify(disk.pageContent));
            }
          }
          if (disk.portalBoards && typeof disk.portalBoards === "object") {
            const localBoards = readJsonStorage(PORTAL_ITEMS_KEY, {});
            localStorage.setItem(
              PORTAL_ITEMS_KEY,
              JSON.stringify({ ...disk.portalBoards, ...(localBoards && !Array.isArray(localBoards) ? localBoards : {}) })
            );
          }
          if (disk.profileOverrides && typeof disk.profileOverrides === "object") {
            const localOverrides = readJsonStorage(PROFILE_OVERRIDES_KEY, {});
            localStorage.setItem(
              PROFILE_OVERRIDES_KEY,
              JSON.stringify(diskRev > localRev ? { ...localOverrides, ...disk.profileOverrides } : { ...disk.profileOverrides, ...localOverrides })
            );
          }
          if (disk.passwords && typeof disk.passwords === "object") {
            const localPw = readJsonStorage(PASSWORDS_KEY, {});
            localStorage.setItem(
              PASSWORDS_KEY,
              JSON.stringify({ ...disk.passwords, ...localPw })
            );
          }
          if (Array.isArray(disk.revokedAdmins) && disk.revokedAdmins.length > 0) {
            const mergedRevoked = Array.from(new Set([...disk.revokedAdmins, ...readJsonStorage(REVOKED_ADMINS_KEY, [])]));
            localStorage.setItem(REVOKED_ADMINS_KEY, JSON.stringify(mergedRevoked));
          }
          if (Array.isArray(disk.deletedIds) && disk.deletedIds.length > 0) {
            const mergedDeleted = Array.from(new Set([...disk.deletedIds, ...readJsonStorage(DELETED_IDS_KEY, [])]));
            localStorage.setItem(DELETED_IDS_KEY, JSON.stringify(mergedDeleted));
          }
          if (Array.isArray(disk.chatMessages) && disk.chatMessages.length > 0) {
            const localMsgs = readJsonStorage(CHAT_MESSAGES_KEY, []);
            if (!Array.isArray(localMsgs) || localMsgs.length === 0) {
              localStorage.setItem(CHAT_MESSAGES_KEY, JSON.stringify(disk.chatMessages));
            }
          }
          if (Array.isArray(disk.galleryItems) && disk.galleryItems.length > 0) {
            const localGallery = readJsonStorage(GALLERY_KEY, []);
            if (!Array.isArray(localGallery) || localGallery.length === 0) {
              localStorage.setItem(GALLERY_KEY, JSON.stringify(disk.galleryItems));
            }
          }
          localStorage.setItem(STATE_REV_KEY, String(diskRev));
        }
      } catch {}
    })();
    return hydrationPromise;
  }

  function downloadJsonFile(filename, data) {
    const blob = new Blob([JSON.stringify(data, null, 2) + "\n"], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }


  function canManageGallery(member) {
    return Boolean(member && member.isAdmin);
  }

  function canAccessCommsChannel(member, ch) {
    const channelId = String(ch || "all").trim().toLowerCase();
    if (!member) return channelId === "all";
    if (isAarushMember(member)) return true;
    const cat = String(member.category || "").trim().toLowerCase();
    const isAlum = Boolean(member.isAlumni) || cat === "alumni";
    if (isAlum) return channelId === "all" || channelId === "alumni";
    if (isMentorEntry(member) || cat === "mentors" || cat === "mentor") return channelId === "all";
    if (cat === "top table") return channelId !== "alumni";
    if (cat === "leadership") return channelId === "all" || channelId === "core-team" || channelId === "leadership";
    if (cat === "core team") return channelId === "all" || channelId === "core-team";
    return channelId === "all";
  }

  function isAlumniOnlyMember(member) {
    if (!member || isAarushMember(member)) return false;
    const cat = String(member.category || "").trim().toLowerCase();
    return Boolean(member.isAlumni) || cat === "alumni";
  }

  function canAccessAlumniChannel(member) {
    if (!member) return false;
    if (isAarushMember(member)) return true;
    const cat = String(member.category || "").trim().toLowerCase();
    return Boolean(member.isAlumni) || cat === "alumni";
  }

  function canAccessCoreTeamChannel(member) {
    if (!member) return false;
    if (isAarushMember(member)) return true;
    const cat = String(member.category || "").trim().toLowerCase();
    if (Boolean(member.isAlumni) || cat === "alumni") return false;
    return cat === "top table" || cat === "leadership" || cat === "core team";
  }

  function canAccessLeadershipChannel(member) {
    if (!member) return false;
    if (isAarushMember(member)) return true;
    const isAlumni = Boolean(member.isAlumni) || String(member.category || "").trim().toLowerCase() === "alumni";
    if (isAlumni) return false;
    const cat = String(member.category || "").trim().toLowerCase();
    return cat === "top table" || cat === "leadership";
  }

  function isAarushMember(member) {
    if (!member) return false;
    return (
      String(member.memberId || "").toUpperCase() === "OC10001" ||
      String(member.name || "").trim().toLowerCase() === "aarush oberoi"
    );
  }

  function applyAccessPolicy(member) {
    if (!member) return member;
    const key = String(member.memberId || "").toUpperCase();
    const revokedSet = new Set(
      readJsonStorage(REVOKED_ADMINS_KEY, []).map((v) => String(v).toUpperCase())
    );
    const isAlumni = Boolean(member.isAlumni) || member.category === "Alumni";
    const isActivePresident =
      !isAlumni && String(member.role || "").trim().toLowerCase() === "president";
    const isAarush = isAarushMember(member);
    const hasAdmin = (isActivePresident || isAarush) && !revokedSet.has(key);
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
      if (SYNCED_KEYS.has(key)) scheduleCodeFileSync();
    } catch {}
  }

  function showToast(message) {
    try {
      const existing = document.getElementById("opcode-save-toast");
      if (existing) existing.remove();
      const el = document.createElement("div");
      el.id = "opcode-save-toast";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      el.textContent = message;
      Object.assign(el.style, {
        position: "fixed",
        right: "20px",
        bottom: "20px",
        zIndex: "99999",
        padding: "12px 18px",
        background: "#0d0d10",
        color: "#ffffff",
        border: "1px solid #fd5c11",
        boxShadow: "0 10px 30px rgba(0, 0, 0, 0.55)",
        fontFamily: "'Share Tech Mono', 'JetBrains Mono', monospace",
        fontSize: "12px",
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        pointerEvents: "none",
        opacity: "0",
        transform: "translateY(8px)",
        transition: "opacity 180ms ease, transform 180ms ease",
      });
      document.body.appendChild(el);
      requestAnimationFrame(() => {
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
      });
      setTimeout(() => {
        el.style.opacity = "0";
        el.style.transform = "translateY(8px)";
        setTimeout(() => el.remove(), 220);
      }, 3000);
    } catch {}
  }

  function openPhotoDb() {
    return new Promise((resolve) => {
      try {
        const req = indexedDB.open(PHOTO_DB_NAME, 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(PHOTO_STORE_NAME)) {
            db.createObjectStore(PHOTO_STORE_NAME);
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
  }

  async function savePhotoIdb(key, dataUrl) {
    const db = await openPhotoDb();
    if (!db) return false;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(PHOTO_STORE_NAME, "readwrite");
        if (dataUrl) {
          tx.objectStore(PHOTO_STORE_NAME).put(dataUrl, key);
        } else {
          tx.objectStore(PHOTO_STORE_NAME).delete(key);
        }
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      } catch {
        resolve(false);
      }
    });
  }

  async function loadAllPhotosIdb() {
    const db = await openPhotoDb();
    if (!db) return {};
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(PHOTO_STORE_NAME, "readonly");
        const store = tx.objectStore(PHOTO_STORE_NAME);
        const result = {};
        const req = store.openCursor();
        req.onsuccess = (ev) => {
          const cursor = ev.target.result;
          if (cursor) {
            if (typeof cursor.value === "string" && cursor.value.length <= 12000000) {
              result[cursor.key] = cursor.value;
            }
            cursor.continue();
          } else {
            resolve(result);
          }
        };
        req.onerror = () => resolve({});
      } catch {
        resolve({});
      }
    });
  }

  function stripPhotoForStorage(member) {
    if (!member) return member;
    const key = String(member.memberId || "").toUpperCase();
    if (member.photoUrl && String(member.photoUrl).startsWith("data:")) {
      return { ...member, photoUrl: `idb://${key}` };
    }
    return member;
  }

  function mergeProfileOverrides(member, photoMap = {}) {
    if (!member) return member;
    const overridesMap = readJsonStorage(PROFILE_OVERRIDES_KEY, {});
    const key = String(member.memberId || "").toUpperCase();
    const patch = overridesMap[key] ? { ...overridesMap[key] } : {};
    if (Object.prototype.hasOwnProperty.call(patch, "photoUrl") && patch.photoUrl === "") {
      patch.photoUrl = "";
    } else if (photoMap[key]) {
      patch.photoUrl = photoMap[key];
    } else if (patch.photoUrl && String(patch.photoUrl).startsWith("idb://")) {
      patch.photoUrl = "";
    } else if (!patch.photoUrl && member.photoUrl && String(member.photoUrl).startsWith("idb://")) {
      patch.photoUrl = "";
    }
    return applyAccessPolicy(Object.keys(patch).length ? { ...member, ...patch } : member);
  }

  async function loadMembers() {
    await hydrateFromSiteStateFile();
    const storedVersion = localStorage.getItem(ROSTER_VERSION_KEY);
    if (storedVersion !== ROSTER_VERSION) {
      localStorage.removeItem(MEMBERS_KEY);
      localStorage.removeItem(DELETED_IDS_KEY);
      localStorage.setItem(ROSTER_VERSION_KEY, ROSTER_VERSION);
    }
    const deleted = new Set(readJsonStorage(DELETED_IDS_KEY, []).map((v) => String(v).toUpperCase()));
    const photoMap = await loadAllPhotosIdb();
    const overrides = readJsonStorage(MEMBERS_KEY, null);
    if (Array.isArray(overrides) && overrides.length > 0) {
      return overrides
        .filter((m) => !deleted.has(String(m.memberId || "").toUpperCase()))
        .map((m) => mergeProfileOverrides(m, photoMap));
    }
    try {
      const res = await nativeFetch("/members.json", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) {
          return data
            .filter((m) => !deleted.has(String(m.memberId || "").toUpperCase()))
            .map((m) => mergeProfileOverrides(m, photoMap));
        }
      }
    } catch {}
    return [];
  }

  function saveMembersList(members) {
    const cleaned = JSON.stringify(members.map(stripPhotoForStorage));
    try {
      localStorage.setItem(MEMBERS_KEY, cleaned);
    } catch {
      try {
        localStorage.removeItem("opcode_team_cache");
        localStorage.setItem(MEMBERS_KEY, cleaned);
      } catch {}
    }
    scheduleCodeFileSync();
  }

  function isMentorEntry(entry) {
    if (!entry) return false;
    const cat = String(entry.category || "").trim().toLowerCase();
    const role = String(entry.role || "").trim().toLowerCase();
    return cat === "mentors" || cat === "mentor" || role.includes("mentor") || role.includes("teacher in charge");
  }

  function nextMemberId(members, isAlumni = false, isMentor = false) {
    const prefix = isMentor ? "OCM1000" : isAlumni ? "OCA1000" : "OC1000";
    const pattern = isMentor
      ? /^OCM1000(\d+)$/i
      : isAlumni
        ? /^OCA1000(\d+)$/i
        : /^OC1000(\d+)$/i;
    const used = new Set(members.map((m) => String(m.memberId || "").toUpperCase()));
    let maxNum = 0;
    for (const m of members) {
      const match = String(m.memberId || "").match(pattern);
      if (match) {
        const num = parseInt(match[1], 10);
        if (num > maxNum) maxNum = num;
      }
    }
    let next = maxNum + 1;
    while (used.has(`${prefix}${next}`.toUpperCase())) {
      next += 1;
    }
    return `${prefix}${next}`;
  }

  function isJrMemberRecord(m) {
    return Boolean(
      m &&
        (m.isJrMember ||
          String(m.category || "").trim().toLowerCase() === "jr. team" ||
          /^OCJ/i.test(String(m.memberId || "").trim()))
    );
  }

  function normalizeJrList(rawList) {
    const list = Array.isArray(rawList) ? rawList : [];
    let changed = false;
    const used = new Set(
      list.map((m) => String((m && m.memberId) || "").trim().toUpperCase()).filter(Boolean)
    );
    let nextSeq = 1;
    for (const m of list) {
      const match = String((m && m.memberId) || "").match(/^OCJ1000(\d+)$/i);
      if (match) nextSeq = Math.max(nextSeq, Number(match[1]) + 1);
    }
    const normalized = list.map((m, idx) => {
      if (!m || typeof m !== "object") return m;
      let memberId = String(m.memberId || "").trim();
      if (!memberId || memberId === "undefined" || memberId === "null") {
        while (used.has(`OCJ1000${nextSeq}`)) nextSeq += 1;
        memberId = `OCJ1000${nextSeq}`;
        used.add(memberId.toUpperCase());
        nextSeq += 1;
        changed = true;
      }
      const id = m.id !== undefined && m.id !== null && String(m.id) !== "" ? m.id : idx + 1;
      if (id !== m.id) changed = true;
      const sortOrder = Number.isFinite(Number(m.sortOrder)) ? Number(m.sortOrder) : 0;
      if (sortOrder !== m.sortOrder) changed = true;
      return { ...m, id, memberId, sortOrder };
    });
    if (changed) writeJsonStorage(JR_MEMBERS_KEY, normalized);
    return normalized;
  }

  async function loadJrAccounts() {
    const photoMap = await loadAllPhotosIdb();
    return normalizeJrList(readJsonStorage(JR_MEMBERS_KEY, [])).map((m) =>
      mergeProfileOverrides(
        {
          ...m,
          category: m.category || "Jr. Team",
          role: m.role || "Jr. Technocrat",
          isJrMember: true,
          isAlumni: false,
          isAdmin: false,
          isSuperAdmin: false,
          isModerator: false,
          isLead: false,
          permissions: [],
        },
        photoMap
      )
    );
  }

  async function loadAllAccounts() {
    const [main, jr] = await Promise.all([loadMembers(), loadJrAccounts()]);
    const seen = new Set(main.map((m) => String(m.memberId || "").toUpperCase()));
    return [...main, ...jr.filter((m) => !seen.has(String(m.memberId || "").toUpperCase()))];
  }

  function sanitizePublicJr(m) {
    const copy = { ...m };
    delete copy.loginUsername;
    delete copy.password;
    return copy;
  }

  function findMember(members, identifier) {
    const raw = String(identifier || "").trim();
    const needle = raw.toLowerCase();
    if (!needle) return null;
    return (
      members.find((m) => String(m.memberId || "").toLowerCase() === needle) ||
      members.find((m) => String(m.loginUsername || "").toLowerCase() === needle) ||
      members.find((m) => String(m.id) === raw) ||
      members.find((m) => String(m.name || "").toLowerCase() === needle) ||
      members.find((m) => m.email && String(m.email).toLowerCase() === needle) ||
      null
    );
  }

  function verifyPassword(memberId, inputPassword) {
    const key = String(memberId || "").toUpperCase();
    const customMap = readJsonStorage(PASSWORDS_KEY, {});
    const entered = String(inputPassword ?? "");
    if (Object.prototype.hasOwnProperty.call(customMap, key) && customMap[key] !== "") {
      return entered === String(customMap[key]);
    }
    const globalDefault = localStorage.getItem(DEFAULT_PASSWORD_KEY) || DEFAULT_PASSWORD;
    const expected = MEMBER_PASSWORDS[key] ?? globalDefault;
    if (entered === expected || entered.trim() === expected.trim()) {
      return true;
    }
    if (expected === "opcode 2026" && entered === "opcode2026") {
      return true;
    }
    return false;
  }

  function getAuthToken(headers) {
    const raw =
      (headers && typeof headers.get === "function"
        ? headers.get("authorization") || headers.get("Authorization")
        : headers?.authorization || headers?.Authorization) || "";
    return raw.replace(/^Bearer\s+/i, "").trim();
  }

  async function requireSession(members) {
    const session = readJsonStorage(SESSION_KEY, null);
    if (!session) return null;
    return findMember(members, session.memberId);
  }

  function csvEscape(val) {
    const str = String(val ?? "");
    return /[",\n\r]/.test(str) ? `"${str.replace(/"/g, '""')}"` : str;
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
      const sanitized = members.map(({ loginUsername, ...rest }) => rest);
      return jsonResponse(sanitized);
    }

    if (path === "/api/members" && method === "POST") {
      const members = await loadMembers();
      const isAlumniMember = Boolean(body.isAlumni || body.category === "Alumni");
      const isMentorMember = !isAlumniMember && isMentorEntry(body);
      const createActor = await requireSession(members);
      const canCustomIdOnCreate = Boolean(createActor && isAarushMember(createActor));
      const memberId =
        canCustomIdOnCreate && body.memberId && String(body.memberId).trim()
          ? String(body.memberId).trim().toUpperCase()
          : nextMemberId(members, isAlumniMember, isMentorMember);
      const deletedList = readJsonStorage(DELETED_IDS_KEY, []).filter(
        (v) => String(v).toUpperCase() !== memberId.toUpperCase()
      );
      writeJsonStorage(DELETED_IDS_KEY, deletedList);
      const loginUsername = String(body.username || "").trim();
      const rawCreated = {
        id: members.reduce((acc, m) => Math.max(acc, Number(m.id) || 0), 0) + 1,
        memberId,
        name: String(body.name || memberId).trim(),
        role: String(body.role || "Member").trim(),
        category: String(body.category || (isAlumniMember ? "Alumni" : "Technocrats")).trim(),
        sortOrder: Number(body.sortOrder) || members.length + 1,
        isAlumni: isAlumniMember,
        classYear: body.classYear || "",
        photoUrl: body.photoUrl || "",
        email: body.email || "",
        instagramId: body.instagramId || "",
        discordId: body.discordId || "",
        ...(loginUsername ? { loginUsername } : {}),
      };
      if (rawCreated.photoUrl && rawCreated.photoUrl.startsWith("data:")) {
        await savePhotoIdb(memberId, rawCreated.photoUrl);
      }
      if (loginUsername) {
        const overridesMap = readJsonStorage(PROFILE_OVERRIDES_KEY, {});
        overridesMap[memberId.toUpperCase()] = {
          ...(overridesMap[memberId.toUpperCase()] || {}),
          loginUsername,
        };
        writeJsonStorage(PROFILE_OVERRIDES_KEY, overridesMap);
      }
      if (body.password && String(body.password).trim()) {
        const customPasswords = readJsonStorage(PASSWORDS_KEY, {});
        customPasswords[memberId.toUpperCase()] = String(body.password).trim();
        writeJsonStorage(PASSWORDS_KEY, customPasswords);
      }
      const created = applyAccessPolicy(rawCreated);
      saveMembersList([...members, created]);
      await flushCodeFilesToDisk(false);
      showToast(`✓ Member ${memberId} added & code synced`);
      return jsonResponse(created, 201);
    }

    if (path === "/api/members/reorder" && (method === "PUT" || method === "PATCH" || method === "POST")) {
      const members = await loadMembers();
      const orders = Array.isArray(body.orders) ? body.orders : [];
      const orderByKey = new Map();
      for (const item of orders) {
        if (item.id != null) orderByKey.set(String(item.id), Number(item.sortOrder));
        if (item.memberId != null) orderByKey.set(String(item.memberId).toUpperCase(), Number(item.sortOrder));
      }
      const updated = members.map((m) => {
        const byId = orderByKey.get(String(m.id));
        const byMid = orderByKey.get(String(m.memberId || "").toUpperCase());
        const nextOrder = byId ?? byMid;
        return Number.isFinite(nextOrder) ? { ...m, sortOrder: nextOrder } : m;
      });
      saveMembersList(updated);
      showToast("✓ Team order saved");
      return jsonResponse({ ok: true, members: updated });
    }

    if (path === "/api/members/bulk-password" && (method === "PUT" || method === "PATCH" || method === "POST")) {
      const members = await loadMembers();
      const actor = await requireSession(members);
      if (!actor || !actor.isAdmin) {
        return jsonResponse({ error: "Admin access required." }, 403);
      }
      const nextPass = String(body.password || body.newPassword || "").trim();
      if (!nextPass) {
        return jsonResponse({ error: "Password cannot be empty." }, 400);
      }
      const customMap = readJsonStorage(PASSWORDS_KEY, {});
      const actorIsAarush = isAarushMember(actor);
      for (const m of members) {
        if (isAarushMember(m) && !actorIsAarush) continue;
        customMap[String(m.memberId || "").toUpperCase()] = nextPass;
      }
      writeJsonStorage(PASSWORDS_KEY, customMap);
      if (actorIsAarush) {
        localStorage.setItem(DEFAULT_PASSWORD_KEY, nextPass);
      }
      showToast("✓ Bulk password updated");
      return jsonResponse({ ok: true, count: members.length });
    }

    async function applyMemberIdChange(members, target, rawNewId) {
      const nextId = String(rawNewId || "").trim().toUpperCase();
      if (!nextId || /\s/.test(nextId) || nextId.length < 3 || nextId.length > 24) {
        return { error: "Use 3 to 24 characters with no spaces.", status: 400 };
      }
      const oldKey = String(target.memberId || "").toUpperCase();
      if (nextId === oldKey) {
        return { member: target, status: 200 };
      }
      const collision = members.some(
        (m) => m.id !== target.id && String(m.memberId || "").toUpperCase() === nextId
      );
      if (collision) {
        return { error: `Member ID ${nextId} is already assigned.`, status: 409 };
      }

      const overridesMap = readJsonStorage(PROFILE_OVERRIDES_KEY, {});
      if (overridesMap[oldKey]) {
        overridesMap[nextId] = { ...overridesMap[oldKey] };
        if (overridesMap[nextId].photoUrl === `idb://${oldKey}`) {
          overridesMap[nextId].photoUrl = `idb://${nextId}`;
        }
        delete overridesMap[oldKey];
        writeJsonStorage(PROFILE_OVERRIDES_KEY, overridesMap);
      }

      const photoMap = await loadAllPhotosIdb();
      if (photoMap[oldKey]) {
        await savePhotoIdb(nextId, photoMap[oldKey]);
        await savePhotoIdb(oldKey, null);
      }

      const customPw = readJsonStorage(PASSWORDS_KEY, {});
      if (Object.prototype.hasOwnProperty.call(customPw, oldKey)) {
        customPw[nextId] = customPw[oldKey];
        delete customPw[oldKey];
        writeJsonStorage(PASSWORDS_KEY, customPw);
      }

      const revoked = new Set(
        readJsonStorage(REVOKED_ADMINS_KEY, []).map((v) => String(v).toUpperCase())
      );
      if (revoked.has(oldKey)) {
        revoked.delete(oldKey);
        revoked.add(nextId);
        writeJsonStorage(REVOKED_ADMINS_KEY, Array.from(revoked));
      }

      const updatedTarget = applyAccessPolicy({
        ...target,
        memberId: nextId,
        ...(target.photoUrl === `idb://${oldKey}` ? { photoUrl: `idb://${nextId}` } : {}),
      });
      const updatedList = members.map((m) =>
        String(m.memberId || "").toUpperCase() === oldKey ? updatedTarget : m
      );
      saveMembersList(updatedList);

      const session = readJsonStorage(SESSION_KEY, null);
      if (session && String(session.memberId || "").toUpperCase() === oldKey) {
        writeJsonStorage(SESSION_KEY, { token: session.token, memberId: nextId });
      }
      return { member: updatedTarget, status: 200 };
    }

    const memberIdMatch = path.match(/^\/api\/members\/([^/]+)\/id$/);
    if (memberIdMatch && (method === "PATCH" || method === "PUT" || method === "POST")) {
      const members = await loadMembers();
      const actor = await requireSession(members);
      if (!actor || !isAarushMember(actor)) {
        showToast("\u26a0 Only Aarush Oberoi can change IDs");
        return jsonResponse({ error: "Only Aarush Oberoi can change member IDs." }, 403);
      }
      const target = findMember(members, decodeURIComponent(memberIdMatch[1]));
      if (!target) return jsonResponse({ error: "Member not found." }, 404);
      const res = await applyMemberIdChange(members, target, body.memberId ?? body.newId);
      if (res.error) return jsonResponse({ error: res.error }, res.status);
      await flushCodeFilesToDisk(false);
      showToast(`\u2713 ID updated to ${res.member.memberId}`);
      return jsonResponse(res.member);
    }

    const memberAdminMatch = path.match(/^\/api\/members\/([^/]+)\/admin$/);
    if (memberAdminMatch && (method === "PATCH" || method === "PUT")) {
      const members = await loadMembers();
      const actor = await requireSession(members);
      if (!actor || !actor.isAdmin) {
        return jsonResponse({ error: "Admin access required." }, 403);
      }
      const target = findMember(members, decodeURIComponent(memberAdminMatch[1]));
      if (!target) return jsonResponse({ error: "Member not found." }, 404);
      const actorIsAarush = isAarushMember(actor);
      const triesExplicitRevoke =
        body.isAdmin === false ||
        body.isSuperAdmin === false ||
        body.isModerator === false ||
        body.revokeAdmin === true ||
        body.revokeMember === true ||
        (Array.isArray(body.permissions) && body.permissions.length === 0 && target.isAdmin);
      const nextRole =
        body.role !== undefined ? String(body.role || "").trim() : target.role;
      const nextIsAlumni =
        body.isAlumni !== undefined ? Boolean(body.isAlumni) : Boolean(target.isAlumni);
      const nextCategory =
        body.category !== undefined ? String(body.category || "").trim() : target.category;
      const wouldStripAdminByChange =
        target.isAdmin &&
        !isAarushMember(target) &&
        (nextIsAlumni ||
          nextCategory === "Alumni" ||
          String(nextRole || "").trim().toLowerCase() !== "president");
      const triesIdChange =
        body.memberId !== undefined &&
        String(body.memberId || "").trim().toUpperCase() !== String(target.memberId || "").toUpperCase();
      if (!actorIsAarush && triesIdChange) {
        showToast("\u26a0 Only Aarush Oberoi can change IDs");
        return jsonResponse({ error: "Only Aarush Oberoi can change member IDs." }, 403);
      }
      if (!actorIsAarush && (isAarushMember(target) || triesExplicitRevoke || wouldStripAdminByChange)) {
        showToast("\u26a0 Only Aarush Oberoi can revoke powers");
        return jsonResponse(
          { error: "Only Aarush Oberoi can revoke admin or member powers." },
          403
        );
      }
      if (actorIsAarush && (triesExplicitRevoke || body.isAdmin === true || body.isSuperAdmin === true)) {
        const revoked = new Set(
          readJsonStorage(REVOKED_ADMINS_KEY, []).map((v) => String(v).toUpperCase())
        );
        const tKey = String(target.memberId || "").toUpperCase();
        if (triesExplicitRevoke) {
          revoked.add(tKey);
        } else {
          revoked.delete(tKey);
        }
        writeJsonStorage(REVOKED_ADMINS_KEY, Array.from(revoked));
      }
      const mergedRaw = {
        ...target,
        ...(body.name !== undefined ? { name: String(body.name || "").trim() || target.name } : {}),
        ...(body.role !== undefined ? { role: String(body.role || "").trim() } : {}),
        ...(body.category !== undefined ? { category: String(body.category || "").trim() } : {}),
        ...(body.sortOrder !== undefined ? { sortOrder: Number(body.sortOrder) } : {}),
        ...(body.isAlumni !== undefined ? { isAlumni: Boolean(body.isAlumni) } : {}),
        ...(body.classYear !== undefined ? { classYear: body.classYear ? String(body.classYear).trim() : "" } : {}),
        ...(body.email !== undefined ? { email: body.email ? String(body.email).trim() : "" } : {}),
        ...(body.instagramId !== undefined ? { instagramId: body.instagramId ? String(body.instagramId).trim() : "" } : {}),
        ...(body.discordId !== undefined ? { discordId: body.discordId ? String(body.discordId).trim() : "" } : {}),
      };
      const key = String(target.memberId || "").toUpperCase();
      const hasPhotoField = Object.prototype.hasOwnProperty.call(body, "photoUrl");
      const rawAdminPhoto = hasPhotoField && body.photoUrl !== null ? String(body.photoUrl).trim() : "";
      let resolvedAdminPhoto = mergedRaw.photoUrl || "";
      const ovMap = readJsonStorage(PROFILE_OVERRIDES_KEY, {});
      const nextOv = { ...(ovMap[key] || {}) };
      let ovChanged = false;
      if (body.username !== undefined && String(body.username || "").trim()) {
        const nextUser = String(body.username).trim();
        mergedRaw.loginUsername = nextUser;
        nextOv.loginUsername = nextUser;
        ovChanged = true;
      }
      if (hasPhotoField) {
        if (!rawAdminPhoto) {
          await savePhotoIdb(key, null);
          mergedRaw.photoUrl = "";
          resolvedAdminPhoto = "";
          nextOv.photoUrl = "";
          ovChanged = true;
        } else if (rawAdminPhoto.startsWith("data:")) {
          const savedIdb = await savePhotoIdb(key, rawAdminPhoto);
          const storedRef = savedIdb ? `idb://${key}` : rawAdminPhoto;
          mergedRaw.photoUrl = storedRef;
          resolvedAdminPhoto = rawAdminPhoto;
          nextOv.photoUrl = storedRef;
          ovChanged = true;
        } else {
          await savePhotoIdb(key, null);
          mergedRaw.photoUrl = rawAdminPhoto;
          resolvedAdminPhoto = rawAdminPhoto;
          nextOv.photoUrl = rawAdminPhoto;
          ovChanged = true;
        }
      }
      if (ovChanged) {
        ovMap[key] = nextOv;
        writeJsonStorage(PROFILE_OVERRIDES_KEY, ovMap);
      }
      let merged = applyAccessPolicy(mergedRaw);
      const updated = members.map((m) => (m.memberId === target.memberId ? merged : m));
      saveMembersList(updated);
      if (actorIsAarush && triesIdChange) {
        const idRes = await applyMemberIdChange(updated, merged, body.memberId);
        if (idRes.error) return jsonResponse({ error: idRes.error }, idRes.status);
        merged = idRes.member;
      }
      await flushCodeFilesToDisk(false);
      showToast(hasPhotoField && !rawAdminPhoto ? "✓ Photo removed & code synced" : "✓ Member updated & code synced");
      return jsonResponse({ ...merged, photoUrl: resolvedAdminPhoto });
    }

    const memberProfileMatch = path.match(/^\/api\/members\/([^/]+)\/profile$/);
    if (memberProfileMatch && (method === "PATCH" || method === "PUT")) {
      const members = await loadAllAccounts();
      const actor = await requireSession(members);
      if (!actor) return jsonResponse({ error: "Please sign in first." }, 401);

      const rawId = decodeURIComponent(memberProfileMatch[1]);
      const rawIdNorm = String(rawId || "").trim().toUpperCase();
      const actorMatchesRaw =
        String(actor.id ?? "") === String(rawId || "").trim() ||
        String(actor.memberId || "").toUpperCase() === rawIdNorm;
      const target = actorMatchesRaw ? actor : findMember(members, rawId) || actor;
      if (target.memberId !== actor.memberId && !actor.isAdmin) {
        return jsonResponse({ error: "You can only edit your own profile." }, 403);
      }

      const key = String(target.memberId || "").toUpperCase();
      const overridesMap = readJsonStorage(PROFILE_OVERRIDES_KEY, {});
      const prev = overridesMap[key] || {};
      const nextPatch = {
        ...prev,
        ...(Object.prototype.hasOwnProperty.call(body, "email")
          ? { email: body.email ? String(body.email).trim() : "" }
          : {}),
        ...(Object.prototype.hasOwnProperty.call(body, "photoUrl")
          ? { photoUrl: body.photoUrl ? String(body.photoUrl).trim() : "" }
          : {}),
        ...(Object.prototype.hasOwnProperty.call(body, "instagramId")
          ? { instagramId: body.instagramId ? String(body.instagramId).trim() : "" }
          : {}),
        ...(Object.prototype.hasOwnProperty.call(body, "discordId")
          ? { discordId: body.discordId ? String(body.discordId).trim() : "" }
          : {}),
      };
      const resolvedPhoto = Object.prototype.hasOwnProperty.call(nextPatch, "photoUrl")
        ? nextPatch.photoUrl
        : target.photoUrl || "";
      if (Object.prototype.hasOwnProperty.call(nextPatch, "photoUrl")) {
        if (nextPatch.photoUrl && nextPatch.photoUrl.startsWith("data:")) {
          const savedInIdb = await savePhotoIdb(key, nextPatch.photoUrl);
          if (savedInIdb) {
            nextPatch.photoUrl = `idb://${key}`;
          }
        } else {
          await savePhotoIdb(key, null);
        }
      }
      overridesMap[key] = nextPatch;
      writeJsonStorage(PROFILE_OVERRIDES_KEY, overridesMap);
      await syncMemberProfileIntoRoster(key, nextPatch);
      await flushCodeFilesToDisk(false);

      const merged = applyAccessPolicy({ ...target, ...nextPatch, photoUrl: resolvedPhoto });
      showToast("✓ Profile & code synced");
      return jsonResponse(merged);
    }

    const memberPasswordMatch = path.match(/^\/api\/members\/([^/]+)\/password$/);
    if (memberPasswordMatch && (method === "PATCH" || method === "PUT")) {
      const members = await loadAllAccounts();
      const actor = await requireSession(members);
      if (!actor) return jsonResponse({ error: "Please sign in first." }, 401);

      const rawId = decodeURIComponent(memberPasswordMatch[1]);
      const rawIdNorm = String(rawId || "").trim().toUpperCase();
      const actorMatchesRaw =
        String(actor.id ?? "") === String(rawId || "").trim() ||
        String(actor.memberId || "").toUpperCase() === rawIdNorm;
      const target = actorMatchesRaw ? actor : findMember(members, rawId) || actor;
      const isSelf = target.memberId === actor.memberId;
      if (isAarushMember(target) && !isAarushMember(actor)) {
        showToast("\u26a0 Only Aarush Oberoi can change this password");
        return jsonResponse(
          { error: "Only Aarush Oberoi can change Aarush Oberoi's password." },
          403
        );
      }
      if (!isSelf && !actor.isAdmin) {
        return jsonResponse({ error: "You can only change your own password." }, 403);
      }
      if (isSelf && method === "PATCH" && !verifyPassword(target.memberId, body.currentPassword)) {
        return jsonResponse({ error: "Current password is incorrect." }, 400);
      }
      const nextPass = String(body.newPassword || body.password || "").trim();
      if (!nextPass) {
        return jsonResponse({ error: "New password cannot be empty." }, 400);
      }
      const customMap = readJsonStorage(PASSWORDS_KEY, {});
      customMap[String(target.memberId || "").toUpperCase()] = nextPass;
      writeJsonStorage(PASSWORDS_KEY, customMap);
      await flushCodeFilesToDisk(false);
      showToast("✓ Password updated & code synced");
      return jsonResponse({ ok: true });
    }

    const memberDirectMatch = path.match(/^\/api\/members\/([^/]+)$/);
    if (memberDirectMatch && memberDirectMatch[1] !== "stats" && memberDirectMatch[1] !== "public") {
      const members = await loadMembers();
      const target = findMember(members, decodeURIComponent(memberDirectMatch[1]));
      if (method === "GET") {
        return target ? jsonResponse(target) : jsonResponse({ error: "Not found" }, 404);
      }
      if (method === "DELETE") {
        const actor = await requireSession(members);
        if (!actor || !isAarushMember(actor)) {
          showToast("\u26a0 Only Aarush Oberoi can revoke powers");
          return jsonResponse(
            { error: "Only Aarush Oberoi can revoke membership or remove members." },
            403
          );
        }
        if (!target) return jsonResponse({ error: "Not found" }, 404);
        const tKey = String(target.memberId || "").toUpperCase();
        const deleted = Array.from(new Set([...readJsonStorage(DELETED_IDS_KEY, []), target.memberId]));
        writeJsonStorage(DELETED_IDS_KEY, deleted);
        const ovMap = readJsonStorage(PROFILE_OVERRIDES_KEY, {});
        if (ovMap[tKey]) {
          delete ovMap[tKey];
          writeJsonStorage(PROFILE_OVERRIDES_KEY, ovMap);
        }
        const pwMap = readJsonStorage(PASSWORDS_KEY, {});
        if (Object.prototype.hasOwnProperty.call(pwMap, tKey)) {
          delete pwMap[tKey];
          writeJsonStorage(PASSWORDS_KEY, pwMap);
        }
        const revoked = readJsonStorage(REVOKED_ADMINS_KEY, []).filter(
          (v) => String(v).toUpperCase() !== tKey
        );
        writeJsonStorage(REVOKED_ADMINS_KEY, revoked);
        await savePhotoIdb(tKey, null);
        saveMembersList(members.filter((m) => m.memberId !== target.memberId));
        await flushCodeFilesToDisk(false);
        showToast("✓ Member removed & code synced");
        return jsonResponse({ ok: true });
      }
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
        topTable: byCategory["Top Table"] || 0,
        leadership: byCategory["Leadership"] || 0,
        coreTeam: byCategory["Core Team"] || 0,
        technocrats: byCategory["Technocrats"] || 0,
        mentors: byCategory["Mentors"] || 0,
        alumni: members.filter((m) => m.isAlumni || m.category === "Alumni").length,
        byCategory,
      });
    }

    const normalizeJrMembers = (rawList) => {
      const list = Array.isArray(rawList) ? rawList : [];
      let changed = false;
      const used = new Set(
        list.map((m) => String(m && m.memberId || "").trim().toUpperCase()).filter(Boolean)
      );
      let nextSeq = 1;
      for (const m of list) {
        const match = String(m && m.memberId || "").match(/^OCJ1000(\d+)$/i);
        if (match) nextSeq = Math.max(nextSeq, Number(match[1]) + 1);
      }
      const normalized = list.map((m, idx) => {
        if (!m || typeof m !== "object") return m;
        let memberId = String(m.memberId || "").trim();
        if (!memberId || memberId === "undefined" || memberId === "null") {
          while (used.has(`OCJ1000${nextSeq}`)) nextSeq += 1;
          memberId = `OCJ1000${nextSeq}`;
          used.add(memberId.toUpperCase());
          nextSeq += 1;
          changed = true;
        }
        const id = m.id !== undefined && m.id !== null && String(m.id) !== "" ? m.id : idx + 1;
        if (id !== m.id) changed = true;
        const sortOrder = Number.isFinite(Number(m.sortOrder)) ? Number(m.sortOrder) : 0;
        if (sortOrder !== m.sortOrder) changed = true;
        return { ...m, id, memberId, sortOrder };
      });
      if (changed) writeJsonStorage(JR_MEMBERS_KEY, normalized);
      return normalized;
    };

    const matchesJrIdentifier = (m, key) => {
      if (!m || !key) return false;
      const norm = String(key).trim().toLowerCase();
      return (
        String(m.memberId || "").trim().toLowerCase() === norm ||
        String(m.id ?? "").trim().toLowerCase() === norm ||
        String(m.name || "").trim().toLowerCase() === norm
      );
    };

    {
      const activeSession = readJsonStorage(SESSION_KEY, null);
      const reqToken = getAuthToken(headers) || localStorage.getItem("token") || "";
      if (activeSession && reqToken && activeSession.token === reqToken && /^OCJ/i.test(String(activeSession.memberId || ""))) {
        const selfId = String(activeSession.memberId || "").toUpperCase();
        const jrList = readJsonStorage(JR_MEMBERS_KEY, []);
        const selfJr = Array.isArray(jrList)
          ? jrList.find((j) => String((j && j.memberId) || "").toUpperCase() === selfId)
          : null;
        const selfNumId =
          selfJr && selfJr.id !== undefined && selfJr.id !== null ? String(selfJr.id) : "";
        const isSelfProfileApi =
          path.startsWith("/api/auth/") ||
          new RegExp(`^/api/members/${selfId}/(profile|password)$`, "i").test(path) ||
          (selfNumId &&
            new RegExp(`^/api/members/${selfNumId}/(profile|password)$`, "i").test(path));
        const isRestrictedJrPath =
          path.startsWith("/api/chat/") ||
          path.startsWith("/api/comms/") ||
          path.startsWith("/api/portal") ||
          path.startsWith("/api/excel/") ||
          (path === "/api/members" && method !== "GET") ||
          (path.startsWith("/api/members/") && !isSelfProfileApi) ||
          (path.startsWith("/api/jr-members") && method !== "GET") ||
          (path.startsWith("/api/page-content") && method !== "GET");
        if (isRestrictedJrPath) {
          return jsonResponse({ error: "Jr. Team accounts can only access their own profile." }, 403);
        }
      }
    }

    if (path === "/api/jr-members" && method === "GET") {
      const jr = await loadJrAccounts();
      return jsonResponse(jr.map(sanitizePublicJr));
    }

    if (path === "/api/jr-members" && method === "POST") {
      const list = normalizeJrMembers(readJsonStorage(JR_MEMBERS_KEY, []));
      let nextSeq = 1;
      const used = new Set(list.map((m) => String(m.memberId || "").toUpperCase()));
      for (const m of list) {
        const match = String(m.memberId || "").match(/^OCJ1000(\d+)$/i);
        if (match) nextSeq = Math.max(nextSeq, Number(match[1]) + 1);
      }
      while (used.has(`OCJ1000${nextSeq}`)) nextSeq += 1;
      const created = {
        id: list.reduce((acc, m) => Math.max(acc, Number(m.id) || 0), 0) + 1,
        memberId: String(body.memberId || `OCJ1000${nextSeq}`).trim(),
        name: String(body.name || "").trim(),
        role: String(body.role || "Jr. Technocrat").trim(),
        category: String(body.category || "Jr. Team").trim(),
        sortOrder: Number.isFinite(Number(body.sortOrder)) ? Number(body.sortOrder) : 0,
        photoUrl: body.photoUrl ? String(body.photoUrl).trim() : "",
      };
      writeJsonStorage(JR_MEMBERS_KEY, [...list, created]);
      await flushCodeFilesToDisk(false);
      showToast("✓ Jr. Member added & code synced");
      return jsonResponse(created, 201);
    }

    const jrMatch = path.match(/^\/api\/jr-members\/([^/]+)$/);
    if (jrMatch) {
      const id = decodeURIComponent(jrMatch[1]);
      const list = normalizeJrMembers(readJsonStorage(JR_MEMBERS_KEY, []));
      if (method === "DELETE") {
        const targetJr = list.find((m) => matchesJrIdentifier(m, id));
        if (targetJr && targetJr.memberId) {
          const jKey = String(targetJr.memberId).toUpperCase();
          await savePhotoIdb(jKey, null);
          const ovMap = readJsonStorage(PROFILE_OVERRIDES_KEY, {});
          if (ovMap[jKey]) {
            delete ovMap[jKey];
            writeJsonStorage(PROFILE_OVERRIDES_KEY, ovMap);
          }
        }
        const remaining = list.filter((m) => !matchesJrIdentifier(m, id));
        writeJsonStorage(JR_MEMBERS_KEY, remaining);
        await flushCodeFilesToDisk(false);
        showToast("✓ Jr. Technocrat deleted & code synced");
        return jsonResponse({ ok: true, deletedId: id, remainingCount: remaining.length });
      }
      if (method === "PATCH" || method === "PUT") {
        const targetJr = list.find((m) => matchesJrIdentifier(m, id));
        const nextBody = { ...body };
        let resolvedJrPhoto = nextBody.photoUrl;
        if (targetJr && Object.prototype.hasOwnProperty.call(body, "photoUrl")) {
          const jKey = String(targetJr.memberId || "").toUpperCase();
          const rawJrPhoto = body.photoUrl !== null ? String(body.photoUrl).trim() : "";
          const ovMap = readJsonStorage(PROFILE_OVERRIDES_KEY, {});
          if (!rawJrPhoto) {
            await savePhotoIdb(jKey, null);
            nextBody.photoUrl = "";
            resolvedJrPhoto = "";
            ovMap[jKey] = { ...(ovMap[jKey] || {}), photoUrl: "" };
          } else if (rawJrPhoto.startsWith("data:")) {
            const savedIdb = await savePhotoIdb(jKey, rawJrPhoto);
            const ref = savedIdb ? `idb://${jKey}` : rawJrPhoto;
            nextBody.photoUrl = ref;
            resolvedJrPhoto = rawJrPhoto;
            ovMap[jKey] = { ...(ovMap[jKey] || {}), photoUrl: ref };
          } else {
            await savePhotoIdb(jKey, null);
            nextBody.photoUrl = rawJrPhoto;
            resolvedJrPhoto = rawJrPhoto;
            ovMap[jKey] = { ...(ovMap[jKey] || {}), photoUrl: rawJrPhoto };
          }
          writeJsonStorage(PROFILE_OVERRIDES_KEY, ovMap);
        }
        const updated = list.map((m) => (matchesJrIdentifier(m, id) ? { ...m, ...nextBody } : m));
        writeJsonStorage(JR_MEMBERS_KEY, updated);
        await flushCodeFilesToDisk(false);
        showToast("✓ Jr. Member updated & code synced");
        const hit = updated.find((m) => matchesJrIdentifier(m, id));
        return jsonResponse(hit ? { ...hit, ...(resolvedJrPhoto !== undefined ? { photoUrl: resolvedJrPhoto } : {}) } : { ok: true });
      }
    }

    if (path === "/api/excel/export" && method === "GET") {
      const members = await loadMembers();
      const cols = ["memberId", "name", "role", "category", "sortOrder", "isAlumni", "classYear", "email", "instagramId", "discordId"];
      const lines = [cols.join(",")];
      for (const m of members) {
        lines.push(cols.map((c) => csvEscape(m[c])).join(","));
      }
      showToast("✓ Roster exported");
      return new Response(lines.join("\n"), {
        status: 200,
        headers: {
          "Content-Type": "text/csv; charset=utf-8",
          "Content-Disposition": 'attachment; filename="opcode-roster.csv"',
        },
      });
    }

    if (path === "/api/excel/import" && method === "POST") {
      const members = await loadMembers();
      const rows = Array.isArray(body.rows) ? body.rows : Array.isArray(body.members) ? body.members : [];
      if (rows.length > 0) {
        const merged = [...members];
        for (const r of rows) {
          if (!r || !r.name) continue;
          const isAlum = Boolean(r.isAlumni || r.category === "Alumni");
          const isMent = !isAlum && isMentorEntry(r);
          const mid = r.memberId || nextMemberId(merged, isAlum, isMent);
          merged.push(
            applyAccessPolicy({
              id: merged.reduce((acc, m) => Math.max(acc, Number(m.id) || 0), 0) + 1,
              memberId: mid,
              name: String(r.name).trim(),
              role: String(r.role || "Technocrat").trim(),
              category: String(r.category || (isAlum ? "Alumni" : "Technocrats")).trim(),
              sortOrder: Number(r.sortOrder) || merged.length + 1,
              isAlumni: isAlum,
              classYear: r.classYear || "",
              photoUrl: r.photoUrl || "",
              email: r.email || "",
              instagramId: r.instagramId || "",
              discordId: r.discordId || "",
            })
          );
        }
        saveMembersList(merged);
      }
      showToast("✓ Roster imported");
      return jsonResponse({ ok: true, imported: rows.length });
    }

    if (path === "/api/excel/push" && method === "POST") {
      const members = await loadMembers();
      showToast("✓ Roster synced");
      return jsonResponse({ ok: true, count: members.length });
    }

    if (path === "/api/gallery" && method === "GET") {
      await hydrateFromSiteStateFile();
      const stored = readJsonStorage(GALLERY_KEY, []);
      const photoMap = await loadAllPhotosIdb();
      const resolved = (Array.isArray(stored) ? stored : [])
        .map((item) => {
          if (!item || !item.src) return null;
          const s = String(item.src);
          if (s.startsWith("idb://")) {
            const blobKey = s.slice("idb://".length);
            const resolvedData = photoMap[blobKey];
            return resolvedData ? { ...item, src: resolvedData } : null;
          }
          return item;
        })
        .filter(Boolean);
      return jsonResponse(resolved);
    }

    if (path === "/api/gallery" && method === "POST") {
      const members = await loadAllAccounts();
      const actor = await requireSession(members);
      if (!canManageGallery(actor)) {
        return jsonResponse({ error: "Only admins can manage gallery photos." }, 403);
      }
      const rawSrc = String(body.src || "").trim();
      if (!rawSrc) {
        return jsonResponse({ error: "Select an image first." }, 400);
      }
      const id = `gal_${Date.now()}`;
      const blobKey = `gallery_${id}`;
      let storedSrc = rawSrc;
      if (rawSrc.startsWith("data:")) {
        const saved = await savePhotoIdb(blobKey, rawSrc);
        if (saved) {
          storedSrc = `idb://${blobKey}`;
        }
      }
      const metaItem = {
        id,
        src: storedSrc,
        title: String(body.title || "OPCODE Moment").trim() || "OPCODE Moment",
        desc: String(body.desc || "").trim(),
        uploadedAt: new Date().toISOString(),
        custom: true,
      };
      const current = readJsonStorage(GALLERY_KEY, []);
      writeJsonStorage(GALLERY_KEY, [...(Array.isArray(current) ? current : []), metaItem]);
      await flushCodeFilesToDisk(false);
      showToast("✓ Photo added to gallery");
      return jsonResponse({ ...metaItem, src: rawSrc }, 201);
    }

    const galleryItemMatch = path.match(/^\/api\/gallery\/([^/]+)$/);
    if (galleryItemMatch && method === "DELETE") {
      const members = await loadAllAccounts();
      const actor = await requireSession(members);
      if (!canManageGallery(actor)) {
        return jsonResponse({ error: "Only admins can manage gallery photos." }, 403);
      }
      const targetId = decodeURIComponent(galleryItemMatch[1]);
      const current = readJsonStorage(GALLERY_KEY, []);
      const remaining = (Array.isArray(current) ? current : []).filter(
        (it) => String(it && it.id) !== targetId
      );
      writeJsonStorage(GALLERY_KEY, remaining);
      await savePhotoIdb(`gallery_${targetId}`, null);
      await flushCodeFilesToDisk(false);
      showToast("✓ Photo removed from gallery");
      return jsonResponse({ ok: true, id: targetId });
    }

    if (path === "/api/page-content" && method === "GET") {
      return jsonResponse(readJsonStorage(PAGE_CONTENT_KEY, []));
    }

    const pageMatch = path.match(/^\/api\/page-content\/([^/]+)$/);
    if (pageMatch) {
      const pageId = decodeURIComponent(pageMatch[1]);
      const pages = readJsonStorage(PAGE_CONTENT_KEY, []);
      if (method === "GET") {
        const hit = pages.find((p) => p.pageId === pageId);
        return hit ? jsonResponse(hit) : jsonResponse({ error: "Not found" }, 404);
      }
      if (method === "PUT" || method === "PATCH" || method === "POST") {
        const nextEntry = { pageId, content: String(body.content || ""), updatedAt: new Date().toISOString() };
        const filtered = pages.filter((p) => p.pageId !== pageId);
        writeJsonStorage(PAGE_CONTENT_KEY, [...filtered, nextEntry]);
        showToast("✓ Page saved");
        return jsonResponse(nextEntry);
      }
      if (method === "DELETE") {
        writeJsonStorage(PAGE_CONTENT_KEY, pages.filter((p) => p.pageId !== pageId));
        showToast("✓ Page reset");
        return jsonResponse({ ok: true });
      }
    }

    const loadPortalBoard = () => {
      const raw = readJsonStorage(PORTAL_ITEMS_KEY, null);
      const base = {
        xenium: { notes: "", items: [] },
        competitions: { notes: "", items: [] },
        annualDay: { notes: "", items: [] },
      };
      if (raw && typeof raw === "object" && !Array.isArray(raw)) {
        return {
          xenium: {
            notes: typeof raw.xenium?.notes === "string" ? raw.xenium.notes : "",
            items: Array.isArray(raw.xenium?.items) ? raw.xenium.items : [],
          },
          competitions: {
            notes: typeof raw.competitions?.notes === "string" ? raw.competitions.notes : "",
            items: Array.isArray(raw.competitions?.items) ? raw.competitions.items : [],
          },
          annualDay: {
            notes: typeof raw.annualDay?.notes === "string" ? raw.annualDay.notes : "",
            items: Array.isArray(raw.annualDay?.items) ? raw.annualDay.items : [],
          },
        };
      }
      return base;
    };

    if (path === "/api/portal" || path.startsWith("/api/portal/")) {
      const membersForPortal = await loadAllAccounts();
      const portalActor = await requireSession(membersForPortal);
      if (isAlumniOnlyMember(portalActor)) {
        return jsonResponse({ error: "Alumni accounts do not have access to event tracker boards." }, 403);
      }
    }

    if (path === "/api/portal" && method === "GET") {
      return jsonResponse(loadPortalBoard());
    }

    if (path.startsWith("/api/portal/")) {
      const sectionKey = decodeURIComponent(path.slice("/api/portal/".length));
      const board = loadPortalBoard();
      const canonicalKey =
        sectionKey === "annual-day" ? "annualDay" : sectionKey;
      const currentSection = board[canonicalKey] || { notes: "", items: [] };
      if (method === "GET") {
        return jsonResponse(currentSection);
      }
      if (method === "PATCH" || method === "PUT" || method === "POST") {
        const members = await loadAllAccounts();
        const actor = await requireSession(members);
        const actorIsMentor =
          actor &&
          (isMentorEntry(actor) || /^OCM/i.test(String(actor.memberId || "")));
        const canEditBoard =
          actor &&
          (actor.isAdmin ||
            (actorIsMentor &&
              ["xenium", "competitions", "annualDay"].includes(canonicalKey)));
        if (!canEditBoard) {
          return jsonResponse({ error: "Permission denied for this section." }, 403);
        }
        const nextSection = {
          notes: body.notes !== undefined ? String(body.notes) : currentSection.notes,
          items: Array.isArray(body.items) ? body.items : currentSection.items,
        };
        board[canonicalKey] = nextSection;
        writeJsonStorage(PORTAL_ITEMS_KEY, board);
        showToast("✓ Saved");
        return jsonResponse(nextSection);
      }
    }

    if (path === "/api/comms/config") {
      const members = await loadAllAccounts();
      const actor = await requireSession(members);
      const actorIsMentor =
        actor &&
        (isMentorEntry(actor) || /^OCM/i.test(String(actor.memberId || "")));
      const baseChannels = actorIsMentor
        ? [{ id: "all", label: "SECTOR // ALL" }]
        : [
            { id: "all", label: "SECTOR // ALL" },
            { id: "core-team", label: "SECTOR // CORE-TEAM" },
            { id: "leadership", label: "SECTOR // LEADERSHIP" },
            { id: "top-table", label: "SECTOR // TOP-TABLE" },
            { id: "alumni", label: "SECTOR // ALUMNI" },
          ];
      const channels = baseChannels.map((ch) => ({
        ...ch,
        restricted: !canAccessCommsChannel(actor, ch.id),
      }));
      return jsonResponse({
        wsUrl: "",
        iceServers: [{ urls: "stun:stun.l.google.com:19302" }],
        channels,
      });
    }

    if (path.startsWith("/api/comms/")) {
      return jsonResponse([]);
    }

    if (path === "/api/chat/upload" && method === "POST") {
      const dataUrl = String(body.fileBase64 || body.dataUrl || "");
      return jsonResponse({
        ok: true,
        url: dataUrl,
        fileUrl: dataUrl,
        fileName: String(body.fileName || "attachment"),
      });
    }

    if (path.startsWith("/api/chat/")) {
      const members = await loadAllAccounts();
      const actor = await requireSession(members);
      const actorIsMentor =
        actor &&
        (isMentorEntry(actor) || /^OCM/i.test(String(actor.memberId || "")));
      const chats = readJsonStorage(CHAT_MESSAGES_KEY, []);
      const subPath = path.slice("/api/chat/".length);
      const parts = subPath.split("/").filter(Boolean);
      const channel = parts[0] || "all";
      if (!canAccessCommsChannel(actor, channel)) {
        return jsonResponse({ error: "This comms channel is restricted for your rank." }, 403);
      }
      if (method === "GET") {
        const visible = chats.filter((c) => canAccessCommsChannel(actor, c.channel || "all"));
        if (channel === "all" && parts.length === 1) {
          return jsonResponse(visible);
        }
        return jsonResponse(visible.filter((c) => (c.channel || "all") === channel));
      }
      if (method === "POST") {
        const text = String(body.content ?? body.text ?? body.message ?? "");
        const msg = {
          id: Date.now(),
          channel,
          senderId: (actor && actor.id) || 0,
          senderMemberId: (actor && actor.memberId) || "",
          senderName: (actor && actor.name) || "Member",
          senderRole: (actor && actor.role) || "",
          senderPhoto: (actor && actor.photoUrl) || "",
          content: text,
          text,
          attachmentUrl: body.attachmentUrl || body.fileUrl || "",
          readBy: actor ? `,${actor.id},` : ",",
          createdAt: new Date().toISOString(),
          ...body,
        };
        writeJsonStorage(CHAT_MESSAGES_KEY, [...chats, msg]);
        return jsonResponse(msg, 201);
      }
      if (method === "DELETE") {
        const msgId = parts[parts.length - 1];
        writeJsonStorage(CHAT_MESSAGES_KEY, chats.filter((c) => String(c.id) !== String(msgId)));
        showToast("✓ Message deleted");
        return jsonResponse({ ok: true });
      }
    }

    if (path === "/api/auth/lookup" && method === "POST") {
      const members = await loadAllAccounts();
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
      const members = await loadAllAccounts();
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
      const members = await loadAllAccounts();
      const member = findMember(members, session.memberId);
      if (!member) {
        return jsonResponse({ error: "Unauthorized" }, 401);
      }
      return jsonResponse(member);
    }

    if (path === "/api/auth/logout" && method === "POST") {
      localStorage.removeItem(SESSION_KEY);
      showToast("✓ Signed out");
      return jsonResponse({ ok: true });
    }

    if (path === "/api/auth/username" && (method === "POST" || method === "PUT" || method === "PATCH")) {
      const members = await loadAllAccounts();
      const actor = await requireSession(members);
      if (!actor) return jsonResponse({ error: "Please sign in first." }, 401);
      const nextUsername = String(body.username || "").trim();
      if (!nextUsername) {
        return jsonResponse({ error: "Username cannot be empty." }, 400);
      }
      const taken = members.some(
        (m) =>
          m.memberId !== actor.memberId &&
          (String(m.loginUsername || "").toLowerCase() === nextUsername.toLowerCase() ||
            String(m.memberId || "").toLowerCase() === nextUsername.toLowerCase())
      );
      if (taken) {
        return jsonResponse({ error: "That login username is already taken." }, 409);
      }
      const key = String(actor.memberId || "").toUpperCase();
      const overridesMap = readJsonStorage(PROFILE_OVERRIDES_KEY, {});
      overridesMap[key] = { ...(overridesMap[key] || {}), loginUsername: nextUsername };
      writeJsonStorage(PROFILE_OVERRIDES_KEY, overridesMap);
      await flushCodeFilesToDisk(false);
      showToast("\u2713 Username & code synced");
      return jsonResponse({ ok: true, loginUsername: nextUsername });
    }

    if (path === "/api/auth/email" && method === "PATCH") {
      const members = await loadAllAccounts();
      const actor = await requireSession(members);
      if (!actor) return jsonResponse({ error: "Unauthorized" }, 401);
      const key = String(actor.memberId || "").toUpperCase();
      const overridesMap = readJsonStorage(PROFILE_OVERRIDES_KEY, {});
      const nextEmail = String(body.email || "").trim();
      overridesMap[key] = { ...(overridesMap[key] || {}), email: nextEmail };
      writeJsonStorage(PROFILE_OVERRIDES_KEY, overridesMap);
      await syncMemberProfileIntoRoster(key, { email: nextEmail });
      await flushCodeFilesToDisk(false);
      showToast("✓ Email & code synced");
      return jsonResponse(applyAccessPolicy({ ...actor, email: nextEmail }));
    }

    if (path === "/api/auth/profile" && (method === "PUT" || method === "PATCH")) {
      const members = await loadAllAccounts();
      const current = await requireSession(members);
      if (!current) return jsonResponse({ error: "Unauthorized" }, 401);
      if (body.password) {
        if (!verifyPassword(current.memberId, body.currentPassword)) {
          return jsonResponse({ error: "Current password is incorrect." }, 400);
        }
        const customMap = readJsonStorage(PASSWORDS_KEY, {});
        customMap[String(current.memberId || "").toUpperCase()] = String(body.password);
        writeJsonStorage(PASSWORDS_KEY, customMap);
      }
      let updatedCurrent = current;
      if (body.username !== undefined && String(body.username).trim() !== "") {
        const nextLogin = String(body.username).trim();
        const taken = members.some(
          (m) =>
            m.memberId !== current.memberId &&
            (String(m.loginUsername || "").toLowerCase() === nextLogin.toLowerCase() ||
              String(m.memberId || "").toLowerCase() === nextLogin.toLowerCase())
        );
        if (taken) {
          return jsonResponse({ error: "That login username is already taken." }, 409);
        }
        const curKey = String(current.memberId || "").toUpperCase();
        const overridesMap = readJsonStorage(PROFILE_OVERRIDES_KEY, {});
        overridesMap[curKey] = { ...(overridesMap[curKey] || {}), loginUsername: nextLogin };
        writeJsonStorage(PROFILE_OVERRIDES_KEY, overridesMap);
        updatedCurrent = applyAccessPolicy({ ...updatedCurrent, loginUsername: nextLogin });
        await flushCodeFilesToDisk(false);
      }
      if (
        body.memberId !== undefined &&
        String(body.memberId).trim() !== "" &&
        String(body.memberId).trim().toUpperCase() !== String(current.memberId || "").toUpperCase()
      ) {
        if (!isAarushMember(current)) {
          showToast("\u26a0 Only Aarush Oberoi can change IDs");
          return jsonResponse({ error: "Only Aarush Oberoi can change member IDs." }, 403);
        }
        const idRes = await applyMemberIdChange(members, updatedCurrent, body.memberId);
        if (idRes.error) return jsonResponse({ error: idRes.error }, idRes.status);
        updatedCurrent = idRes.member;
        await flushCodeFilesToDisk(false);
      }
      showToast("✓ Profile saved");
      return jsonResponse(updatedCurrent);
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

  function mountUsernameEditor() {
    try {
      const session = readJsonStorage(SESSION_KEY, null);
      if (!session || !window.location.pathname.toLowerCase().startsWith("/portal")) {
        const old = document.getElementById("opcode-username-card");
        if (old) old.remove();
        return;
      }
      const forms = Array.from(document.querySelectorAll("form"));
      const profileForm = forms.find((f) => {
        const txt = (f.textContent || "").toLowerCase();
        return txt.includes("instagram") || txt.includes("discord");
      });
      if (!profileForm || document.getElementById("opcode-username-card")) return;

      const key = String(session.memberId || "").toUpperCase();
      const overridesMap = readJsonStorage(PROFILE_OVERRIDES_KEY, {});
      const currentLogin = (overridesMap[key] && overridesMap[key].loginUsername) || "";

      const box = document.createElement("div");
      box.id = "opcode-username-card";
      Object.assign(box.style, {
        marginTop: "18px",
        padding: "16px",
        border: "1px solid rgba(253, 92, 17, 0.35)",
        background: "rgba(13, 13, 16, 0.72)",
        display: "flex",
        flexDirection: "column",
        gap: "10px",
      });

      const title = document.createElement("label");
      title.textContent = "LOGIN USERNAME (PRIVATE — NOT SHOWN ON PLAYCARDS)";
      Object.assign(title.style, {
        fontFamily: "'Share Tech Mono', monospace",
        fontSize: "11px",
        letterSpacing: "0.1em",
        color: "#fd5c11",
      });

      const row = document.createElement("div");
      Object.assign(row.style, {
        display: "flex",
        gap: "10px",
        flexWrap: "wrap",
      });

      const input = document.createElement("input");
      input.type = "text";
      input.value = currentLogin;
      input.placeholder = `Current ID: ${session.memberId}`;
      Object.assign(input.style, {
        flex: "1 1 200px",
        padding: "10px 12px",
        background: "#09090c",
        color: "#ffffff",
        border: "1px solid rgba(255, 255, 255, 0.18)",
        fontFamily: "'Share Tech Mono', monospace",
        fontSize: "13px",
      });

      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = "CHANGE USERNAME";
      btn.className = "portal-btn";
      Object.assign(btn.style, {
        padding: "10px 16px",
        background: "#fd5c11",
        color: "#09090c",
        border: "none",
        fontFamily: "'Share Tech Mono', monospace",
        fontSize: "12px",
        letterSpacing: "0.08em",
        cursor: "pointer",
      });

      const msg = document.createElement("div");
      Object.assign(msg.style, {
        fontFamily: "'Share Tech Mono', monospace",
        fontSize: "11px",
        color: "#ffffff",
      });

      btn.addEventListener("click", async () => {
        msg.textContent = "";
        const res = await fetch("/api/auth/username", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username: input.value.trim() }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          msg.style.color = "#ff7533";
          msg.textContent = data.error || "Could not update username.";
          return;
        }
        msg.style.color = "#ffffff";
        msg.textContent = `\u2713 Login username set to ${data.loginUsername} (hidden from playcards).`;
      });

      row.appendChild(input);
      row.appendChild(btn);
      box.appendChild(title);
      box.appendChild(row);
      box.appendChild(msg);
      profileForm.parentNode.insertBefore(box, profileForm.nextSibling);
    } catch {}
  }

  async function mountMemberIdEditor() {
    try {
      const session = readJsonStorage(SESSION_KEY, null);
      const p = window.location.pathname.toLowerCase();
      if (!session || !(p.startsWith("/portal") || p.startsWith("/admin"))) {
        const old = document.getElementById("opcode-id-manager");
        if (old) old.remove();
        return;
      }
      const members = await loadMembers();
      const actor = findMember(members, session.memberId);
      if (!actor || !isAarushMember(actor)) {
        const old = document.getElementById("opcode-id-manager");
        if (old) old.remove();
        return;
      }
      const anchor =
        document.getElementById("opcode-username-card") ||
        document.querySelector(".portal-section") ||
        document.querySelector("form");
      if (!anchor || document.getElementById("opcode-id-manager")) return;

      const box = document.createElement("div");
      box.id = "opcode-id-manager";
      Object.assign(box.style, {
        marginTop: "14px",
        padding: "16px",
        border: "1px solid rgba(253, 92, 17, 0.35)",
        background: "rgba(13, 13, 16, 0.72)",
        display: "flex",
        flexDirection: "column",
        gap: "10px",
      });

      const title = document.createElement("label");
      title.textContent = "ADMIN — CHANGE ANY MEMBER ID";
      Object.assign(title.style, {
        fontFamily: "'Share Tech Mono', monospace",
        fontSize: "11px",
        letterSpacing: "0.1em",
        color: "#fd5c11",
      });

      const row = document.createElement("div");
      Object.assign(row.style, { display: "flex", gap: "10px", flexWrap: "wrap" });

      const select = document.createElement("select");
      Object.assign(select.style, {
        flex: "1 1 220px",
        padding: "10px 12px",
        background: "#09090c",
        color: "#ffffff",
        border: "1px solid rgba(255, 255, 255, 0.18)",
        fontFamily: "'Share Tech Mono', monospace",
        fontSize: "12px",
      });
      for (const m of members) {
        const opt = document.createElement("option");
        opt.value = m.memberId;
        opt.textContent = `${m.memberId} — ${m.name} (${m.category})`;
        select.appendChild(opt);
      }

      const input = document.createElement("input");
      input.type = "text";
      input.value = select.value;
      input.placeholder = "New ID (e.g. OC10001, OCA10001, OCM10001)";
      Object.assign(input.style, {
        flex: "0 1 200px",
        padding: "10px 12px",
        background: "#09090c",
        color: "#ffffff",
        border: "1px solid rgba(255, 255, 255, 0.18)",
        fontFamily: "'Share Tech Mono', monospace",
        fontSize: "13px",
      });
      select.addEventListener("change", () => {
        input.value = select.value;
      });

      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = "CHANGE ID";
      btn.className = "portal-btn";
      Object.assign(btn.style, {
        padding: "10px 16px",
        background: "#fd5c11",
        color: "#09090c",
        border: "none",
        fontFamily: "'Share Tech Mono', monospace",
        fontSize: "12px",
        letterSpacing: "0.08em",
        cursor: "pointer",
      });

      const msg = document.createElement("div");
      Object.assign(msg.style, {
        fontFamily: "'Share Tech Mono', monospace",
        fontSize: "11px",
        color: "#ffffff",
      });

      btn.addEventListener("click", async () => {
        msg.textContent = "";
        const res = await fetch(`/api/members/${encodeURIComponent(select.value)}/id`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ memberId: input.value.trim() }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          msg.style.color = "#ff7533";
          msg.textContent = data.error || "Could not update ID.";
          return;
        }
        const opt = Array.from(select.options).find((o) => o.value === select.value);
        if (opt) {
          opt.value = data.memberId;
          opt.textContent = `${data.memberId} — ${data.name} (${data.category})`;
          select.value = data.memberId;
        }
        input.value = data.memberId;
        msg.style.color = "#ffffff";
        msg.textContent = `✓ Updated ID to ${data.memberId}.`;
      });

      row.appendChild(select);
      row.appendChild(input);
      row.appendChild(btn);
      box.appendChild(title);
      box.appendChild(row);
      box.appendChild(msg);
      anchor.parentNode.insertBefore(box, anchor.nextSibling);
    } catch {}
  }

  if (typeof window !== "undefined") {
    const obs = new MutationObserver(() => { mountUsernameEditor(); mountMemberIdEditor(); mountCodeSyncBar(); });

    async function mountCodeSyncBar() {
      try {
        const session = readJsonStorage(SESSION_KEY, null);
        const p = window.location.pathname.toLowerCase();
        if (!session || !(p.startsWith("/portal") || p.startsWith("/admin"))) {
          const old = document.getElementById("opcode-code-sync-bar");
          if (old) old.remove();
          return;
        }
        const members = await loadMembers();
        const actor = findMember(members, session.memberId);
        if (!actor || !isAarushMember(actor)) {
          const old = document.getElementById("opcode-code-sync-bar");
          if (old) old.remove();
          return;
        }
        const anchor =
          document.getElementById("opcode-id-manager") ||
          document.getElementById("opcode-username-card") ||
          document.querySelector(".portal-section") ||
          document.querySelector("form");
        if (!anchor || document.getElementById("opcode-code-sync-bar")) return;

        const existingHandle = await loadDirHandle();
        const box = document.createElement("div");
        box.id = "opcode-code-sync-bar";
        Object.assign(box.style, {
          marginTop: "14px",
          padding: "14px 16px",
          border: "1px solid rgba(253, 92, 17, 0.35)",
          background: "rgba(0, 0, 0, 0.88)",
          display: "flex",
          flexDirection: "column",
          gap: "10px",
        });

        const label = document.createElement("div");
        label.textContent = existingHandle
          ? "AUTO-SYNC TO CODE: LINKED (members.json & site-state.json update on every save)"
          : "AUTO-SYNC TO CODE: LINK YOUR OPCODE 2 FOLDER ONCE SO EVERY SAVE UPDATES THE FILES";
        Object.assign(label.style, {
          fontFamily: "'Share Tech Mono', monospace",
          fontSize: "11px",
          letterSpacing: "0.08em",
          color: "#fd5c11",
        });

        const row = document.createElement("div");
        Object.assign(row.style, { display: "flex", gap: "10px", flexWrap: "wrap" });

        const linkBtn = document.createElement("button");
        linkBtn.type = "button";
        linkBtn.textContent = existingHandle ? "SYNC CODE FILES NOW" : "LINK OPCODE 2 FOLDER";
        linkBtn.className = "portal-btn";
        Object.assign(linkBtn.style, {
          padding: "9px 14px",
          fontSize: "11px",
          cursor: "pointer",
        });
        linkBtn.addEventListener("click", async () => {
          if (typeof window.showDirectoryPicker === "function") {
            try {
              let handle = await loadDirHandle();
              if (!handle) {
                handle = await window.showDirectoryPicker({ mode: "readwrite" });
                await saveDirHandle(handle);
              }
              const ok = await flushCodeFilesToDisk(true);
              if (ok) {
                label.textContent =
                  "AUTO-SYNC TO CODE: LINKED (members.json & site-state.json update on every save)";
                linkBtn.textContent = "SYNC CODE FILES NOW";
              }
            } catch {}
          } else {
            showToast("Use Download Files in this browser");
          }
        });

        const dlBtn = document.createElement("button");
        dlBtn.type = "button";
        dlBtn.textContent = "DOWNLOAD UPDATED JSON";
        dlBtn.className = "portal-btn portal-btn--ghost";
        Object.assign(dlBtn.style, {
          padding: "9px 14px",
          fontSize: "11px",
          cursor: "pointer",
        });
        dlBtn.addEventListener("click", async () => {
          const members = await loadMembers();
          downloadJsonFile("members.json", members.map(stripPhotoForStorage));
          downloadJsonFile("site-state.json", buildSiteStatePayload());
          showToast("✓ Downloaded members.json & site-state.json");
        });

        row.appendChild(linkBtn);
        row.appendChild(dlBtn);
        box.appendChild(label);
        box.appendChild(row);
        anchor.parentNode.insertBefore(box, anchor.nextSibling);
      } catch {}
    }

    document.addEventListener("DOMContentLoaded", () => {
      hydrateFromSiteStateFile();
      mountUsernameEditor();
      mountMemberIdEditor();
      mountCodeSyncBar();
      obs.observe(document.body, { childList: true, subtree: true });
    });
  }
})();
