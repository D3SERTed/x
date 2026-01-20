__d("ComponentWithDataAttributes.react", ["react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = e.children,
            n = e.dataAttributes,
            r = n != null ? Object.keys(n).reduce(function(e, t) {
                return e != null && t != null && (e["data-" + t] = n[t]), e
            }, {}) : null;
        return r != null ? s.jsx("div", babelHelpers.extends({}, r, {
            children: t
        })) : t
    }
    u.displayName = u.name + " [from " + i.id + "]", l.default = u
}), 98)