__d("PolarisIGTheme.react", ["cx", "$InternalEnum", "CometDarkModeRootClass", "DSPDisplayModeContext", "FBLogger", "InstagramQueryParamsHelper", "PolarisWebStorage", "err", "getErrorSafe", "getRGBString_NOT_SSR_SAFE_DO_NOT_USE", "once", "react", "useCometSetDarkModeMetaContent"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = e,
        d = c.useContext,
        m = c.useEffect,
        p = c.useLayoutEffect,
        _ = c.useMemo,
        f = c.useState,
        g = "igt",
        h = n("$InternalEnum")({
            Light: "light",
            Dark: "dark"
        });

    function y(e) {
        if (e == null) return null;
        switch (e) {
            case "dark":
                return h.Dark;
            default:
                return h.Light
        }
    }
    var C = {
            get: function() {
                var e, t = (e = o("PolarisWebStorage").getLocalStorage()) == null ? void 0 : e.getItem(g);
                return y(t)
            },
            set: function(t) {
                var e = o("PolarisWebStorage").getLocalStorage();
                e != null && e.setItem(g, t)
            }
        },
        b = (function() {
            var e = typeof window.matchMedia == "function" && window.matchMedia("(prefers-color-scheme: dark)").matches === !0;
            return v(e)
        })();

    function v(e) {
        var t = C.get();
        return t != null ? t : e ? h.Dark : h.Light
    }

    function S() {
        return b
    }

    function R(e) {
        b = e
    }

    function L() {
        return S() === h.Dark
    }

    function E(e) {
        if (e.__initialTheme != null) return e.__initialTheme;
        var t = o("InstagramQueryParamsHelper").getQueryParams(window.location.search),
            n = t.theme,
            r = y(n);
        return r != null ? r : S()
    }

    function k(e, t) {
        return r("getRGBString_NOT_SSR_SAFE_DO_NOT_USE")(e, t === h.Dark ? "dark" : "light")
    }

    function I(e) {
        var t = document.documentElement;
        if (t != null) {
            var n = "_aa4c",
                r = "_aa4d";
            switch (t.classList.remove(n, r), e) {
                case h.Dark:
                    t.classList.add(r);
                    break;
                case h.Light:
                    t.classList.add(n);
                    break
            }
        }
    }
    var T = r("once")(function(e) {
            I(e);
            var t = document.body;
            t != null && t.style.removeProperty("background")
        }),
        D = {
            getColor: function(t) {
                return k(t, h.Light)
            },
            getTheme: function() {
                return h.Light
            },
            hasTemporaryForcedTheme: !1,
            removeTemporaryForcedTheme: function() {
                throw r("err")("Unable to set theme without IGThemeProvider")
            },
            setTemporaryForcedTheme: function() {
                throw r("err")("Unable to set theme without IGThemeProvider")
            },
            setTheme: function() {
                throw r("err")("Unable to set theme without IGThemeProvider")
            },
            toggleTheme: function() {
                throw r("err")("Unable to toggle theme without IGThemeProvider")
            }
        },
        x = u.createContext(D);

    function $(e) {
        var t = f(function() {
                return E(e)
            }),
            n = t[0],
            a = t[1],
            i = f(n),
            l = i[0],
            s = i[1],
            c = f(!1),
            d = c[0],
            g = c[1];
        T(n), p(function() {
            I(n), o("CometDarkModeRootClass").updateDarkModeRootClass(n === h.Dark ? "ENABLED" : "DISABLED")
        }, [n]), o("useCometSetDarkModeMetaContent").useCometSetDarkModeMetaContent(n === h.Dark);
        var y = _(function() {
            return {
                getColor: function(t) {
                    return k(t, n)
                },
                getTheme: function() {
                    return n
                },
                hasTemporaryForcedTheme: d,
                removeTemporaryForcedTheme: function() {
                    a(l), R(l), g(!1)
                },
                setTemporaryForcedTheme: function(t) {
                    a(t), R(t), g(!0)
                },
                setTheme: function(t) {
                    a(t), R(t)
                },
                toggleTheme: function() {
                    if (!d) {
                        var e = n === h.Light ? h.Dark : h.Light;
                        a(e), R(e), s(e), C.set(e), o("useCometSetDarkModeMetaContent").setDarkModeMetaContent(e === h.Dark), o("CometDarkModeRootClass").updateDarkModeRootClass(e === h.Dark ? "ENABLED" : "DISABLED")
                    }
                }
            }
        }, [n, a, l, s, d, g]);
        return m(function() {
            if (typeof window.matchMedia == "function") {
                var e = window.matchMedia("(prefers-color-scheme: dark)");
                try {
                    e.addEventListener("change", function(e) {
                        var t = v(e.matches);
                        y.setTheme(t)
                    })
                } catch (t) {
                    r("FBLogger")("ig_web").catching(r("getErrorSafe")(t));
                    try {
                        e.addEventListener(function(e) {
                            var t = v(e.matches);
                            y.setTheme(t)
                        })
                    } catch (e) {
                        r("FBLogger")("ig_web").catching(r("getErrorSafe")(e))
                    }
                }
            }
        }, void 0), u.jsx(x.Provider, {
            value: y,
            children: u.jsx(r("DSPDisplayModeContext").Provider, {
                value: y.getTheme() === h.Dark ? "dark" : "light",
                children: e.children
            })
        })
    }
    $.displayName = $.name + " [from " + i.id + "]";
    var P = x.Consumer;

    function N() {
        return d(x)
    }

    function M(e) {
        var t = N();
        return t.getColor(e)
    }
    l.IG_THEME_LOCAL_STORAGE_KEY = g, l.IGTheme = h, l.isDarkMode = L, l.IGThemeContext = x, l.IGThemeProvider = $, l.IGThemeConsumer = P, l.useTheme = N, l.useThemeColor = M
}), 98)