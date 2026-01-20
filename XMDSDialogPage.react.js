__d("XMDSDialogPage.react", ["BaseHeadingContextWrapper.react", "BaseScrollRegionObserver.react", "BaseScrollableArea.react", "CDSDialogHeaderFooterContainerContext", "FocusInertRegion.react", "XMDSMiniToastProvider.react", "focusScopeQueries", "react", "useEventHandler", "useMatchViewport", "useMergeRefs", "useWindowEvent"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useEffect,
        d = u.useLayoutEffect,
        m = u.useMemo,
        p = u.useRef,
        _ = u.useState,
        f = {
            footerShadow: {
                boxShadow: "x1pzs5fi",
                $$css: !0
            },
            inert: {
                pointerEvents: "x47corl",
                userSelect: "x87ps6o",
                $$css: !0
            },
            scrollableArea: {
                flexGrow: "x1iyjqo2",
                overscrollBehaviorY: "xy5w88m",
                $$css: !0
            },
            scrollSectionObserver: {
                height: "x1ycjhwn",
                $$css: !0
            }
        };

    function g(e) {
        var t = e.ref,
            n = e.children,
            a = e.footer,
            i = e.header,
            l = e.isContentInert,
            u = l === void 0 ? !1 : l,
            g = e.isFooterSticky,
            h = e.onScroll,
            y = e.onScrollBottom,
            C = e.testid,
            b = e.withFooterShadow,
            v = b === void 0 ? !1 : b,
            S = r("useMatchViewport")("max", "width", 679),
            R = p(null);
        d(function() {
            R.current = window.innerHeight
        }, []);
        var L = r("useEventHandler")(function() {
                y && y()
            }),
            E = r("useEventHandler")(function() {
                h && h()
            }),
            k = r("useEventHandler")(function(e) {
                var t, n;
                E(), R.current != null && window.pageYOffset >= ((t = (n = document.body) == null ? void 0 : n.offsetHeight) != null ? t : 0) - R.current && L()
            }),
            I = r("useEventHandler")(function(e) {
                var t;
                R.current = Math.max((t = R.current) != null ? t : 0, window.innerHeight), k(e)
            });
        c(function() {
            var e, t;
            window.innerWidth > 679 || R.current != null && window.pageYOffset >= ((e = (t = document.body) == null ? void 0 : t.offsetHeight) != null ? e : 0) - R.current && L()
        }, [L]), r("useWindowEvent")("scroll", k), r("useWindowEvent")("resize", I);
        var T = function() {
                window.innerWidth <= 679 || L()
            },
            D = function() {
                window.innerWidth <= 679 || E()
            },
            x = _(!1),
            $ = x[0],
            P = x[1],
            N = _(!1),
            M = N[0],
            w = N[1],
            A = p(null),
            F = r("useMergeRefs")(A, t),
            O = p(null),
            B = m(function() {
                return {
                    showBackground: $
                }
            }, [$]),
            W = m(function() {
                return {
                    isInner: !1,
                    isSticky: g,
                    showBackground: M,
                    xstyle: v ? f.footerShadow : null
                }
            }, [g, M, v]),
            q = m(function() {
                return {
                    isInner: !0,
                    isSticky: g,
                    showBackground: M,
                    xstyle: v ? f.footerShadow : null
                }
            }, [g, M, v]),
            U = {
                callback: function(t) {
                    P(!t)
                },
                heightXStyle: f.scrollSectionObserver
            },
            V = {
                callback: function(t) {
                    w(!t)
                },
                heightXStyle: f.scrollSectionObserver
            };
        return s.jsx(r("XMDSMiniToastProvider.react"), {
            children: s.jsxs("div", {
                className: "x1fmog5m xu25z0z x140muxe xo1y3bh x78zum5 xdt5ytf x1iyjqo2 x1yr2tfi xbt77o1 x1jxyteu x1n2onr6 x1ja2u2z",
                "data-testid": void 0,
                ref: F,
                children: [s.jsx(r("BaseScrollRegionObserver.react"), {
                    end: S ? V : null,
                    start: S ? U : null
                }), s.jsx(r("CDSDialogHeaderFooterContainerContext").Provider, {
                    value: B,
                    children: i
                }), s.jsx(r("BaseHeadingContextWrapper.react"), {
                    children: s.jsxs(r("BaseScrollableArea.react"), {
                        contentRef: O,
                        hideScrollbar: !1,
                        horizontal: !1,
                        onScroll: D,
                        onScrollBottom: T,
                        vertical: !0,
                        withBottomShadow: a != null,
                        withTopShadow: i != null,
                        xstyle: [f.scrollableArea, u && f.inert],
                        children: [s.jsx(r("BaseScrollRegionObserver.react"), {
                            end: S ? null : V,
                            rootRef: A,
                            start: S ? null : U
                        }), s.jsx(r("FocusInertRegion.react"), {
                            disabled: !u,
                            focusQuery: o("focusScopeQueries").tabbableScopeQuery,
                            children: s.jsx("div", {
                                className: "x78zum5 xdt5ytf x1iyjqo2 xx6bls6 x889kno",
                                ref: O,
                                children: n
                            })
                        }), s.jsx(r("CDSDialogHeaderFooterContainerContext").Provider, {
                            value: q,
                            children: a
                        })]
                    })
                }), s.jsx(r("CDSDialogHeaderFooterContainerContext").Provider, {
                    value: W,
                    children: a
                })]
            })
        })
    }
    g.displayName = g.name + " [from " + i.id + "]", l.default = g
}), 98)