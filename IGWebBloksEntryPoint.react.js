__d("IGWebBloksEntryPoint.react", ["PolarisIGTheme.react", "WebBloksClientPerfLogger", "WebBloksEntryPoint.react", "react", "useWebBloksCometObjectSet"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useEffect,
        d = u.useLayoutEffect,
        m = u.useMemo,
        p = u.useState;
    r("WebBloksClientPerfLogger").log("DISPLAY_JS_DONE");

    function _(e) {
        var t = e.environment,
            n = e.initialFetchParams,
            a = e.payload;
        r("WebBloksClientPerfLogger").log("WBLOKS_INVOKED");
        var i = r("useWebBloksCometObjectSet")(t, n, a),
            l = m(function() {
                return t.enableCometRouter === !0 ? i : void 0
            }, [t.enableCometRouter, i]),
            u = o("PolarisIGTheme.react").useTheme(),
            _ = p(void 0),
            f = _[0],
            g = _[1];
        return c(function() {
            r("WebBloksClientPerfLogger").log("ROOT_MOUNTED"), r("WebBloksClientPerfLogger").destroy()
        }, []), d(function() {
            var e = u.getTheme() === o("PolarisIGTheme.react").IGTheme.Light ? "light" : "dark";
            g(e)
        }, [u]), s.jsx(r("WebBloksEntryPoint.react"), {
            environment: t,
            externalObjectSet: l,
            initialFetchParams: n,
            payload: a,
            theme: f
        })
    }
    _.displayName = _.name + " [from " + i.id + "]", l.default = _
}), 98)