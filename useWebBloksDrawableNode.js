__d("useWebBloksDrawableNode", ["WebBloksComponentContext", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = o("WebBloksComponentContext").useWebBloksContext(),
            n = t.objectSet;
        if (e != null) {
            var r = n.getNullableComponentForName(e.styleId);
            return r != null ? s.jsx(r, {
                node: e
            }) : null
        }
        return null
    }
    u.displayName = u.name + " [from " + i.id + "]", l.default = u
}), 98)