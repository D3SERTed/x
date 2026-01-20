__d("WebBloksHoverExtensionHandler", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = {
            getStyles: function(t) {
                return {
                    pointerEvents: "auto"
                }
            },
            onMount: function(t, n, r) {
                var e, o = t.getExpression("on_pointer_enter"),
                    a = t.getExpression("on_pointer_leave"),
                    i = !1,
                    l = !1;

                function s(e) {
                    if (i) {
                        i = !1;
                        return
                    }
                    o != null && (r.executeCatch(n.current, o, [n.current, r.bloksContext]), l = !1)
                }

                function u(e) {
                    if (l) {
                        l = !1;
                        return
                    }
                    a != null && r.executeCatch(n.current, a, [n.current, r.bloksContext])
                }

                function c(e) {
                    i = !0, l = !0
                }
                var d = (e = n.current.uiMutableContainer.domNode) == null ? void 0 : e.current;
                if (d) return d.addEventListener("mouseenter", s), d.addEventListener("mouseleave", u), d.addEventListener("touchstart", c),
                    function() {
                        d.removeEventListener("mouseenter", s), d.removeEventListener("mouseleave", u), d.removeEventListener("touchstart", c)
                    }
            }
        },
        l = e;
    i.default = l
}), 66)