__d("VideoPlayerFallbackCoverImplWithoutRetry.react", ["FDSText.react", "VideoPlayerFallbackLearnMoreLink.react", "cr:2324", "cr:4149", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = e.background,
            o = e.debugError,
            a = e.message,
            i = e.showDebugWithoutError,
            l = i === void 0 ? !0 : i,
            u = e.showLearnMoreLink,
            c = u === void 0 ? !0 : u;
        return s.jsxs("div", {
            className: "x6s0dn4 xatbrnm x9f619 x78zum5 x5yr21d xl56j7k x6ikm8r x10wlt62 x889kno x2vl965 x1a8lsjc xe2zdcy x1n2onr6 xh8yej3",
            children: [s.jsxs("div", babelHelpers.extends({}, {
                0: {
                    className: "x6s0dn4 x78zum5 xdt5ytf x3es6ox"
                },
                1: {
                    className: "x6s0dn4 x78zum5 xdt5ytf x3es6ox x1vjfegm"
                }
            } [(t != null) << 0], {
                children: [s.jsx("div", {
                    className: "x6s0dn4 x78zum5 xdt5ytf x193iq5w",
                    children: s.jsx(r("FDSText.react"), {
                        align: "center",
                        color: "primaryOnMedia",
                        type: "bodyLink3",
                        children: a
                    })
                }), c && s.jsx("div", {
                    className: "x6s0dn4 x78zum5 xdt5ytf xw7yly9 x193iq5w",
                    children: s.jsx(r("VideoPlayerFallbackLearnMoreLink.react"), {})
                }), (o != null || l) && s.jsxs(s.Fragment, {
                    children: [n("cr:4149") ? s.jsx(n("cr:4149"), {
                        error: o
                    }) : null, n("cr:2324") ? s.jsx(n("cr:2324"), {
                        error: o
                    }) : null]
                })]
            })), t != null && s.jsx("div", {
                className: "x1ey2m1c xtijo5x x1o0tod x10l6tqk x13vifvy",
                children: t
            })]
        })
    }
    u.displayName = u.name + " [from " + i.id + "]", l.default = u
}), 98)