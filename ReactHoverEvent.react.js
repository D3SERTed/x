__d("ReactHoverEvent.react", ["ReactEventHelpers", "ReactEventHookPropagation", "ReactUseEvent.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useEffect,
        c = s.useRef;

    function d(e, t, n) {
        return {
            clientX: t.clientX,
            clientY: t.clientY,
            pageX: t.pageX,
            pageY: t.pageY,
            screenX: t.screenX,
            screenY: t.screenY,
            target: n,
            timeStamp: t.timeStamp,
            type: e,
            x: t.clientX,
            y: t.clientY
        }
    }
    var m = {
        passive: !0
    };

    function p(e, t) {
        for (var n = t; n != null;) {
            if (n === e) return !0;
            if (n._hoverEventTarget) return !1;
            n = n.parentNode
        }
        return !1
    }

    function _(e, t) {
        var n, a = t.disabled,
            i = t.onHoverStart,
            l = t.onHoverMove,
            s = t.onHoverEnd,
            _ = t.onHoverChange,
            f = (n = r("ReactUseEvent.react"))("touchstart", m),
            g = n("mouseover", m),
            h = n("mouseout", m),
            y = n("mousemove", m),
            C = n("pointerover", m),
            b = n("pointerout", m),
            v = n("pointermove", m),
            S = n("pointercancel", m),
            R = c({
                isHovered: !1,
                isTouched: !1
            });
        u(function() {
            var t = e.current,
                n = R.current;
            if (t !== null && n !== null) {
                t._hoverEventTarget = !0;
                var r = document,
                    u = function(l) {
                        if (a === !0) {
                            L(l);
                            return
                        }
                        o("ReactEventHookPropagation").hasEventHookPropagationStopped(l, "useHover") || (o("ReactEventHookPropagation").stopEventHookPropagation(l, "useHover"), !n.isHovered && !p(t, l.relatedTarget) && (n.isHovered = !0, i && i(d("hoverstart", l, t)), _ && _(!0), o("ReactEventHelpers").hasPointerEvents ? (v.setListener(r, m), S.setListener(r, L), b.setListener(r, c)) : h.setListener(r, c)))
                    },
                    c = function(r) {
                        n.isHovered && !p(t, r.relatedTarget) && (n.isHovered = !1, s && s(d("hoverend", r, t)), _ && _(!1), L(r))
                    },
                    m = function(r) {
                        if (n.isTouched = !1, a === !0) {
                            L(r);
                            return
                        }
                        n.isHovered && l && l(d("hovermove", r, t))
                    },
                    L = function(t) {
                        n.isTouched = !1, o("ReactEventHelpers").hasPointerEvents ? (v.setListener(r, null), S.setListener(r, null), b.setListener(r, null)) : h.setListener(r, null), c(t)
                    };
                o("ReactEventHelpers").hasPointerEvents ? C.setListener(t, function(e) {
                    e.pointerType !== "touch" && u(e)
                }) : (g.setListener(t, function(e) {
                    n.isTouched || u(e)
                }), f.setListener(t, function() {
                    n.isTouched = !0
                }), y.setListener(r, m)), n.isHovered && (o("ReactEventHelpers").hasPointerEvents ? (v.setListener(r, m), S.setListener(r, L), b.setListener(r, c)) : h.setListener(r, c))
            }
        }, [a, _, s, l, i, S, v, b, C, y, h, g, e, f])
    }
    l.useHover = _
}), 98)