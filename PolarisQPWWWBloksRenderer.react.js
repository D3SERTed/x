__d("PolarisQPWWWBloksRenderer.react", ["cx", "IGWebBloksApp", "PolarisLogger", "PolarisQPConstants", "PolarisUA", "gkx", "react", "react-compiler-runtime", "useWebBloksIGHandleQPActionClick"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = e,
        d = c.useEffect,
        m = c.useMemo,
        p = c.useState;

    function _(e) {
        var t = o("react-compiler-runtime").c(16),
            n = e.bloks_payload,
            a = e.encrypted_logging_data,
            i = e.logging_data,
            l = e.promotionId,
            s = e.surfaceId,
            c = e.triggers,
            m = p(!0),
            _ = m[0],
            f = m[1],
            g;
        t[0] !== a || t[1] !== i || t[2] !== l || t[3] !== s ? (g = {
            encrypted_instance_log_data: a,
            instance_log_data: i,
            nux_id: s,
            promotion_id: l
        }, t[0] = a, t[1] = i, t[2] = l, t[3] = s, t[4] = g) : g = t[4];
        var h = g,
            y, C;
        t[5] !== h ? (y = function() {
            o("PolarisLogger").logQuickPromotionEvent(o("PolarisQPConstants").LOG_EVENTS.view, h)
        }, C = [h], t[5] = h, t[6] = y, t[7] = C) : (y = t[6], C = t[7]), d(y, C);
        var b = r("useWebBloksIGHandleQPActionClick")(f, h),
            v;
        t[8] !== b ? (v = {
            "ig.action.quickpromotion.HandleQuickPromotionActionClick": b
        }, t[8] = b, t[9] = v) : v = t[9];
        var S = v;
        if (!_) return null;
        var R = c != null && c.includes(o("PolarisQPConstants").TRIGGERS.instagram_feed_header),
            L = "_a9_9" + (o("PolarisUA").isDesktop() && R ? " _aeky" : "") + (r("gkx")("9971") ? " _atdf" : ""),
            E;
        t[10] !== S || t[11] !== n ? (E = u.jsx("div", {
            className: "_a9_b",
            children: u.jsx(r("IGWebBloksApp"), {
                actionOverrides: S,
                payload: n
            })
        }), t[10] = S, t[11] = n, t[12] = E) : E = t[12];
        var k;
        return t[13] !== L || t[14] !== E ? (k = u.jsx("div", {
            className: L,
            children: E
        }), t[13] = L, t[14] = E, t[15] = k) : k = t[15], k
    }
    var f = u.memo(_);
    l.default = f
}), 98)