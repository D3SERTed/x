__d("PolarisPostGlimmer.react", ["IGDSGlimmer.react", "PolarisPostHeaderGlimmer.react", "react", "react-compiler-runtime", "stylex", "usePolarisIsFeedMobileLayout", "usePolarisIsOnFeedPage"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = {
            feedPageDesktopHeader: {
                paddingBottom: "xsag5q8",
                paddingInlineEnd: "xyri2b",
                paddingInlineStart: "x135b78x",
                $$css: !0
            },
            feedPageMobileHeader: {
                paddingBottom: "xsag5q8",
                paddingInlineStart: "x1g0dm76",
                paddingTop: "xyinxu5",
                $$css: !0
            },
            header: {
                display: "x78zum5",
                $$css: !0
            },
            media: {
                height: "x16nrsnc",
                width: "xh8yej3",
                $$css: !0
            },
            postPageHeader: {
                height: "xng8ra",
                paddingInlineEnd: "xv54qhq",
                paddingInlineStart: "xf7dkkf",
                $$css: !0
            }
        };

    function d(t) {
        var n = o("react-compiler-runtime").c(14),
            a = t.index,
            i = a === void 0 ? 0 : a,
            l = r("usePolarisIsOnFeedPage")(),
            s = o("usePolarisIsFeedMobileLayout").usePolarisIsFeedMobileLayout(),
            d = s ? c.feedPageMobileHeader : c.feedPageDesktopHeader,
            m;
        n[0] === Symbol.for("react.memo_cache_sentinel") ? (m = {
            className: "x78zum5 xdt5ytf xh8yej3"
        }, n[0] = m) : m = n[0];
        var p;
        n[1] !== d || n[2] !== l ? (p = (e || (e = r("stylex"))).props(c.header, l ? d : c.postPageHeader), n[1] = d, n[2] = l, n[3] = p) : p = n[3];
        var _;
        n[4] !== i ? (_ = u.jsx(r("PolarisPostHeaderGlimmer.react"), {
            index: i
        }), n[4] = i, n[5] = _) : _ = n[5];
        var f;
        n[6] !== p || n[7] !== _ ? (f = u.jsx("div", babelHelpers.extends({}, p, {
            children: _
        })), n[6] = p, n[7] = _, n[8] = f) : f = n[8];
        var g = i + 2,
            h;
        n[9] !== g ? (h = u.jsx(r("IGDSGlimmer.react"), {
            index: g,
            xstyle: c.media
        }), n[9] = g, n[10] = h) : h = n[10];
        var y;
        return n[11] !== f || n[12] !== h ? (y = u.jsxs("div", babelHelpers.extends({}, m, {
            children: [f, h]
        })), n[11] = f, n[12] = h, n[13] = y) : y = n[13], y
    }
    l.default = d
}), 98)