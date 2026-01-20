__d("PolarisMobileHeaderWrapper.react", ["PolarisAutoplayViewpointManager.react", "PolarisViewpointReact.react", "react", "react-compiler-runtime", "usePolarisIsSmallScreen"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = o("react-compiler-runtime").c(8),
            n = e.children,
            a = e.hasExpandedHeight,
            i = a === void 0 ? !1 : a,
            l = r("usePolarisIsSmallScreen")();
        if (!l) return null;
        var u;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (u = {
            className: "x1qjc9v5 x9f619 x78zum5 xdt5ytf x1n2onr6 x11njtxf"
        }, t[0] = u) : u = t[0];
        var c;
        t[1] !== i ? (c = {
            0: {
                className: "x1qjc9v5 x9f619 x78zum5 xdt5ytf x2lah0s xln7xf2 xk390pu xstkc06 xdj266r x14z9mp xat24cr x1lziwak xexx8yu xyri2b x18d9i69 x1c1uobl x1n2onr6 x11njtxf x1of6sz5"
            },
            1: {
                className: "x1qjc9v5 x9f619 x78zum5 xdt5ytf x2lah0s xln7xf2 xk390pu xdj266r x14z9mp xat24cr x1lziwak xexx8yu xyri2b x18d9i69 x1c1uobl x1n2onr6 x11njtxf x1of6sz5 xsj8m2x"
            }
        } [!!i << 0], t[1] = i, t[2] = c) : c = t[2];
        var d, m;
        t[3] === Symbol.for("react.memo_cache_sentinel") ? (d = s.jsx(o("PolarisViewpointReact.react").ViewpointClipRegion, {
            height: 60,
            id: "topNav",
            top: 0
        }), m = s.jsx(o("PolarisAutoplayViewpointManager.react").AutoplayViewpointClipRegion, {
            height: 60,
            id: "topNav",
            top: 0
        }), t[3] = d, t[4] = m) : (d = t[3], m = t[4]);
        var p;
        return t[5] !== n || t[6] !== c ? (p = s.jsx("nav", babelHelpers.extends({}, u, {
            children: s.jsxs("div", babelHelpers.extends({}, c, {
                children: [d, m, n]
            }))
        })), t[5] = n, t[6] = c, t[7] = p) : p = t[7], p
    }
    l.default = u
}), 98)