__d("useCometSetDarkModeMetaContent", ["CometStyleXDarkTheme", "CometStyleXDefaultTheme", "DspFDSWebLegacyThemeUsage", "ExecutionEnvironment", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = (s || (s = o("react"))).useLayoutEffect,
        c = "color-scheme",
        d = "theme-color",
        m = "nav-bar-background";

    function p(e) {
        var t = document.querySelector('meta[name="' + c + '"]'),
            n = e ? "dark" : "light";
        if (t == null) {
            var r, o = document.createElement("meta");
            o.setAttribute("name", c), o.setAttribute("content", n), (r = document.querySelector("head")) == null || r.appendChild(o)
        } else t == null || t.setAttribute("content", n)
    }

    function _(e) {
        var t = document.querySelector('meta[name="' + d + '"]');
        if (t == null) {
            var n, r = document.createElement("meta");
            r.setAttribute("name", d), r.setAttribute("content", e), (n = document.querySelector("head")) == null || n.appendChild(r)
        } else t == null || t.setAttribute("content", e)
    }

    function f(t) {
        if (p(t), (e || (e = r("ExecutionEnvironment"))).canUseDOM) {
            var n = getComputedStyle(document.documentElement).getPropertyValue("--" + m);
            if (n !== "") {
                _(n);
                return
            }
        }
        if (t) {
            var o = babelHelpers.extends({}, r("CometStyleXDarkTheme"));
            Object.assign(o, r("DspFDSWebLegacyThemeUsage").dark), _(o[m])
        } else {
            var a = babelHelpers.extends({}, r("CometStyleXDefaultTheme"));
            Object.assign(a, r("DspFDSWebLegacyThemeUsage").light), _(a[m])
        }
    }

    function g(e) {
        u(function() {
            f(e)
        }, [e])
    }
    l.setDarkModeMetaColorScheme = p, l.setMetaThemeColor = _, l.setDarkModeMetaContent = f, l.useCometSetDarkModeMetaContent = g
}), 98)