__d("IGDSMessagesOutlineIcon.react", ["IGDSDirectPanoOutlineIcon.react", "IGDSDirectPrismOutline24Icon.react", "IGDSLoggedOutDirectRebrandPrismNavUtils", "PolarisIsLoggedIn", "qex", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = r("react"));

    function u(e) {
        var t = o("react-compiler-runtime").c(8),
            n = e.altDeprecated,
            a = e.alt,
            i = e["aria-labelledby"],
            l = e.color,
            u = e["data-testid"],
            c = e.shadow,
            d = e.size,
            m = l === void 0 ? "ig-primary-text" : l,
            p = c === void 0 ? !1 : c,
            _ = d === void 0 ? 24 : d,
            f;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (f = o("PolarisIsLoggedIn").isLoggedIn() ? r("qex")._("3938") : o("IGDSLoggedOutDirectRebrandPrismNavUtils").enableLoggedOutPrismDirectIcon(), t[0] = f) : f = t[0];
        var g = f,
            h = g === !0 || n == null ? a : n,
            y;
        if (t[1] !== i || t[2] !== m || t[3] !== u || t[4] !== p || t[5] !== _ || t[6] !== h) {
            var C = {
                alt: h,
                "aria-labelledby": i,
                color: m,
                "data-testid": u,
                shadow: p,
                size: _
            };
            y = g === !0 ? s.jsx(r("IGDSDirectPrismOutline24Icon.react"), babelHelpers.extends({}, C)) : s.jsx(r("IGDSDirectPanoOutlineIcon.react"), babelHelpers.extends({}, C)), t[1] = i, t[2] = m, t[3] = u, t[4] = p, t[5] = _, t[6] = h, t[7] = y
        } else y = t[7];
        return y
    }
    l.default = u
}), 98)