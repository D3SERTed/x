__d("CometVirtualCursorStatus", ["UserAgent", "cr:1345969", "setTimeout"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = null,
        s = null;

    function u() {
        s || (s = window.addEventListener("blur", function() {
            e = null, c()
        }))
    }

    function c() {
        s && (s.remove(), s = null)
    }

    function d(t) {
        e = t.keyCode, u()
    }

    function m(t) {
        e = null, c()
    }
    if (typeof window != "undefined" && window.document && window.document.createElement) {
        var p = document.documentElement;
        if (p) {
            if (p.addEventListener) p.addEventListener("keydown", d, !0), p.addEventListener("keyup", m, !0);
            else if (p.attachEvent) {
                var _ = p.attachEvent;
                _("onkeydown", d), _("onkeyup", m)
            }
        }
    }
    var f = {
            getKeyDownCode: function() {
                return e
            },
            isKeyDown: function() {
                return !!e
            }
        },
        g = !1,
        h = !1,
        y = null,
        C = !1;

    function b(e) {
        var t = new Set,
            n = f.isKeyDown(),
            o = e.WEBKIT_FORCE_AT_MOUSE_DOWN,
            a = e.clientX,
            i = e.clientY,
            l = e.isTrusted,
            s = e.mozInputSource,
            u = e.offsetX,
            c = e.offsetY,
            d = e.webkitForce;
        if (a === 0 && i === 0 && u >= 0 && c >= 0 && h && l && s == null && t.add("Chrome"), g && h && !n && d != null && d < o && u === 0 && c === 0 && s == null && t.add("Safari-edge"), a === 0 && i === 0 && u < 0 && c < 0 && h && s == null && t.add("Safari-old"), !g && !h && !n && l && r("UserAgent").isBrowser("IE >= 10") && s == null) {
            var m = e.target,
                p = m.clientHeight,
                _ = m.clientWidth;
            a < 0 && i < 0 ? t.add("IE") : (u < 0 || u > _) && (c < 0 || c > p) && t.add("MSIE")
        }
        return s === 0 && l && t.add("Firefox"), t
    }

    function v() {
        g = !0, r("setTimeout")(function() {
            g = !1
        }, 0)
    }

    function S() {
        h = !0, r("setTimeout")(function() {
            h = !1
        }, 0)
    }

    function R(e) {
        C && n("cr:1345969").log({
            extra_data: {
                source_app: "comet"
            },
            indicated_browsers: y,
            is_virtual_cursor_action: e
        })
    }

    function L(e) {
        y === null && (y = Array.from(b(e))), C = y != null && y.length > 0;
        var t = e.target != null && e.target.getAttribute != null && e.target.getAttribute("data-accessibilityid") === "virtual_cursor_trigger";
        R(t), r("setTimeout")(function() {
            C = !1, y = null
        }, 0)
    }

    function E() {
        document.addEventListener("click", L, !0), document.addEventListener("mousedown", v, !0), document.addEventListener("mouseup", S, !0)
    }
    l.initLogging = E
}), 98)