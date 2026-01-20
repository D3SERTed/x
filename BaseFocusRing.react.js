__d("BaseFocusRing.react", ["FocusWithinHandler.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = {
            focused: {
                boxShadow: "x18bame2",
                outline: "x1a2a7pz xvetz19",
                $$css: !0
            },
            focusedInset: {
                boxShadow: "xpud6h4",
                $$css: !0
            },
            unfocused: {
                outline: "x1a2a7pz",
                $$css: !0
            }
        };

    function c(e) {
        var t = e.children,
            n = e.focusRingPosition,
            o = n === void 0 ? "default" : n,
            a = e.mode,
            i = a === void 0 ? "focus-visible" : a,
            l = e.onFocusVisibleChange,
            c = e.suppressFocusRing,
            d = c === void 0 ? !1 : c,
            m = e.testOnly,
            p = e.xstyle;
        return s.jsx(r("FocusWithinHandler.react"), {
            testOnly: m,
            children: function(n, r) {
                var e = !d && n && (r || i === "focus");
                l == null || l(r);
                var a = [];
                return e ? a.push(o === "inset" ? u.focusedInset : u.focused) : a.push(u.unfocused), t([].concat(a, [p]))
            }
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)