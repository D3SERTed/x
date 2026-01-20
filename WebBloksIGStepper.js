__d("WebBloksIGStepper", ["IGDSStepper.react", "WebBloksStyle", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = o("WebBloksStyle").createStyles({
            root: {
                display: "block",
                width: "100%"
            }
        });

    function c(e) {
        var t = e.externalStyle,
            n = e.node,
            a = n.get("current_step"),
            i = n.get("step_count"),
            l = o("WebBloksStyle").useStyle(n, t),
            c = l.style,
            d = l.wrapperProps;
        return c.width = "100%", c.display = "block", s.jsx("div", babelHelpers.extends({}, d, {
            className: o("WebBloksStyle").classNames(o("WebBloksStyle").WebBloksStyles.container, u.root),
            style: c,
            children: s.jsx(r("IGDSStepper.react"), {
                step: a + 1,
                totalSteps: i
            })
        }))
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)