__d("usePolarisAutoplayDispatch", ["nullthrows", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useContext,
        c = s.createContext(null);

    function d() {
        var e = o("react-compiler-runtime").c(2),
            t = u(c),
            n;
        return e[0] !== t ? (n = r("nullthrows")(t), e[0] = t, e[1] = n) : n = e[1], n
    }
    l.AutoplayDispatchContext = c, l.useAutoplayDispatch = d
}), 98)