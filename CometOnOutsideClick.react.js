__d("CometOnOutsideClick.react", ["react", "useOnOutsideClick"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = e.children,
            n = e.onOutsideClick,
            o = r("useOnOutsideClick")(n);
        return t(o)
    }
    u.displayName = u.name + " [from " + i.id + "]", l.default = u
}), 98)