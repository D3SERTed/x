__d("PolarisLanguageSwitcher.react", ["fbt", "IGDSBox.react", "IGDSChevronIcon.react", "IGDSTextVariants.react", "PolarisFastLink.react", "PolarisGenericStrings", "PolarisIsLoggedIn", "PolarisLocales", "PolarisRoutes", "PolarisUA", "gkx", "polarisLogAction", "react", "react-compiler-runtime", "stylex", "usePolarisResetLocale"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u, c = u || (u = o("react")),
        d = "English",
        m = {
            root: {
                cursor: "x1ypdohk",
                display: "x1rg5ohu",
                position: "x1n2onr6",
                verticalAlign: "x16dsc37",
                $$css: !0
            }
        };

    function p(e) {
        for (var t of Object.values(r("PolarisLocales").supported_locales))
            if (t.primary_code === e) return t.display_name;
        return d
    }

    function _(e) {
        var t = o("react-compiler-runtime").c(7),
            n = e.textColor,
            a = e.useCurrentLanguageLabel;
        if (a === !0) {
            var i;
            t[0] === Symbol.for("react.memo_cache_sentinel") ? (i = p(r("PolarisLocales").language_code), t[0] = i) : i = t[0];
            var l;
            t[1] !== n ? (l = c.jsx(o("IGDSTextVariants.react").IGDSTextBody2, {
                color: n,
                children: i
            }), t[1] = n, t[2] = l) : l = t[2];
            var u;
            t[3] === Symbol.for("react.memo_cache_sentinel") ? (u = c.jsx(r("IGDSBox.react"), {
                alignItems: "center",
                justifyContent: "center",
                marginStart: 1,
                position: "relative",
                children: c.jsx(r("IGDSChevronIcon.react"), {
                    alt: o("PolarisGenericStrings").DOWN_CHEVRON_ALT,
                    color: "ig-secondary-text",
                    direction: "down",
                    size: 12
                })
            }), t[3] = u) : u = t[3];
            var d;
            return t[4] !== l ? (d = c.jsxs(r("IGDSBox.react"), {
                alignItems: "center",
                direction: "row",
                justifyContent: "center",
                children: [l, u]
            }), t[4] = l, t[5] = d) : d = t[5], d
        }
        var m;
        return t[6] === Symbol.for("react.memo_cache_sentinel") ? (m = c.jsx(c.Fragment, {
            children: s._( /*BTDS*/ "Language")
        }), t[6] = m) : m = t[6], m
    }

    function f(t) {
        var n = o("react-compiler-runtime").c(22),
            a = t.children,
            i = t.textColor,
            l = t.useCurrentLanguageLabel,
            u = t.useQueryParam,
            d = t.variant,
            p = t.xstyle,
            f = l === void 0 ? !0 : l,
            y = u === void 0 ? !1 : u,
            C = d === void 0 ? "dropdown" : d,
            b = r("usePolarisResetLocale")(y),
            v;
        n[0] !== b ? (v = function(t) {
            var e = t.target.value;
            b(e), o("PolarisUA").isDesktop() && r("polarisLogAction")("changeLocale", {
                source_of_action: location
            })
        }, n[0] = b, n[1] = v) : v = n[1];
        var S = v,
            R = h,
            L;
        n[2] !== a || n[3] !== i || n[4] !== f ? (L = a != null ? a : c.jsx(_, {
            textColor: i,
            useCurrentLanguageLabel: f
        }), n[2] = a, n[3] = i, n[4] = f, n[5] = L) : L = n[5];
        var E = L;
        if (C === "link" && o("PolarisIsLoggedIn").isLoggedIn() && r("gkx")("25336")) {
            var k;
            n[6] !== p ? (k = [m.root, p], n[6] = p, n[7] = k) : k = n[7];
            var I;
            return n[8] !== E || n[9] !== k ? (I = c.jsx(r("PolarisFastLink.react"), {
                href: o("PolarisRoutes").LANGUAGE_PREFERENCES_PATH,
                xstyle: k,
                children: E
            }), n[8] = E, n[9] = k, n[10] = I) : I = n[10], I
        } else {
            var T;
            n[11] !== p ? (T = (e || (e = r("stylex"))).props(m.root, p), n[11] = p, n[12] = T) : T = n[12];
            var D, x;
            n[13] === Symbol.for("react.memo_cache_sentinel") ? (D = s._( /*BTDS*/ "Switch Display Language"), x = {
                className: "x1ypdohk x5yr21d x1o0tod xg01cxk x10l6tqk x13vifvy xh8yej3"
            }, n[13] = D, n[14] = x) : (D = n[13], x = n[14]);
            var $;
            n[15] === Symbol.for("react.memo_cache_sentinel") ? ($ = Object.values(r("PolarisLocales").supported_locales).map(g), n[15] = $) : $ = n[15];
            var P;
            if (n[16] !== S) {
                var N;
                P = c.jsx("select", babelHelpers.extends({
                    "aria-label": D
                }, x, {
                    "data-testid": void 0,
                    onChange: S,
                    onFocus: R,
                    value: (N = r("PolarisLocales").language_code) != null ? N : void 0,
                    children: $
                })), n[16] = S, n[17] = P
            } else P = n[17];
            var M;
            return n[18] !== E || n[19] !== P || n[20] !== T ? (M = c.jsxs("span", babelHelpers.extends({}, T, {
                children: [E, P]
            })), n[18] = E, n[19] = P, n[20] = T, n[21] = M) : M = n[21], M
        }
    }

    function g(e) {
        var t = e.display_name,
            n = e.primary_code;
        return c.jsx("option", {
            value: n,
            children: t
        }, n)
    }
    g.displayName = g.name + " [from " + i.id + "]";

    function h() {
        o("PolarisUA").isDesktop() && r("polarisLogAction")("focusLanguageSwitcher", {
            source_of_action: location
        })
    }
    l.default = f
}), 226)