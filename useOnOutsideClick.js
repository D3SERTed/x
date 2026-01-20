__d("useOnOutsideClick", ["HiddenSubtreePassiveContext", "pointerEventDistance", "react", "setTimeout"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useContext,
        c = s.useEffect,
        d = s.useRef;

    function m(e, t) {
        var n = d(null),
            a = u(r("HiddenSubtreePassiveContext")),
            i = d(null);
        return c(function() {
            var l = n.current;
            if (e === null || l == null) return;
            var s = t || {},
                u = s.isTargetEligible,
                c = s.triggerOutsideClickOnDrag,
                d = c === void 0 ? !1 : c;

            function m(e) {
                return e instanceof Node && l instanceof Node && !(l != null && l.contains(e)) && (u == null || u(e))
            }

            function p(e) {
                if (e.isPrimary) {
                    var t = m(e.target);
                    t && (i.current = e)
                }
            }

            function _(t) {
                var n = m(t.target);
                if (i.current != null && n && t.isPrimary) {
                    var r = o("pointerEventDistance").isWithinThreshold(i.current, t);
                    (r || d) && (e == null || e(t))
                }
                i.current = null
            }

            function f(t) {
                m(t.target) && (e == null || e(t))
            }
            var g = "PointerEvent" in window,
                h = !1;

            function y() {
                h || (g ? (document.addEventListener("pointerup", _), document.addEventListener("pointerdown", p)) : document.addEventListener("click", f)), h = !0
            }

            function C() {
                h && (g ? (document.removeEventListener("pointerup", _), document.removeEventListener("pointerdown", p)) : document.removeEventListener("click", f)), h = !1
            }
            var b = a.getCurrentState();
            b.hiddenOrBackgrounded || y();
            var v = a.subscribeToChanges(function(e) {
                e.hiddenOrBackgrounded ? r("setTimeout")(function() {
                    C()
                }, 0) : y()
            });
            return function() {
                v.remove(), C()
            }
        }, [e, a, t]), n
    }
    l.default = m
}), 98)