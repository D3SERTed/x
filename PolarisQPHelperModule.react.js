__d("PolarisQPHelperModule.react", ["cx", "invariant", "$InternalEnum", "ConstUriUtils", "PolarisExternalLink.react", "PolarisFastLink.react", "PolarisGenericStrings", "isStringNullOrEmpty", "joinClasses", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s, u) {
    "use strict";
    var e, c = e || (e = o("react"));

    function d(e) {
        var t = /igw:\/\/(.*)/,
            n = /igw:\/\/root\/(.*)/,
            r = e.match(t),
            o = e.match(n);
        return r ? o ? o[1] : r[1] : null
    }

    function m(e, t) {
        if (!r("isStringNullOrEmpty")(t)) {
            var n = d(t);
            if (!r("isStringNullOrEmpty")(n)) return c.jsx(r("PolarisFastLink.react"), {
                href: n,
                children: e
            });
            var o = t;
            if (t.includes("webview")) {
                if (o = decodeURIComponent(t.split("url=")[1]), o.includes("www.instagram.com")) return c.jsx(r("PolarisFastLink.react"), {
                    href: o.split("www.instagram.com")[1],
                    children: e
                });
                o.includes("https://") || (o = "https://" + o)
            }
            return c.jsx(r("PolarisExternalLink.react"), {
                href: o,
                children: e
            })
        }
        return e
    }

    function p(e) {
        var t = o("react-compiler-runtime").c(12),
            n = e.Button,
            r = e.callback,
            a = e.type;
        n || u(0, 51593);
        var i = e[a + "Action"];
        if (!i) return null;
        var l = a[0].toUpperCase() + a.slice(1),
            s = e["on" + l + "ButtonClick"],
            d = a === "primary",
            p;
        t[0] !== i.dismiss_promotion || t[1] !== r || t[2] !== s ? (p = function(t) {
            r(s, i.dismiss_promotion, t)
        }, t[0] = i.dismiss_promotion, t[1] = r, t[2] = s, t[3] = p) : p = t[3];
        var _ = p,
            f;
        t[4] !== n || t[5] !== i || t[6] !== _ || t[7] !== d ? (f = i ? c.jsx(n, {
            action: i,
            isPrimary: d,
            onClick: _
        }) : null, t[4] = n, t[5] = i, t[6] = _, t[7] = d, t[8] = f) : f = t[8];
        var g = f,
            h;
        return t[9] !== i || t[10] !== g ? (h = i && g ? m(g, i.url) : null, t[9] = i, t[10] = g, t[11] = h) : h = t[11], h
    }

    function _(e) {
        var t = o("react-compiler-runtime").c(4),
            n = e.className,
            a = e.dismissAction,
            i = e.onClick,
            l;
        return t[0] !== n || t[1] !== a || t[2] !== i ? (l = a ? c.jsx("button", {
            className: r("joinClasses")(n, "_9_57", "_a9_t"),
            onClick: i,
            children: c.jsx("span", {
                className: "_a9_u",
                children: o("PolarisGenericStrings").CLOSE_TEXT
            })
        }) : null, t[0] = n, t[1] = a, t[2] = i, t[3] = l) : l = t[3], l
    }

    function f(e) {
        var t = o("react-compiler-runtime").c(5),
            n = e.className,
            a = e.image,
            i = e.size;
        if (!a) return null;
        a.uri != null && a.uri !== "" && (a.spriteClass == null || a.spriteClass === "") || (a.uri == null || a.uri === "") && a.spriteClass != null && a.spriteClass !== "" || u(0, 51604);
        var l;
        return t[0] !== n || t[1] !== a.spriteClass || t[2] !== a.uri || t[3] !== i ? (l = a.uri != null && a.uri !== "" ? c.jsx("img", {
            alt: "",
            className: n,
            height: i,
            src: a.uri,
            width: i
        }) : c.jsx("div", {
            className: r("joinClasses")(n, a.spriteClass),
            height: i,
            width: i
        }), t[0] = n, t[1] = a.spriteClass, t[2] = a.uri, t[3] = i, t[4] = l) : l = t[4], l
    }

    function g(e) {
        var t = o("react-compiler-runtime").c(3),
            n = e.className,
            r = e.text,
            a;
        return t[0] !== n || t[1] !== r ? (a = r && r.text != null && r.text !== "" && r.text !== !1 && r.text !== 0 ? c.jsx("div", {
            className: n,
            children: r.text
        }) : null, t[0] = n, t[1] = r, t[2] = a) : a = t[2], a
    }
    var h = n("$InternalEnum")({
        FX_FETA_PRE_MIGRATION_DIALOG: "fx_feta_pre_migration_dialog",
        FX_FETA_TOS_DIALOG: "fx_feta_tos_dialog",
        IG_UBI_INBOX_UPSELL: "/ig_ubi_inbox_upsell/",
        OREGON_CUSTOM_GENDER_CONSENT_URL: "/consent/"
    });

    function y(e) {
        var t, n, r = o("ConstUriUtils").getUri(e),
            a = Object.keys((t = r == null ? void 0 : r.getQueryData()) != null ? t : {}),
            i = r == null ? void 0 : r.removeQueryParams(a);
        if (i == null) return null;
        var l = h.cast(i == null ? void 0 : i.toString());
        if (l == null) return null;
        var s = (n = r == null ? void 0 : r.getQueryData()) != null ? n : {};
        return {
            action: l,
            actionData: s
        }
    }
    l.getQPDeepLinkUrl = d, l.QPButton = p, l.QPDismiss = _, l.QPImage = f, l.QPText = g, l.QPCustomActionURL = h, l.getQPCustomActionDataFromUrl = y
}), 98)