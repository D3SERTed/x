__d("WebBloksCoreSwitchForIG", ["IGDSSwitch.react", "WebBloksBooleanUtils", "WebBloksComponentContext", "WebBloksStyle", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useState;

    function c(e) {
        var t = e.node,
            n = o("WebBloksComponentContext").useWebBloksContext(),
            a = t.get("enabled"),
            i = o("WebBloksBooleanUtils").isTrue(t.get("checked")),
            l = u(i),
            c = l[0],
            d = l[1],
            m = o("WebBloksBooleanUtils").isTrue(t.get("is_controlled")),
            p = m ? i : c;

        function _() {
            var e = !p;
            m || d(e);
            var r = t.getExpression("on_toggle");
            r != null && n.executeCatch(t, r, [n, Number(e), n.bloksContext])
        }
        return s.jsx("div", babelHelpers.extends({
            "data-bloks-name": t.styleId
        }, o("WebBloksStyle").getStyleProps({
            pointerEvents: "all"
        }), {
            children: s.jsx(r("IGDSSwitch.react"), {
                disabled: o("WebBloksBooleanUtils").isFalse(a),
                onValueChange: _,
                value: p
            })
        }))
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)