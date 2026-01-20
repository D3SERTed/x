__d("createKeyCommandWidget", ["FBLogger", "createKeyCommandWrapper", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useContext,
        d = u.useEffect;

    function m(e) {
        e === void 0 && (e = !0);
        var t = s.createContext(),
            n = r("createKeyCommandWrapper")(e, t);

        function o(e, n, o) {
            n === void 0 && (n = !1);
            var a = c(t);
            d(function() {
                if (!a) {
                    n || r("FBLogger")("comet_ax").mustfix("Attempting to register a key command outside of its widget scope. Calls to useKeyCommand must be within its widget's wrapper.");
                    return
                }
                if (e) return a.addCommands(e, o)
            }, [a, e, n, o])
        }
        return {
            Context: t,
            Wrapper: n,
            useKeyCommands: o
        }
    }
    l.default = m
}), 98)