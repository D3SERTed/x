__d("PolarisQPFetaSavePasswordInterstitial.react", ["CAAFetaSavePasswordInterstitial.entrypoint", "PolarisOneTapLogin", "react", "react-compiler-runtime", "useIGDSEntryPointDialog"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = e || (e = r("react")),
        d = u.useEffect,
        m = u.useRef;

    function p(e) {
        var t = o("react-compiler-runtime").c(9),
            n = e.onDismissButtonClick,
            a = e.onPrimaryButtonClick,
            i = e.onSecondaryButtonClick,
            l;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (l = {}, t[0] = l) : l = t[0];
        var s = r("useIGDSEntryPointDialog")(r("CAAFetaSavePasswordInterstitial.entrypoint"), l, void 0, _),
            u = s[0],
            c = m(!1),
            p;
        t[1] === Symbol.for("react.memo_cache_sentinel") ? (p = o("PolarisOneTapLogin").isCAASpiDialogEligible(), t[1] = p) : p = t[1];
        var f = p,
            g;
        t[2] !== n || t[3] !== a || t[4] !== i || t[5] !== u ? (g = function() {
            !c.current && f && (c.current = !0, u({
                next: null,
                onDismissButtonClick: n,
                onPrimaryButtonClick: a,
                onSecondaryButtonClick: i
            }))
        }, t[2] = n, t[3] = a, t[4] = i, t[5] = u, t[6] = g) : g = t[6];
        var h;
        return t[7] !== u ? (h = [u, c, f], t[7] = u, t[8] = h) : h = t[8], d(g, h), null
    }

    function _() {
        return c.jsx("div", {})
    }
    _.displayName = _.name + " [from " + i.id + "]", l.default = p
}), 98)