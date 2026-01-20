__d("WebBloksCDSWrapperImpl.react", ["WebBloksCDSScreenModeContext.react", "WebBloksStyle", "WebBloksTheme", "WebBloksUtils", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useContext;

    function c(e) {
        var t = e.backgroundOverlayColor,
            n = e.content,
            a = e.header,
            i = e.shouldRenderGradient,
            l = e.topBanner,
            c = o("WebBloksTheme").useTheme().getTheme(),
            m;
        if (t != null) {
            var p = o("WebBloksUtils").getRGBColorWithTheme(t, c);
            m = s.jsx("div", {
                className: C.backgroundOverlayColor,
                style: {
                    backgroundColor: p
                }
            })
        }
        var _ = u(r("WebBloksCDSScreenModeContext.react")),
            f = s.jsxs(s.Fragment, {
                children: [s.jsxs("div", {
                    className: C.gradientContainer,
                    children: [i ? s.jsx(d, {}) : null, m]
                }), l, a, n]
            }),
            g = _ === "full_screen" || _ == null ? s.jsx("div", {
                className: C.minHeight,
                children: f
            }) : f;
        return s.jsx("div", {
            className: C.root,
            children: g
        })
    }
    c.displayName = c.name + " [from " + i.id + "]";

    function d() {
        return s.jsx("div", {
            className: C.gradient,
            children: s.jsx("div", {
                className: C.canvas
            })
        })
    }
    d.displayName = d.name + " [from " + i.id + "]";
    var m = "hsla(44, 100%, 66%, 1)",
        p = "hsla(338, 68%, 65%, 1)",
        _ = "hsla(338, 68%, 65%, 0.4)",
        f = "hsla(272, 100%, 60%, 1)",
        g = "hsla(142, 70%, 49%, 1)",
        h = "hsla(209, 100%, 53%, 1)",
        y = "hsla(213, 100%, 44%, 1)",
        C = o("WebBloksStyle").createStyles({
            root: {
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
                height: "100%",
                overflow: "scroll",
                paddingLeft: "env(safe-area-inset-left)",
                paddingRight: "env(safe-area-inset-right)",
                width: "100%"
            },
            minHeight: {
                height: "100%",
                minHeight: "600px",
                display: "flex",
                flexDirection: "column"
            },
            gradientContainer: {
                bottom: 0,
                clipPath: "inset(0 0 0 0)",
                right: 0,
                pointerEvents: "none",
                position: "absolute",
                backgroundColor: o("WebBloksTheme").WebBloksThemeVars["cds-surface-background"],
                left: 0,
                top: 0
            },
            gradient: {
                backgroundColor: o("WebBloksTheme").WebBloksThemeVars["cds-surface-background"],
                borderRadius: "inherit",
                clipPath: "inset(0 0 0 0)",
                height: "100%",
                position: "relative",
                width: "100%",
                zIndex: 0
            },
            canvas: {
                backgroundImage: "radial-gradient(rgba(255,255,255,.25), rgba(255,255,255,0) 40%), radial-gradient(" + m + " 30%, " + p + ", " + _ + " 41%, transparent 52%), radial-gradient(" + f + " 37%, transparent 46%), linear-gradient(155deg, transparent 65%, " + g + " 95%), linear-gradient(45deg, " + y + ", " + h + ")",
                backgroundPosition: "bottom left, 109% 68%, 109% 68%, center, center",
                backgroundRepeat: "no-repeat",
                backgroundSize: "200% 200%, 285% 500%, 285% 500%, cover, cover",
                bottom: 0,
                right: 0,
                opacity: .08,
                pointerEvents: "none",
                position: "absolute",
                left: 0,
                top: 0
            },
            backgroundOverlayColor: {
                height: "100%",
                width: "100%",
                position: "absolute",
                top: 0
            }
        });
    l.default = c
}), 98)