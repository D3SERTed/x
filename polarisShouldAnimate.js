__d("polarisShouldAnimate", ["ExecutionEnvironment", "UserAgent", "once"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = r("once")(function() {
            var t, n, o;
            if (!(e || (e = r("ExecutionEnvironment"))).canUseDOM) return !1;
            var a = (t = window) == null || (t = t.navigator) == null ? void 0 : t.deviceMemory,
                i = (n = window) == null || (n = n.navigator) == null ? void 0 : n.hardwareConcurrency,
                l = ((o = window) == null || (o = o.matchMedia("(prefers-reduced-motion: reduce)")) == null ? void 0 : o.matches) === !0,
                s = a != null && a >= 2,
                u = i != null && i >= 2;
            return !l && (s || u || r("UserAgent").isBrowser("Safari >= 13"))
        }),
        u = s;
    l.default = u
}), 98)