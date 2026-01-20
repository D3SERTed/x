__d("BaseThemeProvider.react", ["BaseThemeConfigContext", "BaseThemeDisplayModeContext", "react", "useCurrentDisplayMode"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useContext,
        d = u.useMemo;

    function m(e) {
        var t = e.children,
            n = e.config,
            o = e.displayMode,
            a = c(r("BaseThemeConfigContext")),
            i = r("useCurrentDisplayMode")(),
            l = o != null ? o : i,
            u = d(function() {
                var e;
                return n != null && n.type === "CLASSNAMES" ? e = l === "dark" ? n.dark : n.light : e = l === "dark" ? a.darkClassName : a.lightClassName, e != null ? {
                    $$css: !0,
                    theme: e
                } : null
            }, [n, a.darkClassName, a.lightClassName, l]),
            m = u,
            _ = d(function() {
                if (n != null) {
                    if (n.type === "VARIABLES") return babelHelpers.extends({}, a, {
                        darkVariables: babelHelpers.extends({}, a.darkVariables, n.dark),
                        lightVariables: babelHelpers.extends({}, a.lightVariables, n.light)
                    });
                    if (n.type === "CLASSNAMES") return babelHelpers.extends({}, a, {
                        darkClassName: n.dark,
                        lightClassName: n.light
                    })
                }
                return a
            }, [n, a]),
            f = p(l === "dark" ? _.darkVariables : _.lightVariables);
        return s.jsx(r("BaseThemeConfigContext").Provider, {
            value: _,
            children: s.jsx(r("BaseThemeDisplayModeContext").Provider, {
                value: l,
                children: t(m, f)
            })
        })
    }
    m.displayName = m.name + " [from " + i.id + "]";

    function p(e) {
        var t = {};
        return Object.keys(e).forEach(function(n) {
            t["--" + n] = e[n]
        }), t
    }
    l.default = m
}), 98)