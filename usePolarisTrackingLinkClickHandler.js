__d("usePolarisTrackingLinkClickHandler", ["ExecutionEnvironment", "PolarisTrackingConstants", "URI", "emptyFunction", "getPolarisALGestureType", "isPolarisAdLink", "react-compiler-runtime", "trimPolarisLinkTrackingData", "usePolarisClickEventAuditLogger", "usePolarisClickEventLogger", "usePolarisProfileClickEventLogger", "usePolarisShouldLogLinkClick", "usePolarisShouldLogProfileClick", "uuidv4"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s;

    function u(e, t) {
        return !t || r("isPolarisAdLink")(e)
    }

    function c(t) {
        var n = o("react-compiler-runtime").c(4),
            a = t.href,
            i = t.offsite,
            l = t.onClick,
            s = r("usePolarisShouldLogLinkClick")(),
            c = r("usePolarisShouldLogProfileClick")(),
            d = r("trimPolarisLinkTrackingData")(a),
            m = r("usePolarisClickEventLogger")(),
            p = r("usePolarisProfileClickEventLogger")(),
            _ = r("usePolarisClickEventAuditLogger")(),
            f = function(n, l) {
                var t, f = (t = new(e || (e = r("URI")))(a).getQueryData().e) != null ? t : r("uuidv4")(),
                    g = r("getPolarisALGestureType")(n);
                _(d, f, g), s && m(d, f, g), c && p();
                var h = a;
                if (u(h, i)) {
                    h = new(e || (e = r("URI")))(h).addQueryData(o("PolarisTrackingConstants").EVENT_TRACE_ID, f).addQueryData(o("PolarisTrackingConstants").GESTURE_TYPE, g).toString();
                    var y = n.currentTarget;
                    (n.type === "contextmenu" || n.type === "auxclick") && y instanceof HTMLAnchorElement && (y.href = h)
                }
                l(n, h)
            },
            g = function(t) {
                return (function(e) {
                    if (!s && !c || e.type === "auxclick" && e.button !== 1) {
                        t(e, a);
                        return
                    }
                    f(e, t)
                })
            },
            h = g(l),
            y = g(r("emptyFunction")),
            C = g(r("emptyFunction")),
            b;
        return n[0] !== C || n[1] !== h || n[2] !== y ? (b = {
            trackedOnAuxiliaryClick: C,
            trackedOnClick: h,
            trackedOnContextMenu: y
        }, n[0] = C, n[1] = h, n[2] = y, n[3] = b) : b = n[3], b
    }

    function d(e) {
        var t = o("react-compiler-runtime").c(1),
            n;
        return t[0] === Symbol.for("react.memo_cache_sentinel") ? (n = {
            trackedOnAuxiliaryClick: r("emptyFunction"),
            trackedOnClick: r("emptyFunction"),
            trackedOnContextMenu: r("emptyFunction")
        }, t[0] = n) : n = t[0], n
    }
    var m = (s || (s = r("ExecutionEnvironment"))).canUseDOM ? c : d,
        p = m;
    l.default = p
}), 98)