__d("PolarisShellFooter.react", ["CometErrorBoundary.react", "CometRelay", "PolarisFooter.react", "PolarisSeoCrawlingPoolRootQuery", "PolarisSizing", "PolarisUA", "emptyFunction", "react", "react-compiler-runtime", "stylex", "usePolarisIsOnAdsActivityPage", "usePolarisIsOnFeedPage"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = {
            dynamicBg: function(t) {
                return [{
                    backgroundColor: t != null ? "xl8spv7" : t,
                    $$css: !0
                }, {
                    "--x-backgroundColor": t != null ? t : void 0
                }]
            },
            footerLight: {
                backgroundColor: "xvbhtw8",
                $$css: !0
            },
            footerRedesign: {
                backgroundColor: "xnz67gz",
                paddingInlineEnd: "xv54qhq",
                paddingInlineStart: "xf7dkkf",
                $$css: !0
            },
            footerRedesignWithPrimaryBackground: {
                backgroundColor: "xvbhtw8",
                paddingInlineEnd: "xv54qhq",
                paddingInlineStart: "xf7dkkf",
                $$css: !0
            },
            root: {
                alignItems: "x1qjc9v5",
                boxSizing: "x9f619",
                display: "x78zum5",
                flexDirection: "xdt5ytf",
                flexShrink: "x2lah0s",
                fontSize: "xk390pu",
                marginTop: "xdj266r",
                marginInlineEnd: "x14z9mp",
                marginBottom: "xat24cr",
                marginInlineStart: "x1lziwak",
                order: "x1h3rv7z",
                paddingTop: "xexx8yu",
                paddingInlineEnd: "x1xnnf8n",
                paddingBottom: "x18d9i69",
                paddingInlineStart: "x106a9eq",
                position: "x1n2onr6",
                verticalAlign: "x11njtxf",
                $$css: !0
            }
        };

    function d(e) {
        var t = o("react-compiler-runtime").c(5),
            n = e.includeLanguageAndCopyright,
            a = e.seoCrawlingPoolQuery,
            i = e.variant,
            l = i === void 0 ? "centered" : i,
            s = o("CometRelay").usePreloadedQuery(r("PolarisSeoCrawlingPoolRootQuery"), a),
            c;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (c = {
            maxWidth: o("PolarisSizing").SITE_WIDTHS.footer
        }, t[0] = c) : c = t[0];
        var d;
        return t[1] !== n || t[2] !== s || t[3] !== l ? (d = u.jsx(r("PolarisFooter.react"), {
            includeLanguageAndCopyright: n,
            seoCrawlingPoolQueryData: s,
            style: c,
            variant: l
        }), t[1] = n, t[2] = s, t[3] = l, t[4] = d) : d = t[4], d
    }

    function m(t) {
        var n = o("react-compiler-runtime").c(14),
            a = t.customBackgroundColor,
            i = t.footerVariant,
            l = t.includeLanguageAndCopyrightInFooter,
            s = t.seoCrawlingPoolQuery,
            m = i === void 0 ? "centered" : i,
            p = r("usePolarisIsOnFeedPage")(),
            _ = r("usePolarisIsOnAdsActivityPage")(),
            f;
        n[0] !== _ || n[1] !== p ? (f = (p || _) && o("PolarisUA").isDesktop(), n[0] = _, n[1] = p, n[2] = f) : f = n[2];
        var g = f,
            h;
        n[3] !== a || n[4] !== m || n[5] !== g ? (h = (e || (e = r("stylex"))).props(c.root, m === "centered" && !g && c.footerRedesign, m === "centered" && g && c.footerRedesignWithPrimaryBackground, c.footerLight, a !== void 0 && c.dynamicBg(a)), n[3] = a, n[4] = m, n[5] = g, n[6] = h) : h = n[6];
        var y;
        n[7] !== m || n[8] !== l || n[9] !== s ? (y = s != null ? u.jsx(r("CometErrorBoundary.react"), {
            fallback: r("emptyFunction").thatReturnsNull,
            type: "warn",
            children: u.jsx(d, {
                includeLanguageAndCopyright: l,
                seoCrawlingPoolQuery: s,
                variant: m
            })
        }) : u.jsx(r("PolarisFooter.react"), {
            includeLanguageAndCopyright: l,
            style: {
                maxWidth: o("PolarisSizing").SITE_WIDTHS.footer
            },
            variant: m
        }), n[7] = m, n[8] = l, n[9] = s, n[10] = y) : y = n[10];
        var C;
        return n[11] !== h || n[12] !== y ? (C = u.jsx("footer", babelHelpers.extends({}, h, {
            role: "contentinfo",
            children: y
        })), n[11] = h, n[12] = y, n[13] = C) : C = n[13], C
    }
    l.default = m
}), 98)