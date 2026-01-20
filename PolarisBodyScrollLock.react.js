__d("PolarisBodyScrollLock.react", ["body-scroll-lock", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useEffect,
        d = u.useRef;

    function m(e, t) {
        var n = o("react-compiler-runtime").c(4),
            r = e === void 0 ? !0 : e,
            a = t === void 0 ? !0 : t,
            i = d(null),
            l, s;
        return n[0] !== a || n[1] !== r ? (l = function() {
            var e = i.current;
            return r === !0 && o("body-scroll-lock").disableBodyScroll(e, {
                allowTouchMove: function(n) {
                    return a && !!e && e.contains(n)
                }
            }), (function() {
                o("body-scroll-lock").enableBodyScroll(e)
            })
        }, s = [a, r], n[0] = a, n[1] = r, n[2] = l, n[3] = s) : (l = n[2], s = n[3]), c(l, s), i
    }

    function p(e) {
        var t = o("react-compiler-runtime").c(3),
            n = e.children,
            r = e.isEnabled,
            a = r === void 0 ? !0 : r,
            i = m(a),
            l;
        return t[0] !== n || t[1] !== i ? (l = n(i), t[0] = n, t[1] = i, t[2] = l) : l = t[2], l
    }
    l.useBodyScrollLock = m, l.BodyScrollLock = p
}), 98)