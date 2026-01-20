__d("VideoPlayerControlsContainerOverlay.react", ["CometErrorBoundary.react", "FocusWithinHandler.react", "VideoControlsContainerFocusedContext", "VideoPlayerControlsBottomRowAddOnContext", "VideoPlayerControlsHiddenContext", "VideoPlayerHooks", "react", "stylex", "useResizeObserver"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c = s || (s = o("react")),
        d = s,
        m = d.useEffect,
        p = d.useState,
        _ = 44,
        f = {
            backgroundGradient: {
                backgroundImage: "x11v4dcs",
                bottom: "x1ey2m1c",
                position: "x10l6tqk",
                transitionDuration: "x1d8287x",
                transitionProperty: "x6o7n8i",
                transitionTimingFunction: "xl405pv",
                width: "xh8yej3",
                zIndex: "x8knxv4",
                $$css: !0
            },
            hidden: {
                opacity: "xg01cxk",
                pointerEvents: "x47corl",
                visibility: "xlshs6z",
                $$css: !0
            },
            visible: {
                opacity: "x1hc1fzr",
                $$css: !0
            }
        };

    function g(t) {
        var n = t.children,
            a = t.height,
            i = t.initialBottomRowAddOn,
            l = i === void 0 ? null : i,
            s = t.isBackgroundVisible,
            d = t.isVisible,
            g = t.xstyle,
            h = p(0),
            y = h[0],
            C = h[1],
            b = r("useResizeObserver")(function(e) {
                C(e.height)
            }),
            v = o("VideoPlayerControlsBottomRowAddOnContext").useVideoPlayerControlsBottomRowAddOn(l),
            S = (u || (u = o("VideoPlayerHooks"))).useVideoPlayerCaptionsReservationActions(),
            R = S.release,
            L = S.reserve,
            E = a != null ? a : _;
        m(function() {
            if (d || s) {
                var e = L({
                    location: "bottom",
                    size: E
                });
                return function() {
                    R(e)
                }
            }
        }, [d, s, L, R, E]);
        var k = s === !1 || d === !1,
            I = s === !0 || d === !0;
        return c.jsx(r("FocusWithinHandler.react"), {
            children: function(o, a) {
                return c.jsx(r("VideoControlsContainerFocusedContext").Provider, {
                    value: a,
                    children: c.jsxs("div", babelHelpers.extends({}, {
                        0: {
                            className: "x1ey2m1c x1q0g3np x10l6tqk x1d8287x x6o7n8i xl405pv xh8yej3 x11uqc5h"
                        },
                        4: {
                            className: "x1ey2m1c x10l6tqk x1d8287x x6o7n8i xl405pv xh8yej3 x11uqc5h x6s0dn4 xzt5al7 x78zum5 x1q0g3np"
                        },
                        2: {
                            className: "x1ey2m1c x1q0g3np x10l6tqk x1d8287x x6o7n8i xl405pv xh8yej3 x11uqc5h xg01cxk x47corl xlshs6z"
                        },
                        6: {
                            className: "x1ey2m1c x10l6tqk x1d8287x x6o7n8i xl405pv xh8yej3 x11uqc5h x6s0dn4 xzt5al7 x78zum5 x1q0g3np xg01cxk x47corl xlshs6z"
                        },
                        1: {
                            className: "x1ey2m1c x1q0g3np x10l6tqk x1d8287x x6o7n8i xl405pv xh8yej3 x11uqc5h x1hc1fzr"
                        },
                        5: {
                            className: "x1ey2m1c x10l6tqk x1d8287x x6o7n8i xl405pv xh8yej3 x11uqc5h x6s0dn4 xzt5al7 x78zum5 x1q0g3np x1hc1fzr"
                        },
                        3: {
                            className: "x1ey2m1c x1q0g3np x10l6tqk x1d8287x x6o7n8i xl405pv xh8yej3 x11uqc5h x47corl xlshs6z x1hc1fzr"
                        },
                        7: {
                            className: "x1ey2m1c x10l6tqk x1d8287x x6o7n8i xl405pv xh8yej3 x11uqc5h x6s0dn4 xzt5al7 x78zum5 x1q0g3np x47corl xlshs6z x1hc1fzr"
                        }
                    } [(v == null) << 2 | (d === !1) << 1 | (d === !0) << 0], {
                        "data-testid": void 0,
                        children: [c.jsx("div", {
                            className: (e || (e = r("stylex")))(f.backgroundGradient, k && f.hidden, I && f.visible, g),
                            style: {
                                height: E + y
                            }
                        }), c.jsx(r("VideoPlayerControlsHiddenContext").Provider, {
                            value: k,
                            children: v == null ? n : c.jsxs(c.Fragment, {
                                children: [c.jsx("div", {
                                    className: "x6s0dn4 xzt5al7 x78zum5 x1q0g3np",
                                    children: n
                                }), c.jsx(r("CometErrorBoundary.react"), {
                                    children: c.jsx("div", {
                                        ref: b,
                                        children: v
                                    })
                                })]
                            })
                        })]
                    }))
                })
            }
        })
    }
    g.displayName = g.name + " [from " + i.id + "]", l.default = g
}), 98)