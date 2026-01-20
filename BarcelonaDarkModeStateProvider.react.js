__d("BarcelonaDarkModeStateProvider.react", ["BarcelonaWebStorage", "BarcelonaWebStorageKey", "BaseThemeConfigContext", "BaseThemeDisplayModeContext", "CometDarkModeContext", "CometDarkModeRootClass", "gkx", "react", "refine", "useCometSetDarkModeMetaContent", "useSystemPrefersDarkMode"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.unstable_ViewTransition,
        d = u.useCallback,
        m = u.useLayoutEffect,
        p = u.useMemo,
        _ = u.useState,
        f = r("gkx")("4174"),
        g = "__fb-light-mode",
        h = "__fb-dark-mode",
        y = {
            darkClassName: h,
            darkVariables: {},
            lightClassName: g,
            lightVariables: {}
        };

    function C(e) {
        var t = o("refine").coercion(o("refine").stringLiterals({
            DISABLED: "DISABLED",
            ENABLED: "ENABLED",
            USE_SYSTEM: "USE_SYSTEM"
        }));
        return t(e)
    }
    var b = {
        get: function() {
            var e = o("BarcelonaWebStorage").getLocalStorage().getItem(r("BarcelonaWebStorageKey").DARK_MODE);
            return C(e)
        },
        set: function(t) {
            o("BarcelonaWebStorage").getLocalStorage().setItemGuarded(r("BarcelonaWebStorageKey").DARK_MODE, t)
        }
    };

    function v() {
        var e = b.get();
        return e != null ? e : "USE_SYSTEM"
    }

    function S(e, t) {
        return e === "USE_SYSTEM" ? t : e === "ENABLED"
    }

    function R() {
        var e = v(),
            t = o("useSystemPrefersDarkMode").getSystemPrefersDarkMode(v),
            n = S(e, t);
        o("CometDarkModeRootClass").updateDarkModeRootClass(n ? "ENABLED" : "DISABLED"), o("useCometSetDarkModeMetaContent").setDarkModeMetaContent(n)
    }

    function L(e) {
        var t = e.children,
            n = o("useSystemPrefersDarkMode").useSystemPrefersDarkMode(v),
            a = _(v),
            i = a[0],
            l = a[1],
            u = S(i, n);
        o("useCometSetDarkModeMetaContent").useCometSetDarkModeMetaContent(u), m(function() {
            o("CometDarkModeRootClass").updateDarkModeRootClass(u ? "ENABLED" : "DISABLED")
        }, [i, u, n]);
        var g = u ? "dark" : "light",
            h = d(function() {
                g === "dark" ? (l("DISABLED"), b.set("DISABLED")) : (l("ENABLED"), b.set("ENABLED"))
            }, [g]),
            C = d(function(e) {
                l(e), b.set(e)
            }, []),
            R = p(function() {
                return {
                    currentSetting: i,
                    onDarkModeToggle: h,
                    setDarkModeSetting: C
                }
            }, [i, h, C]);
        return s.jsx(r("BaseThemeConfigContext").Provider, {
            value: y,
            children: s.jsx(r("BaseThemeDisplayModeContext").Provider, {
                value: g,
                children: s.jsx(r("CometDarkModeContext").Provider, {
                    value: R,
                    children: f ? s.jsx(c, {
                        update: {
                            default: "none",
                            "update-theme": "root"
                        },
                        children: t
                    }) : t
                })
            })
        })
    }
    L.displayName = L.name + " [from " + i.id + "]", l.initDarkMode = R, l.BarcelonaDarkModeStateProvider = L
}), 98)