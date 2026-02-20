import { definePlugin as i, EXTENSION_POINTS as a } from "@gsmflow/plugin-sdk";
const y = i({
  id: "cms-core",
  name: "CMS Core",
  version: "1.0.0",
  permissions: ["db.read", "db.write"],
  setup(e) {
    e.register(a.CMS.BLOCK, {
      priority: 1,
      handler: async (r, t) => {
        const s = t;
        switch (s.type) {
          case "hero":
            return o(s.content);
          case "features":
            return c(s.content);
          case "cta":
            return l(s.content);
          case "testimonials":
            return d(s.content);
          case "pricing":
            return u(s.content);
          default:
            return null;
        }
      }
    }), e.register(a.CMS.SHORTCODE, {
      priority: 1,
      handler: async (r, t) => {
        const s = t;
        switch (s.name) {
          case "button":
            return m(s.attributes, s.content);
          case "alert":
            return g(s.attributes, s.content);
          case "card":
            return b(s.attributes, s.content);
          case "grid":
            return p(s.attributes, s.content);
          default:
            return null;
        }
      }
    }), e.register(a.CMS.VARIABLE, {
      priority: 1,
      handler: async (r, t) => {
        switch (t.name) {
          case "site.name":
            return await f(r);
          case "site.description":
            return await h(r);
          case "site.url":
            return await v(r);
          case "user.name":
            return r.user?.email || "Guest";
          case "user.email":
            return r.user?.email || "";
          case "date.now":
            return (/* @__PURE__ */ new Date()).toISOString();
          case "date.year":
            return (/* @__PURE__ */ new Date()).getFullYear().toString();
          default:
            return null;
        }
      }
    }), e.register(a.ADMIN.SIDEBAR_ITEM, {
      priority: 1,
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      handler: async (r) => ({
        id: "cms",
        label: "Content",
        href: "/admin/cms",
        children: [
          {
            id: "cms-pages",
            label: "Pages",
            href: "/admin/cms/pages"
          },
          {
            id: "cms-collections",
            label: "Collections",
            href: "/admin/cms/collections"
          },
          {
            id: "cms-media",
            label: "Media",
            href: "/admin/cms/media"
          }
        ]
      })
    });
  },
  async onInstall(e) {
    if (e.log.info("CMS plugin installed"), e.hasPermission("db.write"))
      try {
        await e.db.execute(
          `INSERT INTO cms_collections (id, name, schema_json, created_at) 
					 VALUES (?, ?, ?, ?)`,
          [
            "blog",
            "Blog Posts",
            JSON.stringify({
              fields: [
                { name: "title", type: "text", required: !0 },
                { name: "slug", type: "text", required: !0 },
                { name: "content", type: "richtext", required: !0 },
                { name: "excerpt", type: "textarea" },
                { name: "featured_image", type: "image" },
                { name: "author", type: "text" },
                { name: "published_at", type: "datetime" }
              ]
            }),
            (/* @__PURE__ */ new Date()).toISOString()
          ]
        ), e.log.info("Created default blog collection");
      } catch (r) {
        e.log.error("Failed to create default collections", {
          error: r instanceof Error ? r.message : String(r)
        });
      }
  },
  async onEnable(e) {
    e.log.info("CMS plugin enabled");
  },
  async onDisable(e) {
    e.log.info("CMS plugin disabled");
  },
  async onUninstall(e) {
    e.log.info("CMS plugin uninstalled");
  }
});
function o(e) {
  const r = e.title || "Welcome", t = e.subtitle || "", s = e.ctaText || "Get Started", n = e.ctaUrl || "#";
  return `
		<section class="hero bg-gradient-to-r from-primary to-accent py-20">
			<div class="container mx-auto px-4 text-center">
				<h1 class="text-5xl font-bold text-white mb-4">${r}</h1>
				${t ? `<p class="text-xl text-white/90 mb-8">${t}</p>` : ""}
				<a href="${n}" class="btn btn-lg btn-white">${s}</a>
			</div>
		</section>
	`;
}
function c(e) {
  return `
		<section class="features py-16">
			<div class="container mx-auto px-4">
				<div class="grid grid-cols-1 md:grid-cols-3 gap-8">
					${(e.features || []).map(
    (t) => `
						<div class="feature-card text-center">
							<div class="icon text-4xl mb-4">${t.icon || "✨"}</div>
							<h3 class="text-xl font-bold mb-2">${t.title || ""}</h3>
							<p class="text-muted-foreground">${t.description || ""}</p>
						</div>
					`
  ).join("")}
				</div>
			</div>
		</section>
	`;
}
function l(e) {
  const r = e.title || "Ready to get started?", t = e.description || "", s = e.buttonText || "Sign Up", n = e.buttonUrl || "#";
  return `
		<section class="cta bg-card py-16">
			<div class="container mx-auto px-4 text-center">
				<h2 class="text-3xl font-bold mb-4">${r}</h2>
				${t ? `<p class="text-lg text-muted-foreground mb-8">${t}</p>` : ""}
				<a href="${n}" class="btn btn-lg btn-primary">${s}</a>
			</div>
		</section>
	`;
}
function d(e) {
  return `
		<section class="testimonials py-16">
			<div class="container mx-auto px-4">
				<h2 class="text-3xl font-bold text-center mb-12">What Our Customers Say</h2>
				<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
					${(e.testimonials || []).map(
    (t) => `
						<div class="testimonial-card bg-card p-6 rounded-lg">
							<p class="text-muted-foreground mb-4">"${t.quote || ""}"</p>
							<div class="author">
								<p class="font-bold">${t.author || ""}</p>
								<p class="text-sm text-muted-foreground">${t.role || ""}</p>
							</div>
						</div>
					`
  ).join("")}
				</div>
			</div>
		</section>
	`;
}
function u(e) {
  return `
		<section class="pricing py-16">
			<div class="container mx-auto px-4">
				<h2 class="text-3xl font-bold text-center mb-12">Choose Your Plan</h2>
				<div class="grid grid-cols-1 md:grid-cols-3 gap-8">
					${(e.plans || []).map(
    (t) => `
						<div class="pricing-card bg-card p-8 rounded-lg border ${t.featured ? "border-primary" : "border-border"}">
							${t.featured ? '<div class="badge badge-primary mb-4">Popular</div>' : ""}
							<h3 class="text-2xl font-bold mb-2">${t.name || ""}</h3>
							<div class="price text-4xl font-bold mb-4">
								${t.price || "0"}<span class="text-lg text-muted-foreground">/mo</span>
							</div>
							<ul class="features mb-6 space-y-2">
								${(t.features || []).map((s) => `<li>✓ ${s}</li>`).join("")}
							</ul>
							<a href="${t.ctaUrl || "#"}" class="btn btn-block ${t.featured ? "btn-primary" : "btn-outline"}">
								${t.ctaText || "Get Started"}
							</a>
						</div>
					`
  ).join("")}
				</div>
			</div>
		</section>
	`;
}
function m(e, r) {
  const t = e.variant || "primary", s = e.size || "default";
  return `<a href="${e.href || "#"}" class="btn btn-${t} btn-${s}">${r || "Button"}</a>`;
}
function g(e, r) {
  const t = e.type || "info", s = {
    info: "ℹ️",
    success: "✓",
    warning: "⚠️",
    error: "✗"
  }[t];
  return `
		<div class="alert alert-${t} flex items-start gap-3 p-4 rounded-lg mb-4">
			<span class="text-xl">${s}</span>
			<div>${r || ""}</div>
		</div>
	`;
}
function b(e, r) {
  const t = e.title || "";
  return `
		<div class="card bg-card p-6 rounded-lg border border-border">
			${t ? `<h3 class="text-xl font-bold mb-4">${t}</h3>` : ""}
			<div>${r || ""}</div>
		</div>
	`;
}
function p(e, r) {
  return `
		<div class="grid grid-cols-1 md:grid-cols-${e.cols || "2"} gap-6">
			${r || ""}
		</div>
	`;
}
async function f(e) {
  if (!e.hasPermission("db.read"))
    return "GSM Flow";
  try {
    return (await e.db.query(
      "SELECT value FROM settings WHERE key = 'site_name' LIMIT 1"
    ))[0]?.value || "GSM Flow";
  } catch {
    return "GSM Flow";
  }
}
async function h(e) {
  if (!e.hasPermission("db.read"))
    return "Professional GSM unlocking services";
  try {
    return (await e.db.query(
      "SELECT value FROM settings WHERE key = 'site_description' LIMIT 1"
    ))[0]?.value || "Professional GSM unlocking services";
  } catch {
    return "Professional GSM unlocking services";
  }
}
async function v(e) {
  if (!e.hasPermission("db.read"))
    return "https://gsmflow.com";
  try {
    return (await e.db.query(
      "SELECT value FROM settings WHERE key = 'site_url' LIMIT 1"
    ))[0]?.value || "https://gsmflow.com";
  } catch {
    return "https://gsmflow.com";
  }
}
export {
  y as default
};
//# sourceMappingURL=index.js.map
