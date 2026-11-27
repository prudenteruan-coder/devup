/* ==========================================================================
   Dev Up — Camada de Persistência no Navegador (localStorage — Zero Banco)
   Gerencia contas, sessões, recuperação de senha, páginas, leads e contatos
   ========================================================================== */

(function () {
  window.DevUp = window.DevUp || {};

  const KEYS = {
    USERS: "devup_v1_users",
    SESSION: "devup_v1_session",
    PAGES: "devup_v1_pages",
    LEADS: "devup_v1_leads",
    RESETS: "devup_v1_resets",
    PLATFORM_CONTACTS: "devup_v1_platform_contacts",
    RATE_LIMIT: "devup_v1_rate_limit",
  };

  function readList(key) {
    try {
      const raw = localStorage.getItem(key);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function writeJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      throw new Error(
        "Limite de armazenamento do navegador atingido. Tente reduzir o tamanho das imagens enviadas."
      );
    }
  }

  function checkRateLimit(bucket, maxRequests, windowMs) {
    const now = Date.now();
    let map = {};
    try {
      map = JSON.parse(localStorage.getItem(KEYS.RATE_LIMIT) || "{}");
    } catch {
      map = {};
    }
    const entries = (map[bucket] || []).filter(function (ts) {
      return now - ts < windowMs;
    });
    if (entries.length >= maxRequests) {
      return false;
    }
    entries.push(now);
    map[bucket] = entries;
    try {
      localStorage.setItem(KEYS.RATE_LIMIT, JSON.stringify(map));
    } catch {
      // ignora erro de quota no rate limit
    }
    return true;
  }

  // ---------- AUTENTICAÇÃO ----------

  async function registerUser(input) {
    const U = window.DevUp.Utils;
    const name = String(input.name || "").trim();
    const email = String(input.email || "").trim().toLowerCase();
    const password = String(input.password || "");
    const companyName = String(input.companyName || "").trim();

    if (name.length < 2) throw new Error("Informe seu nome completo (mínimo de 2 caracteres).");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("Informe um e-mail válido.");
    if (password.length < 8) throw new Error("A senha precisa ter pelo menos 8 caracteres.");

    const users = readList(KEYS.USERS);
    if (users.some(function (u) { return u.email === email; })) {
      throw new Error("Já existe uma conta cadastrada com este e-mail.");
    }

    const passwordHash = await U.hashSecret(password);
    const now = new Date().toISOString();
    const user = {
      id: U.generateId("usr"),
      name,
      email,
      passwordHash,
      phone: "",
      companyName,
      createdAt: now,
      updatedAt: now,
    };

    users.push(user);
    writeJson(KEYS.USERS, users);
    createSession(user.id);
    return sanitizeUser(user);
  }

  async function loginUser(input) {
    const U = window.DevUp.Utils;
    const email = String(input.email || "").trim().toLowerCase();
    const password = String(input.password || "");

    if (!email || !password) {
      throw new Error("Informe e-mail e senha para entrar.");
    }

    const users = readList(KEYS.USERS);
    const user = users.find(function (u) {
      return u.email === email;
    });
    if (!user) {
      throw new Error("E-mail ou senha incorretos.");
    }

    const hash = await U.hashSecret(password);
    if (hash !== user.passwordHash) {
      throw new Error("E-mail ou senha incorretos.");
    }

    createSession(user.id);
    return sanitizeUser(user);
  }

  function createSession(userId) {
    const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24 * 7).toISOString(); // 7 dias
    writeJson(KEYS.SESSION, {
      userId,
      createdAt: new Date().toISOString(),
      expiresAt,
    });
  }

  function logoutUser() {
    localStorage.removeItem(KEYS.SESSION);
  }

  function getCurrentUser() {
    try {
      const raw = localStorage.getItem(KEYS.SESSION);
      if (!raw) return null;
      const session = JSON.parse(raw);
      if (!session || !session.userId || new Date(session.expiresAt) < new Date()) {
        localStorage.removeItem(KEYS.SESSION);
        return null;
      }
      const users = readList(KEYS.USERS);
      const user = users.find(function (u) {
        return u.id === session.userId;
      });
      return user ? sanitizeUser(user) : null;
    } catch {
      return null;
    }
  }

  function sanitizeUser(user) {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone || "",
      companyName: user.companyName || "",
      createdAt: user.createdAt,
    };
  }

  function requireAuth() {
    const user = getCurrentUser();
    if (!user) {
      const target = encodeURIComponent(window.location.pathname.split("/").pop() + window.location.search);
      window.location.href = "entrar.html?retorno=" + target;
      return null;
    }
    return user;
  }

  async function updateProfile(input) {
    const U = window.DevUp.Utils;
    const current = getCurrentUser();
    if (!current) throw new Error("Você precisa estar logado.");

    const name = String(input.name || "").trim();
    const email = String(input.email || "").trim().toLowerCase();
    const phone = String(input.phone || "").trim();
    const companyName = String(input.companyName || "").trim();
    const currentPassword = String(input.currentPassword || "");
    const newPassword = String(input.newPassword || "");

    if (name.length < 2) throw new Error("Informe seu nome.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("Informe um e-mail válido.");

    const users = readList(KEYS.USERS);
    const idx = users.findIndex(function (u) {
      return u.id === current.id;
    });
    if (idx === -1) throw new Error("Conta não encontrada.");

    const emailConflict = users.some(function (u) {
      return u.email === email && u.id !== current.id;
    });
    if (emailConflict) throw new Error("Este e-mail já está em uso por outra conta.");

    let nextHash = users[idx].passwordHash;
    if (newPassword) {
      if (newPassword.length < 8) {
        throw new Error("A nova senha precisa ter pelo menos 8 caracteres.");
      }
      const curHash = await U.hashSecret(currentPassword);
      if (curHash !== users[idx].passwordHash) {
        throw new Error("A senha atual informada está incorreta.");
      }
      nextHash = await U.hashSecret(newPassword);
    }

    users[idx] = Object.assign({}, users[idx], {
      name,
      email,
      phone,
      companyName,
      passwordHash: nextHash,
      updatedAt: new Date().toISOString(),
    });
    writeJson(KEYS.USERS, users);
    return sanitizeUser(users[idx]);
  }

  function requestPasswordReset(emailInput) {
    const U = window.DevUp.Utils;
    const email = String(emailInput || "").trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new Error("Informe um e-mail válido.");
    }
    const users = readList(KEYS.USERS);
    const user = users.find(function (u) {
      return u.email === email;
    });
    if (!user) {
      return {
        message: "Se o e-mail estiver cadastrado neste navegador, geramos um código de recuperação.",
      };
    }

    const code = Math.floor(100000 + Math.random() * 900000).toString();
    const resets = readList(KEYS.RESETS).filter(function (r) {
      return r.userId !== user.id;
    });
    resets.push({
      id: U.generateId("rst"),
      userId: user.id,
      email: user.email,
      code,
      expiresAt: new Date(Date.now() + 1000 * 60 * 30).toISOString(),
    });
    writeJson(KEYS.RESETS, resets);

    return {
      message: "Código de recuperação gerado com validade de 30 minutos.",
      code,
    };
  }

  async function resetPasswordWithCode(emailInput, codeInput, newPassword) {
    const U = window.DevUp.Utils;
    const email = String(emailInput || "").trim().toLowerCase();
    const code = String(codeInput || "").trim();
    if (String(newPassword || "").length < 8) {
      throw new Error("A nova senha precisa ter pelo menos 8 caracteres.");
    }

    const resets = readList(KEYS.RESETS);
    const match = resets.find(function (r) {
      return r.email === email && r.code === code && new Date(r.expiresAt) > new Date();
    });
    if (!match) {
      throw new Error("Código inválido ou expirado. Solicite um novo código.");
    }

    const users = readList(KEYS.USERS);
    const idx = users.findIndex(function (u) {
      return u.id === match.userId;
    });
    if (idx === -1) throw new Error("Conta não encontrada.");

    users[idx].passwordHash = await U.hashSecret(newPassword);
    users[idx].updatedAt = new Date().toISOString();
    writeJson(KEYS.USERS, users);

    writeJson(
      KEYS.RESETS,
      resets.filter(function (r) {
        return r.id !== match.id;
      })
    );
    return true;
  }

  // ---------- LANDING PAGES ----------

  function isSlugAvailable(slug, excludePageId) {
    const U = window.DevUp.Utils;
    const cleanSlug = U.slugify(slug);
    const check = U.validateSlugFormat(cleanSlug);
    if (!check.valid) {
      return { available: false, slug: cleanSlug, error: check.error };
    }
    const pages = readList(KEYS.PAGES);
    const conflict = pages.some(function (p) {
      return p.slug === cleanSlug && p.id !== excludePageId;
    });
    if (conflict) {
      return {
        available: false,
        slug: cleanSlug,
        error: "Este endereço já está sendo utilizado por outra página.",
        suggestedSlug: ensureUniqueSlug(cleanSlug, excludePageId),
      };
    }
    return { available: true, slug: cleanSlug };
  }

  function ensureUniqueSlug(desired, excludePageId) {
    const U = window.DevUp.Utils;
    const base = U.slugify(desired) || "minha-pagina";
    const pages = readList(KEYS.PAGES);
    let candidate = base;
    let counter = 2;
    while (
      !U.validateSlugFormat(candidate).valid ||
      pages.some(function (p) {
        return p.slug === candidate && p.id !== excludePageId;
      })
    ) {
      candidate = base + "-" + counter;
      counter += 1;
    }
    return candidate;
  }

  function getUserPages() {
    const user = getCurrentUser();
    if (!user) return [];
    const pages = readList(KEYS.PAGES);
    const leads = readList(KEYS.LEADS);
    return pages
      .filter(function (p) {
        return p.userId === user.id;
      })
      .sort(function (a, b) {
        return new Date(b.updatedAt) - new Date(a.updatedAt);
      })
      .map(function (p) {
        const leadsCount = leads.filter(function (l) {
          return l.landingPageId === p.id;
        }).length;
        return Object.assign({}, p, { leadsCount });
      });
  }

  function getPageById(id) {
    const user = getCurrentUser();
    if (!user) return null;
    const pages = readList(KEYS.PAGES);
    const page = pages.find(function (p) {
      return p.id === id && p.userId === user.id;
    });
    return page ? JSON.parse(JSON.stringify(page)) : null;
  }

  function getPublicPageBySlug(slug) {
    const clean = window.DevUp.Utils.slugify(slug);
    const pages = readList(KEYS.PAGES);
    const page = pages.find(function (p) {
      return p.slug === clean && p.status === "PUBLISHED";
    });
    return page ? JSON.parse(JSON.stringify(page)) : null;
  }

  function createPage(input) {
    const U = window.DevUp.Utils;
    const user = getCurrentUser();
    if (!user) throw new Error("Você precisa entrar na sua conta para criar páginas.");

    const name = String(input.name || "").trim();
    if (name.length < 2) throw new Error("Informe o nome da página.");

    const slugStatus = isSlugAvailable(input.slug || name);
    let finalSlug = slugStatus.slug;
    if (!slugStatus.available) {
      if (input.autoResolveSlug) {
        finalSlug = ensureUniqueSlug(input.slug || name);
      } else {
        const err = new Error(slugStatus.error || "Endereço inválido.");
        err.suggestedSlug = slugStatus.suggestedSlug;
        throw err;
      }
    }

    const now = new Date().toISOString();
    const status = input.status === "PUBLISHED" ? "PUBLISHED" : "DRAFT";
    const page = {
      id: U.generateId("pg"),
      userId: user.id,
      templateId: input.templateId || "barbearia-premium",
      name,
      slug: finalSlug,
      status,
      businessInfo: JSON.parse(JSON.stringify(input.businessInfo)),
      content: JSON.parse(JSON.stringify(input.content)),
      theme: JSON.parse(JSON.stringify(input.theme)),
      publishedAt: status === "PUBLISHED" ? now : null,
      viewsCount: 0,
      createdAt: now,
      updatedAt: now,
    };

    const pages = readList(KEYS.PAGES);
    pages.push(page);
    writeJson(KEYS.PAGES, pages);
    return page;
  }

  function updatePage(id, patch) {
    const user = getCurrentUser();
    if (!user) throw new Error("Você precisa estar logado.");

    const pages = readList(KEYS.PAGES);
    const idx = pages.findIndex(function (p) {
      return p.id === id && p.userId === user.id;
    });
    if (idx === -1) throw new Error("Página não encontrada.");

    const current = pages[idx];
    let nextSlug = current.slug;
    if (patch.slug !== undefined && patch.slug !== current.slug) {
      const slugStatus = isSlugAvailable(patch.slug, current.id);
      if (!slugStatus.available) {
        throw new Error(slugStatus.error || "Este endereço não está disponível.");
      }
      nextSlug = slugStatus.slug;
    }

    const nextStatus = patch.status || current.status;
    let publishedAt = current.publishedAt;
    if (nextStatus === "PUBLISHED" && !publishedAt) {
      publishedAt = new Date().toISOString();
    }

    const updated = Object.assign({}, current, {
      name: patch.name !== undefined ? String(patch.name).trim() : current.name,
      slug: nextSlug,
      templateId: patch.templateId || current.templateId,
      status: nextStatus,
      businessInfo: patch.businessInfo
        ? JSON.parse(JSON.stringify(patch.businessInfo))
        : current.businessInfo,
      content: patch.content ? JSON.parse(JSON.stringify(patch.content)) : current.content,
      theme: patch.theme ? JSON.parse(JSON.stringify(patch.theme)) : current.theme,
      publishedAt,
      updatedAt: new Date().toISOString(),
    });

    pages[idx] = updated;
    writeJson(KEYS.PAGES, pages);
    return updated;
  }

  function deletePage(id) {
    const user = getCurrentUser();
    if (!user) throw new Error("Não autenticado.");
    const pages = readList(KEYS.PAGES);
    const exists = pages.some(function (p) {
      return p.id === id && p.userId === user.id;
    });
    if (!exists) throw new Error("Página não encontrada.");

    writeJson(
      KEYS.PAGES,
      pages.filter(function (p) {
        return !(p.id === id && p.userId === user.id);
      })
    );
    const leads = readList(KEYS.LEADS).filter(function (l) {
      return l.landingPageId !== id;
    });
    writeJson(KEYS.LEADS, leads);
    return true;
  }

  function duplicatePage(id) {
    const source = getPageById(id);
    if (!source) throw new Error("Página não encontrada.");
    const copySlug = ensureUniqueSlug(source.slug + "-copia");
    return createPage({
      name: source.name + " (Cópia)",
      slug: copySlug,
      templateId: source.templateId,
      status: "DRAFT",
      businessInfo: source.businessInfo,
      content: source.content,
      theme: source.theme,
    });
  }

  function togglePageStatus(id) {
    const page = getPageById(id);
    if (!page) throw new Error("Página não encontrada.");
    const nextStatus = page.status === "PUBLISHED" ? "DRAFT" : "PUBLISHED";
    return updatePage(id, { status: nextStatus });
  }

  function incrementPageViews(slug) {
    const clean = window.DevUp.Utils.slugify(slug);
    const pages = readList(KEYS.PAGES);
    const idx = pages.findIndex(function (p) {
      return p.slug === clean && p.status === "PUBLISHED";
    });
    if (idx !== -1) {
      pages[idx].viewsCount = (pages[idx].viewsCount || 0) + 1;
      try {
        localStorage.setItem(KEYS.PAGES, JSON.stringify(pages));
      } catch {
        // ignora
      }
    }
  }

  // ---------- LEADS / CONTATOS RECEBIDOS ----------

  function submitLead(slug, data) {
    const U = window.DevUp.Utils;
    if (data.website_hp && String(data.website_hp).trim().length > 0) {
      return { ok: true, message: "Mensagem enviada com sucesso!" }; // honeypot anti-spam
    }
    if (!checkRateLimit("lead:" + slug, 5, 1000 * 60 * 5)) {
      throw new Error("Muitas mensagens enviadas em pouco tempo. Aguarde alguns instantes.");
    }

    const name = String(data.name || "").trim();
    const email = String(data.email || "").trim().toLowerCase();
    const phone = String(data.phone || "").trim();
    const message = String(data.message || "").trim();

    if (name.length < 2) throw new Error("Informe seu nome.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("Informe um e-mail válido.");
    if (message.length < 5) throw new Error("Escreva uma mensagem com pelo menos 5 caracteres.");
    if (!data.consent) throw new Error("É necessário concordar com o envio dos dados para contato.");

    const page = getPublicPageBySlug(slug);
    if (!page) {
      return {
        ok: true,
        message: "Mensagem recebida! Para atendimento mais rápido, você também pode chamar no WhatsApp.",
      };
    }

    const leads = readList(KEYS.LEADS);
    leads.unshift({
      id: U.generateId("ld"),
      landingPageId: page.id,
      pageName: page.name,
      pageSlug: page.slug,
      ownerId: page.userId,
      name,
      email,
      phone,
      message,
      isRead: false,
      createdAt: new Date().toISOString(),
    });
    writeJson(KEYS.LEADS, leads);
    return { ok: true, message: "Mensagem enviada com sucesso! Retornaremos em breve." };
  }

  function getUserLeads() {
    const user = getCurrentUser();
    if (!user) return [];
    const pages = getUserPages();
    const pageIds = new Set(
      pages.map(function (p) {
        return p.id;
      })
    );
    return readList(KEYS.LEADS)
      .filter(function (l) {
        return l.ownerId === user.id || pageIds.has(l.landingPageId);
      })
      .sort(function (a, b) {
        return new Date(b.createdAt) - new Date(a.createdAt);
      });
  }

  function markLeadRead(leadId, isRead) {
    const user = getCurrentUser();
    if (!user) return false;
    const leads = readList(KEYS.LEADS);
    const idx = leads.findIndex(function (l) {
      return l.id === leadId && l.ownerId === user.id;
    });
    if (idx === -1) return false;
    leads[idx].isRead = Boolean(isRead);
    writeJson(KEYS.LEADS, leads);
    return true;
  }

  function deleteLead(leadId) {
    const user = getCurrentUser();
    if (!user) return false;
    const leads = readList(KEYS.LEADS).filter(function (l) {
      return !(l.id === leadId && l.ownerId === user.id);
    });
    writeJson(KEYS.LEADS, leads);
    return true;
  }

  // ---------- CONTATO INSTITUCIONAL ----------

  function submitPlatformContact(data) {
    const U = window.DevUp.Utils;
    if (data.website_hp && String(data.website_hp).trim().length > 0) {
      return { message: "Mensagem enviada com sucesso!" };
    }
    const name = String(data.name || "").trim();
    const email = String(data.email || "").trim().toLowerCase();
    const subject = String(data.subject || "").trim();
    const message = String(data.message || "").trim();

    if (name.length < 2) throw new Error("Informe seu nome.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("Informe um e-mail válido.");
    if (subject.length < 2) throw new Error("Informe o assunto.");
    if (message.length < 10) throw new Error("Escreva uma mensagem com pelo menos 10 caracteres.");

    const list = readList(KEYS.PLATFORM_CONTACTS);
    list.unshift({
      id: U.generateId("cnt"),
      name,
      email,
      subject,
      message,
      createdAt: new Date().toISOString(),
    });
    writeJson(KEYS.PLATFORM_CONTACTS, list);
    return { message: "Mensagem registrada com sucesso! Obrigado por entrar em contato com a Dev Up." };
  }

  window.DevUp.Store = {
    registerUser,
    loginUser,
    logoutUser,
    getCurrentUser,
    requireAuth,
    updateProfile,
    requestPasswordReset,
    resetPasswordWithCode,
    isSlugAvailable,
    ensureUniqueSlug,
    getUserPages,
    getPageById,
    getPublicPageBySlug,
    createPage,
    updatePage,
    deletePage,
    duplicatePage,
    togglePageStatus,
    incrementPageViews,
    submitLead,
    getUserLeads,
    markLeadRead,
    deleteLead,
    submitPlatformContact,
  };
})();
