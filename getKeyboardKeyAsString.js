__d("getKeyboardKeyAsString", ["fbt", "CometKeys", "UserAgent", "translateKey"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u, c, d, m, p = String.fromCodePoint(8594),
        _ = String.fromCodePoint(8592),
        f = String.fromCodePoint(8593),
        g = String.fromCodePoint(8595),
        h = String.fromCodePoint(8617),
        y = String.fromCodePoint(8629),
        C = String.fromCodePoint(8998),
        b = String.fromCodePoint(8679),
        v = String.fromCodePoint(8984),
        S = String.fromCodePoint(8997),
        R = String.fromCodePoint(8963),
        L = String.fromCodePoint(8677),
        E = babelHelpers.extends((e = {}, e[(d = r("CometKeys")).SPACE] = ["space", s._( /*BTDS*/ "Space")], e[d.QUESTION] = [d.QUESTION, s._( /*BTDS*/ "Question mark")], e[d.SLASH] = [d.SLASH, s._( /*BTDS*/ "Forward slash")], e[d.TAB] = [L, (m = r("translateKey"))("tab")], e.CapsLock = ["caps lock", m("caps_lock")], e.Dead = ["`", null], e.PageDown = ["page down", m("page_down")], e.PageUp = ["page up", m("page_up")], e.arrowdown = [g, m("down")], e.arrowleft = [_, m("left")], e.arrowright = [p, m("right")], e.arrowup = [f, m("up")], e.shift = [b, m("shift")], e), r("UserAgent").isPlatform("Mac OS X") ? (u = {}, u[r("CometKeys").DELETE] = ["delete", r("translateKey")("delete")], u[r("CometKeys").DEL] = [C, r("translateKey")("forward_delete")], u[r("CometKeys").ENTER] = [h, r("translateKey")("enter")], u.Control = [R, r("translateKey")("ctrl")], u.alt = [S, r("translateKey")("opt")], u.command = [v, r("translateKey")("cmd")], u) : (c = {}, c[r("CometKeys").ENTER] = [y, r("translateKey")("enter")], c.Meta = ["windows", null], c.alt = ["alt", r("translateKey")("alt")], c.command = ["ctrl", r("translateKey")("ctrl")], c));

    function k(e) {
        var t;
        return (t = E[e]) != null ? t : [e, null]
    }
    l.default = k
}), 226)