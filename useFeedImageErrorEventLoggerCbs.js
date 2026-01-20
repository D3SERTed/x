__d("useFeedImageErrorEventLoggerCbs", ["Banzai", "CometInteractionSourceContext", "Random", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useCallback,
        c = s.useContext,
        d = s.useRef,
        m = 1e3,
        p = function(t) {
            var e = t.result,
                n = t.src,
                a = t.surface;
            o("Random").coinflip(m) && r("Banzai").post("logger:WWWImageLoadSrcEventLoggerConfig", {
                result: e,
                src: n,
                surface: a
            })
        };

    function _(e) {
        var t = e.onError,
            n = e.onLoad,
            o = e.src,
            a = d(null),
            i = c(r("CometInteractionSourceContext")),
            l = i === 3 ? "profile" : i === 0 ? "feed" : null,
            s = u(function(e) {
                n != null && n(e), a.current !== o && typeof o == "string" && (p({
                    result: "success",
                    src: o,
                    surface: l
                }), a.current = o)
            }, [n, o, l]),
            m = u(function(e) {
                t != null && t(e), a.current !== o && typeof o == "string" && (p({
                    result: "error",
                    src: o,
                    surface: l
                }), a.current = o)
            }, [t, o, l]);
        return l == null || typeof o != "string" ? {
            _onError: t,
            _onLoad: n
        } : {
            _onError: m,
            _onLoad: s
        }
    }
    l.default = _
}), 98)