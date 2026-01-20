__d("WebBloksIGSwitch", ["IGDSSwitch.react", "WebBloksBooleanUtils", "WebBloksComponentContext", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useEffect,
        d = u.useState;

    function m(e) {
        var t = e.node,
            n = t.get("state"),
            a = t.get("enabled"),
            i = o("WebBloksComponentContext").useWebBloksContext(),
            l = d(n === "on"),
            u = l[0],
            m = l[1];
        c(function() {
            m(n === "on")
        }, [n]);

        function p() {
            var e = u ? "off" : "on";
            m(e === "on");
            var n = t.getExpression("on_toggle");
            n != null && i.executeCatch(t, n, [i, e])
        }
        var _ = o("WebBloksBooleanUtils").isFalse(a);
        return s.jsx("div", {
            className: "x71s49j",
            "data-bloks-name": t.styleId,
            "data-disabled": _,
            children: s.jsx(r("IGDSSwitch.react"), {
                disabled: _,
                onValueChange: p,
                value: u
            })
        })
    }
    m.displayName = m.name + " [from " + i.id + "]", l.default = m
}), 98)