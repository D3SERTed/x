__d("WebBloksTheme", ["WebBloksStyle", "react"], (function(t, n, r, o, a, i, l) {
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useContext,
        d = u.useEffect,
        m = u.useMemo,
        p = {
            light: "light",
            dark: "dark"
        };

    function _(e) {
        var t = document.documentElement;
        if (t != null) switch (t.classList.remove(C, b), e) {
            case "dark":
                t.classList.add(b);
                break;
            case "light":
                t.classList.add(C);
                break
        }
    }
    var f = {
            getTheme: function() {
                return p.light
            }
        },
        g = s.createContext(f);

    function h(e) {
        var t = e.children,
            n = e.initialTheme,
            r = n != null ? n : p.light;
        d(function() {
            _(r)
        }, [r]);
        var o = m(function() {
            return {
                getTheme: function() {
                    return r
                }
            }
        }, [r]);
        return s.jsx(g.Provider, {
            value: o,
            children: t
        })
    }
    h.displayName = h.name + " [from " + i.id + "]";

    function y() {
        return c(g)
    }
    var C, b, v = {
            "error-or-destructive": ["rgb(237, 73, 86)", "rgb(237, 73, 86)"],
            "navbar-bg": ["#ffffff", "#000000"],
            "screen-wrapper-bg": ["#ffffff", "#000000"],
            separator: ["rgb(219, 219, 219)", "rgb(54, 54, 54)"],
            "primary-bg": ["#ffffff", "#000000"],
            "primary-text": ["rgb(38, 38, 38)", "rgb(250, 250, 250)"],
            "fds-gray-65": "#A4A7AB",
            "fds-white": "#FFFFFF",
            "bottom-sheet-bg-deemphasized": ["#F0F2F5", "#242526"],
            "fig-blue-tint-90": "#ecf0f7",
            "fig-blue-tint-10": "#3776ff",
            "switch-active": ["hsl(214, 89%, 52%)", "hsl(214, 100%, 59%)"],
            "media-inner-border": ["rgba(0, 0, 0, 0.1)", "rgba(255, 255, 255, 0.05)"],
            divider: ["#CED0D4", "#3E4042"],
            "always-white": "#ffffff",
            "shadow-5": "rgba(0, 0, 0, 0.5)",
            "fds-animation-move-in": "cubic-bezier(0.17, 0.17, 0, 1)",
            "fds-animation-move-out": "cubic-bezier(0.17, 0.17, 0, 1)",
            "fds-duration-extra-short-in": "200ms",
            "fds-duration-extra-short-out": "150ms",
            "cds-close-handle": ["#748695", "#647685"],
            "cds-overlay-alpha-80": "rgba(28, 43, 51, 0.80)",
            "cds-surface-background": ["rgba(255, 255, 255)", "rgb(28, 43, 51)"]
        },
        S = R(v);

    function R(e) {
        var t = {},
            n = {},
            r = {};
        Object.entries(e).forEach(function(e) {
            var o = e[0],
                a = e[1],
                i = "--wbloks-" + o;
            r[o] = "var(" + i + ")", t[i] = Array.isArray(a) ? a[0] : a, n[i] = Array.isArray(a) ? a[1] : a
        });
        var a = o("WebBloksStyle").createStyles({
            lightTheme: t,
            darkTheme: n
        });
        return C = a.lightTheme, b = a.darkTheme, r
    }
    l.THEME = p, l.WebBloksThemeProvider = h, l.useTheme = y, l.WebBloksThemeVars = S
}), 98)