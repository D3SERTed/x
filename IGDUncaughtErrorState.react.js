__d("IGDUncaughtErrorState.react", ["FBLogger", "PolarisHttp500UnexpectedErrorPage.react", "cr:8915", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useEffect;

    function c(e) {
        if (n("cr:8915") != null && e != null && e instanceof n("cr:8915").ReStoreDbVersionChange) {
            r("FBLogger")("igd_web").info(e);
            return
        }
        r("FBLogger")("igd_web").catching(e).mustfix("Uncaught Error while loading chat: %s", e.toString())
    }

    function d(e) {
        var t = o("react-compiler-runtime").c(7),
            n = e.description,
            a = e.error,
            i = e.header,
            l = e.onPress,
            d, m;
        t[0] !== a ? (d = function() {
            c(a)
        }, m = [a], t[0] = a, t[1] = d, t[2] = m) : (d = t[1], m = t[2]), u(d, m);
        var p = n != null ? n : void 0,
            _ = i != null ? i : void 0,
            f;
        return t[3] !== l || t[4] !== p || t[5] !== _ ? (f = s.jsx(r("PolarisHttp500UnexpectedErrorPage.react"), {
            description: p,
            header: _,
            onClick: l
        }), t[3] = l, t[4] = p, t[5] = _, t[6] = f) : f = t[6], f
    }
    l.default = d
}), 98)