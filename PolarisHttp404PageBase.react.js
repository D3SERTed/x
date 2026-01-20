__d("PolarisHttp404PageBase.react", ["fbt", "IGDSBox.react", "IGDSText.react", "IGDSTextVariants.react", "InstagramODS", "PolarisFastLink.react", "PolarisPageMetadata.react", "PolarisShell.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = e.useEffect,
        d = {
            linkColor: {
                color: "x173jzuc",
                $$css: !0
            }
        },
        m = s._( /*BTDS*/ "Page not found"),
        p = "httpErrorPage",
        _ = s._( /*BTDS*/ "Sorry, this page isn't available."),
        f = s._( /*BTDS*/ "Go back to Instagram."),
        g = s._( /*BTDS*/ "The link you followed may be broken, or the page may have been removed. {link_back_to_instagram_home_page}", [s._param("link_back_to_instagram_home_page", u.jsx(r("PolarisFastLink.react"), {
            href: "/",
            xstyle: d.linkColor,
            children: f
        }))]);

    function h(e) {
        var t = o("react-compiler-runtime").c(17),
            n = e.error,
            a = e.hideFooter,
            i = a === void 0 ? !1 : a,
            l;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (l = [], t[0] = l) : l = t[0], c(y, l);
        var s = null,
            d, f;
        t[8] === Symbol.for("react.memo_cache_sentinel") ? (d = u.jsx(r("PolarisPageMetadata.react"), {
            id: p,
            title: m
        }), f = {
            maxWidth: "100%"
        }, t[8] = d, t[9] = f) : (d = t[8], f = t[9]);
        var h;
        t[10] === Symbol.for("react.memo_cache_sentinel") ? (h = u.jsx(r("IGDSText.react"), {
            size: "headline2",
            textAlign: "center",
            weight: "semibold",
            children: _
        }), t[10] = h) : h = t[10];
        var C;
        t[11] === Symbol.for("react.memo_cache_sentinel") ? (C = u.jsx(r("IGDSBox.react"), {
            marginBottom: 5,
            marginTop: 10,
            position: "relative",
            children: u.jsx(o("IGDSTextVariants.react").IGDSTextLabel, {
                textAlign: "center",
                children: g
            })
        }), t[11] = C) : C = t[11];
        var b;
        t[12] !== s ? (b = u.jsx("div", {
            style: f,
            children: u.jsxs(r("IGDSBox.react"), {
                justifyContent: "center",
                paddingX: 10,
                paddingY: 10,
                position: "relative",
                children: [h, C, s]
            })
        }), t[12] = s, t[13] = b) : b = t[13];
        var v;
        return t[14] !== i || t[15] !== b ? (v = u.jsxs(r("PolarisShell.react"), {
            hideFooter: i,
            pageIdentifier: p,
            children: [d, b]
        }), t[14] = i, t[15] = b, t[16] = v) : v = t[16], v
    }

    function y() {
        r("InstagramODS").incr("web.error_page.render")
    }
    l.default = h
}), 226)