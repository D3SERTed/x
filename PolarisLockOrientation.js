__d("PolarisLockOrientation", ["Promise"], (function(t, n, r, o, a, i) {
    "use strict";
    var e;

    function l(t) {
        var r, o, a, i, l, s, u = (r = window) == null || (r = r.screen) == null || (r = r.orientation) == null ? void 0 : r.lock;
        if (u) return u.call(window.screen.orientation, t);
        var c = (o = (a = (i = window) == null || (i = i.screen) == null ? void 0 : i.lockOrientation) != null ? a : (l = window) == null || (l = l.screen) == null ? void 0 : l.mozLockOrientation) != null ? o : (s = window) == null || (s = s.screen) == null ? void 0 : s.msLockOrientation;
        if (c) {
            var d = t;
            return d === "natural" && (d = "default"), c.call(window.screen, d) ? (e || (e = n("Promise"))).resolve() : (e || (e = n("Promise"))).reject(new Error("lockOrientation failed"))
        }
        return (e || (e = n("Promise"))).reject(new Error("unable to lock orientation"))
    }

    function s() {
        var e, t, n, r, o, a, i = (e = window) == null || (e = e.screen) == null || (e = e.orientation) == null ? void 0 : e.unlock;
        if (i) return i.call(window.screen.orientation);
        var l = (t = (n = (r = window) == null || (r = r.screen) == null ? void 0 : r.unlockOrientation) != null ? n : (o = window) == null || (o = o.screen) == null ? void 0 : o.mozUnlockOrientation) != null ? t : (a = window) == null || (a = a.screen) == null ? void 0 : a.msUnlockOrientation;
        if (l) return l.call(window.screen)
    }
    i.lockOrientation = l, i.unlockOrientation = s
}), 66)