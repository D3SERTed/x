__d("VideoPlayerCaptionsDisplay.react", ["FBLogger", "VideoPlayerCaptionsDisplayConfigContext", "VideoPlayerControlsBottomRowAddOnContext", "VideoPlayerHooks", "react", "stylex"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c = s || (s = o("react")),
        d = s.useContext,
        m = {
            captionsCenterAlign: {
                justifyContent: "xl56j7k",
                textAlign: "x2b8uid",
                $$css: !0
            },
            captionsContainer: {
                bottom: "xfqi8uc",
                boxSizing: "x9f619",
                display: "x78zum5",
                justifyContent: "xl56j7k",
                position: "x10l6tqk",
                textAlign: "x2b8uid",
                transitionDuration: "xu6gjpd",
                transitionProperty: "x11xpdln",
                transitionTimingFunction: "x1r7x56h",
                width: "xh8yej3",
                $$css: !0
            },
            captionsLeftAlign: {
                justifyContent: "x1nhvcw1",
                textAlign: "x1yc453h",
                $$css: !0
            },
            captionsRightAlign: {
                justifyContent: "x13a6bvl",
                textAlign: "xp4054r",
                $$css: !0
            }
        },
        p = {
            BIG: "25px",
            BIGGER: "30px",
            BIGGEST: "34px",
            DEFAULT: "17px",
            MEDIUM: "21px",
            SMALL: "13px",
            SMALLEST: "8px"
        },
        _ = {
            DARK: .75,
            DEFAULT: .45,
            LIGHT: .25,
            OPAQUE: 1,
            TRANSPARENT: 0
        },
        f = {
            BLACK: "20, 22, 26",
            BLUE: "0, 0, 255",
            CYAN: "0, 255, 255",
            GREEN: "0, 255, 0",
            MAGENTA: "255, 0, 255",
            RED: "255, 0, 0",
            WHITE: "255, 255, 255",
            YELLOW: "255, 255, 0"
        };

    function g(e) {
        switch (e) {
            case "center":
                return m.captionsCenterAlign;
            case "left":
                return m.captionsLeftAlign;
            case "right":
                return m.captionsRightAlign;
            default:
                r("FBLogger")("comet_video_player").mustfix("Unsupported captions text alignment: %s", e)
        }
    }

    function h(e, t, n) {
        var r = {},
            o = e.captionsBackgroundColor,
            a = e.captionsBackgroundOpacity,
            i = e.captionsTextColor,
            l = e.captionsTextSize;
        if (o !== null) {
            var s = a !== null ? _[a] : 1;
            r.backgroundColor = "rgba(" + f[o] + "," + s + ")"
        }
        return i !== null && (r.color = "rgba(" + f[i] + ")"), l !== null && (r.fontSize = t != null ? babelHelpers.extends({}, p, t)[l] : p[l]), n && (r.marginBottom = 35), r
    }

    function y(t) {
        var n, a, i = t.activeCaptions,
            l = t.adjustments,
            s = t.captionDisplayStyle,
            p = i == null ? void 0 : i.rows,
            _ = d(r("VideoPlayerCaptionsDisplayConfigContext")),
            f = _.liveCaptionsTextAlignment,
            y = _.textSizeMapping,
            C = d(o("VideoPlayerControlsBottomRowAddOnContext").VideoPlayerControlsBottomRowAddOnContext),
            b = (C == null ? void 0 : C.getBottomRowAddOn()) != null,
            v = {};
        s && (v = h(s, y, b));
        var S = (u || (u = o("VideoPlayerHooks"))).useIsLive(),
            R = (n = i == null || (a = i.styles) == null ? void 0 : a.textAlignment) != null ? n : "center";
        if (p != null && p.length > 0) {
            var L = p.map(function(e) {
                return e.trim()
            }).filter(function(e) {
                return !!e
            });
            return L.length > 0 ? c.jsx("div", {
                className: (e || (e = r("stylex")))(m.captionsContainer, g(S && f != null ? f : R)),
                style: {
                    paddingLeft: l.left,
                    paddingRight: l.right,
                    transform: "translateY(" + -l.bottom + "px)"
                },
                children: c.jsx("div", {
                    className: "x18l40ae x14ctfv x1lkfr7t xk50ysn x37zpob xdj266r x32vodv xat24cr x1v6o4qg xulzisn xoge9qh x1uwfbks xytt9sc",
                    style: v,
                    children: L.map(function(e, t) {
                        return c.jsxs("span", {
                            children: [e, c.jsx("br", {})]
                        }, t)
                    })
                })
            }) : null
        }
        return null
    }
    y.displayName = y.name + " [from " + i.id + "]";
    var C = c.memo(y),
        b = C;
    l.default = b
}), 98)