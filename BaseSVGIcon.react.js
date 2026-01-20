__d("BaseSVGIcon.react", ["BaseIsDecorativeContext", "react", "stylex"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = s.useContext,
        d = {
            color: function(t) {
                return [{
                    color: t != null ? "x14rh7hd" : t,
                    $$css: !0
                }, {
                    "--x-color": t != null ? t : void 0
                }]
            }
        };

    function m(t) {
        var n = t.alt,
            o = t.color,
            a = t.icon,
            i = t.id,
            l = t.size,
            s = l === void 0 ? 8 : l,
            m = t.testid,
            p = t.xstyle,
            _ = c(r("BaseIsDecorativeContext")),
            f = n == null || n === "",
            g = f && _ === !0 ? !0 : void 0;
        return u.jsx(a, babelHelpers.extends({
            "aria-hidden": g,
            "data-testid": void 0,
            height: s,
            id: i,
            title: f ? void 0 : n,
            width: s
        }, (e || (e = r("stylex"))).props([o != null && d.color(o), p])))
    }
    m.displayName = m.name + " [from " + i.id + "]", l.default = m
}), 98)