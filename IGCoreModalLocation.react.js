__d("IGCoreModalLocation.react", ["ConstUriUtils", "IGNavChain", "QueryParamHelpers", "react", "react-compiler-runtime", "usePrevious"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useEffect,
        c = s.useImperativeHandle,
        d = "modalLink";

    function m(e) {
        var t = o("react-compiler-runtime").c(9),
            n = e.ref,
            a = e.entryPath,
            i = e.onUpdateHistory,
            l = e.pageID,
            s = e.parentModule,
            m = e.path,
            p = r("usePrevious")(m),
            _, f;
        t[0] !== i || t[1] !== l || t[2] !== s || t[3] !== m || t[4] !== p ? (_ = function() {
            if (p == null || p !== m) {
                var e, t = o("QueryParamHelpers").addInPersistentQueryParams(o("ConstUriUtils").getUri(m)),
                    n = (e = t == null ? void 0 : t.toString()) != null ? e : m;
                if (p == null) {
                    var a;
                    window.history.pushState(babelHelpers.extends({}, history.state), "", n), (a = r("IGNavChain").getInstance()) == null || a.pushNav({
                        className: s,
                        pageID: l,
                        tapPoint: d,
                        ts: Date.now()
                    })
                } else {
                    var u;
                    window.history.replaceState(babelHelpers.extends({}, history.state), "", n), (u = r("IGNavChain").getInstance()) == null || u.replaceNav({
                        className: s,
                        pageID: l,
                        tapPoint: d,
                        ts: Date.now()
                    })
                }
                i == null || i()
            }
        }, f = [p, l, s, m, i], t[0] = i, t[1] = l, t[2] = s, t[3] = m, t[4] = p, t[5] = _, t[6] = f) : (_ = t[5], f = t[6]), u(_, f);
        var g;
        return t[7] !== a ? (g = function() {
            return {
                returnToEntry: function() {
                    if (a !== window.location.pathname) {
                        var e;
                        window.history.back(), (e = r("IGNavChain").getInstance()) == null || e.popNav()
                    }
                }
            }
        }, t[7] = a, t[8] = g) : g = t[8], c(n, g), null
    }
    l.default = m
}), 98)