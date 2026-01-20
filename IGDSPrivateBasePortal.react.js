__d("IGDSPrivateBasePortal.react", ["ExecutionEnvironment", "IGDSPrivateBaseDOMContainer.react", "IGDSPrivateBasePortalTargetContext", "Promise", "ReactDOM", "react", "react-compiler-runtime", "useStable"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c = u || (u = o("react")),
        d = u.useContext;

    function m(t) {
        var a = o("react-compiler-runtime").c(4),
            i = t.children,
            l = t.target,
            u = d(r("IGDSPrivateBasePortalTargetContext")),
            m = l || u,
            _ = r("useStable")(p);
        if (!(s || (s = r("ExecutionEnvironment"))).canUseDOM) throw (e || (e = n("Promise"))).reject();
        var f;
        return a[0] !== i || a[1] !== _ || a[2] !== m ? (f = m != null ? o("ReactDOM").createPortal(c.jsxs("div", {
            children: [c.jsx(r("IGDSPrivateBasePortalTargetContext").Provider, {
                value: _,
                children: i
            }), c.jsx(r("IGDSPrivateBaseDOMContainer.react"), {
                node: _
            })]
        }), m) : null, a[0] = i, a[1] = _, a[2] = m, a[3] = f) : f = a[3], f
    }

    function p() {
        return (s || (s = r("ExecutionEnvironment"))).canUseDOM ? document.createElement("div") : null
    }
    l.default = m
}), 98)