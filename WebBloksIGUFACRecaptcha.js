__d("WebBloksIGUFACRecaptcha", ["PolarisRecaptcha", "WebBloksComponentContext", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = e.node,
            n = o("WebBloksComponentContext").useWebBloksContext(),
            a = t.getExpression("on_solved");
        return s.jsx("div", {
            "data-bloks-name": t.styleId,
            children: s.jsx(r("PolarisRecaptcha"), {
                onChange: function(r) {
                    a != null && n.executeCatch(t, a, [n, r, n.bloksContext])
                }
            })
        })
    }
    u.displayName = u.name + " [from " + i.id + "]", l.default = u
}), 98)