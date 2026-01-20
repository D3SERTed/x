__d("usePolarisFocusTrap", ["err", "react", "react-compiler-runtime", "tabbable"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useEffect,
        c = s.useRef,
        d = 9,
        m = [];

    function p() {
        var e = o("react-compiler-runtime").c(2),
            t = c(null),
            n, a;
        return e[0] === Symbol.for("react.memo_cache_sentinel") ? (n = function() {
            var e = function(a) {
                var n = t.current;
                if (!n) throw r("err")("[useFocusTrap] There is no element to maintain focus inside of. Focus trapped elements must be mounted unconditionally.");
                if (m[m.length - 1] === e && a.keyCode === d) {
                    var i = o("tabbable").tabbable(n);
                    if (i.length === 0) {
                        a.preventDefault();
                        return
                    }
                    var l = i[0],
                        s = i[i.length - 1],
                        u = n.contains(document.activeElement);
                    a.shiftKey === !0 && (document.activeElement === l || !u) ? (s.focus(), a.preventDefault()) : a.shiftKey === !1 && (document.activeElement === s || !u) && (l.focus(), a.preventDefault())
                }
            };
            return m.push(e), window.addEventListener("keydown", e), (function() {
                m.splice(m.indexOf(e), 1), window.removeEventListener("keydown", e)
            })
        }, a = [], e[0] = n, e[1] = a) : (n = e[0], a = e[1]), u(n, a), t
    }
    l.default = p
}), 98)