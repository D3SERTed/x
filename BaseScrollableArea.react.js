__d("BaseScrollableArea.react", ["BasePopoverReflowSheetContext", "BaseScrollableAreaContext", "CometDebounce", "CometVisualCompletionAttributes", "Locale", "UserAgent", "gkx", "react", "resize-observer-polyfill-deprecated", "stylex", "useVisibilityObserver"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["ref"],
        s = ["children", "contentRef", "expanding", "forceBrowserDefault", "hideScrollbar", "horizontal", "id", "indicatorStyle", "nestedScrollEnabled", "onScroll", "onScrollBottom", "onScrollEnd", "onScrollTop", "persistentScrollbar", "role", "scrollThumbXStyle", "scrollTracePolicy", "scrollTrackXStyle", "style", "tabIndex", "testid", "vertical", "withBottomShadow", "withTopShadow", "xstyle"],
        u, c, d = c || (c = o("react")),
        m = c,
        p = m.useContext,
        _ = m.useEffect,
        f = m.useImperativeHandle,
        g = m.useMemo,
        h = m.useRef,
        y = m.useState,
        C = 16,
        b = 50,
        v = {
            default: {
                MsOverflowStyle: "x2atdfe",
                MsScrollChaining: "xb57i2i",
                MsScrollRails: "x1q594ok",
                WebkitOverflowScrolling: "x5lxg6s",
                display: "x78zum5",
                flexDirection: "xdt5ytf",
                overflowX: "x6ikm8r",
                overflowY: "x10wlt62",
                position: "x1n2onr6",
                zIndex: "x1ja2u2z",
                $$css: !0
            },
            expanding: {
                flexBasis: "x1l7klhg",
                flexGrow: "x1iyjqo2",
                flexShrink: "xs83m0k",
                minHeight: "x2lwn1j",
                $$css: !0
            },
            hideScrollbar: {
                MsOverflowStyle: "x1pq812k",
                scrollbarWidth: "x1rohswg",
                "::-webkit-scrollbar_display": "xfk6m8",
                "::-webkit-scrollbar_height": "x1yqm8si",
                "::-webkit-scrollbar_width": "xjx87ck",
                $$css: !0
            },
            horizontalAuto: {
                overflowX: "xw2csxc",
                overscrollBehaviorX: "x7p5m3t",
                $$css: !0
            },
            horizontalOverScrollBehaviorAuto: {
                overscrollBehaviorX: null,
                $$css: !0
            },
            perspective: {
                perspective: "xx8ngbg",
                perspectiveOrigin: "xwo3gff",
                position: "x1n2onr6",
                transformStyle: "x1oyok0e",
                $$css: !0
            },
            perspectiveRTL: {
                perspectiveOrigin: "x1glq8lk",
                $$css: !0
            },
            verticalAuto: {
                overflowY: "x1odjw0f",
                overscrollBehaviorY: "x1e4zzel",
                $$css: !0
            },
            verticalOverScrollBehaviorAuto: {
                overscrollBehaviorY: null,
                $$css: !0
            }
        },
        S = {
            base: {
                boxSizing: "x9f619",
                display: "x1s85apg",
                insetInlineEnd: "xtijo5x",
                opacity: "xg01cxk",
                paddingTop: "xexx8yu",
                paddingBottom: "x18d9i69",
                paddingInlineStart: "x135b78x",
                paddingInlineEnd: "x11lfxj5",
                pointerEvents: "x47corl",
                position: "x10l6tqk",
                top: "x13vifvy",
                transformOrigin: "x1n4smgl",
                transitionDuration: "x1d8287x",
                transitionProperty: "x19991ni",
                transitionTimingFunction: "xwji4o3",
                width: "x1kky2od",
                $$css: !0
            },
            hovered: {
                opacity: "x1hc1fzr",
                transitionDuration: "x1mq3mr6",
                $$css: !0
            },
            rtl: {
                transformOrigin: "xyyilfv",
                $$css: !0
            }
        },
        R = {
            base: {
                backgroundColor: "x14nfmen",
                display: "x1s85apg",
                height: "x5yr21d",
                insetInlineEnd: "xtijo5x",
                opacity: "xg01cxk",
                position: "x10l6tqk",
                top: "x13vifvy",
                transitionDuration: "x1wsgiic",
                transitionProperty: "x19991ni",
                transitionTimingFunction: "xwji4o3",
                width: "x1kky2od",
                ":hover_opacity": "x1sd63oq",
                $$css: !0
            }
        },
        L = o("Locale").isRTL();

    function E(t) {
        var n = t.ref,
            o = babelHelpers.objectWithoutPropertiesLoose(t, e),
            a = o.children,
            i = o.contentRef,
            l = o.expanding,
            c = l === void 0 ? !1 : l,
            m = o.forceBrowserDefault,
            C = m === void 0 ? !1 : m,
            b = o.hideScrollbar,
            E = b === void 0 ? !1 : b,
            I = o.horizontal,
            T = o.id,
            D = o.indicatorStyle,
            N = o.nestedScrollEnabled,
            M = o.onScroll,
            w = o.onScrollBottom,
            A = o.onScrollEnd,
            F = o.onScrollTop,
            O = o.persistentScrollbar,
            B = o.role,
            W = o.scrollThumbXStyle,
            q = o.scrollTracePolicy,
            U = o.scrollTrackXStyle,
            V = o.style,
            H = o.tabIndex,
            G = o.testid,
            z = o.vertical,
            j = o.withBottomShadow,
            K = j === void 0 ? !1 : j,
            Q = o.withTopShadow,
            X = Q === void 0 ? !1 : Q,
            Y = o.xstyle,
            J = babelHelpers.objectWithoutPropertiesLoose(o, s),
            Z = g(function() {
                return C || !z || E || I || P()
            }, [z, E, I, C]),
            ee = p(r("BasePopoverReflowSheetContext")),
            te = ee.isReflowSheet,
            ne = y(!1),
            re = ne[0],
            oe = ne[1],
            ae = y(!1),
            ie = ae[0],
            le = ae[1],
            se = y(!1),
            ue = se[0],
            ce = se[1],
            de = p(r("BaseScrollableAreaContext")),
            me = h(null),
            pe = h(null),
            _e = h(null),
            fe = h(null),
            ge = h(null),
            he = h(0);
        _(function() {
            var e;
            if (!Z) {
                var t = pe.current,
                    n = me.current,
                    o = (e = i == null ? void 0 : i.current) != null ? e : n,
                    a = fe.current,
                    l = _e.current;
                if (!(n == null || o == null || t == null || l == null || a == null)) {
                    var s = 0,
                        u = 0,
                        c = function() {
                            a.style.display = "none", l.style.display = "none";
                            var e = t.getBoundingClientRect(),
                                r = o.getBoundingClientRect(),
                                i = t.scrollHeight,
                                c = n.scrollHeight,
                                d = o.scrollHeight,
                                m = c - d,
                                p = m !== 0,
                                _ = t.clientHeight - m;
                            u = e.top, he.current = p ? d : i;
                            var f = he.current;
                            s = Math.pow(_, 2) / f, l.style.height = f <= _ ? "0px" : s + "px", a.style.height = f + "px", L ? (l.style.left = "0px", a.style.left = "0px") : (l.style.right = "0px", a.style.right = "0px");
                            var g = t.scrollTop,
                                h = r.top - e.top + g,
                                y = 0;
                            p && (y = h * -1, a.style.top = h + "px", l.style.top = h + "px");
                            var C = (_ - s) / (f - _);
                            l.style.transform = ["matrix3d(\n          1,0,0,0,\n          0,1,0,0,\n          0," + y + ",1,0,\n          0,0,0,-1)", "scale(" + 1 / C + ")", "translateZ(" + (1 - 1 / C) + "px)", "translateZ(-2px)"].join(" "), l.style.display = "block", a.style.display = f <= _ ? "none" : "block"
                        },
                        d = function(n) {
                            k(n);
                            var e = n.clientY,
                                r = t.clientHeight,
                                o = t.scrollTop;
                            ce(!0);
                            var i = he.current / r,
                                l = o / i;
                            if (e < u + l || e > u + l + s) {
                                var c = e < u + l ? -20 : 20,
                                    d = !0,
                                    m = window.setInterval(function() {
                                        d && t.scrollTo({
                                            top: t.scrollTop + c
                                        })
                                    }, 16),
                                    p = function(t) {
                                        k(t), m && window.clearInterval(m), window.removeEventListener("mouseup", p, !0), a.removeEventListener("mouseenter", _), a.removeEventListener("mouseleave", f)
                                    },
                                    _ = function(t) {
                                        k(t), d = !0
                                    },
                                    f = function(t) {
                                        k(t), d = !1
                                    };
                                window.addEventListener("mouseup", p, !0), a.addEventListener("mouseenter", _), a.addEventListener("mouseleave", f);
                                return
                            }
                            var g = function(r) {
                                    k(r);
                                    var n = r.clientY - e;
                                    t.scrollTo({
                                        top: o + n * i
                                    })
                                },
                                h = function(t) {
                                    k(t), ce(!1), window.removeEventListener("mousemove", g, !0), window.removeEventListener("mouseup", h, !0)
                                };
                            window.addEventListener("mousemove", g, !0), window.addEventListener("mouseup", h, !0)
                        },
                        m = r("CometDebounce")(c, {
                            wait: 100
                        });
                    window.addEventListener("resize", m), a.addEventListener("mousedown", d);
                    var p = new(r("resize-observer-polyfill-deprecated"))(m);
                    return p.observe(n), p.observe(t),
                        function() {
                            window.removeEventListener("resize", m), a.removeEventListener("mousedown", d), p.disconnect(), m.reset()
                        }
                }
            }
        }, [i, pe, Z]);
        var ye = function() {
                oe(!0)
            },
            Ce = function() {
                return oe(!1)
            },
            be = function(t) {
                M && M(t), le(!0), ge.current && window.clearTimeout(ge.current), ge.current = window.setTimeout(function() {
                    le(!1)
                }, 1e3)
            };
        _(function() {
            return function() {
                window.clearTimeout(ge.current)
            }
        }, []);
        var ve = g(function() {
            return {
                getDOMNode: function() {
                    return pe.current
                }
            }
        }, [pe]);
        f(n, function() {
            return ve
        }, [ve]);
        var Se = g(function() {
                return [].concat(de, [ve])
            }, [ve, de]),
            Re = d.jsx("div", {
                className: "x78zum5 xdt5ytf x2lah0s x10wjd1d xtijo5x x1o0tod x47corl x7wzq59 x1vjfegm x7itwyc x1nhvcw1 xepu288",
                children: d.jsx("div", {
                    className: "x2lah0s xlup9mm x7wzq59 x7r5tp8 x1s928wv x1a5uphr x1j6awrg x1s71c9q x4eaejv x13vifvy"
                })
            }),
            Le = d.jsx("div", {
                className: "x78zum5 xdt5ytf x2lah0s x10wjd1d xtijo5x x1o0tod x47corl x7wzq59 x1vjfegm x1l3hj4d x3m8hty x13a6bvl x1yztbdb",
                children: d.jsx("div", {
                    className: "x2lah0s xlup9mm x7wzq59 x7r5tp8 x1s928wv x1a5uphr x1j6awrg x1s71c9q x4eaejv x1ey2m1c xtjevij"
                })
            }),
            Ee = B != null ? B : H === 0 ? "region" : void 0;
        return Z ? d.jsx(r("BaseScrollableAreaContext").Provider, {
            value: Se,
            children: d.jsxs("div", babelHelpers.extends({}, J, (u || (u = r("stylex"))).props(v.default, c && v.expanding, E && v.hideScrollbar, I && v.horizontalAuto, I && te && v.horizontalOverScrollBehaviorAuto, z && v.verticalAuto, z && te && v.verticalOverScrollBehaviorAuto, Y), {
                "data-testid": void 0,
                id: T,
                onScroll: be,
                onScrollEnd: A,
                ref: pe,
                role: Ee,
                style: V,
                tabIndex: H,
                children: [X && Re, d.jsxs("div", babelHelpers.extends({}, {
                    0: {
                        className: "x78zum5 xdt5ytf x1iyjqo2 x1n2onr6"
                    },
                    4: {
                        className: "x78zum5 x1iyjqo2 x1n2onr6 x1q0g3np"
                    },
                    2: {
                        className: "x78zum5 xdt5ytf x1iyjqo2 x1n2onr6 xaci4zi"
                    },
                    6: {
                        className: "x78zum5 x1iyjqo2 x1n2onr6 x1q0g3np xaci4zi"
                    },
                    1: {
                        className: "x78zum5 xdt5ytf x1iyjqo2 x1n2onr6 x129vozr"
                    },
                    5: {
                        className: "x78zum5 x1iyjqo2 x1n2onr6 x1q0g3np x129vozr"
                    },
                    3: {
                        className: "x78zum5 xdt5ytf x1iyjqo2 x1n2onr6 xaci4zi x129vozr"
                    },
                    7: {
                        className: "x78zum5 x1iyjqo2 x1n2onr6 x1q0g3np xaci4zi x129vozr"
                    }
                } [!!(I && !z) << 2 | !!X << 1 | !!K << 0], {
                    children: [F ? d.jsx($, {
                        onVisible: F,
                        scrollerRef: pe
                    }) : null, a, w ? d.jsx(x, {
                        onVisible: w,
                        scrollerRef: pe
                    }) : null]
                })), K && Le]
            }))
        }) : d.jsx(r("BaseScrollableAreaContext").Provider, {
            value: Se,
            children: d.jsxs("div", babelHelpers.extends({}, J, (u || (u = r("stylex"))).props(v.default, v.hideScrollbar, c && v.expanding, v.perspective, L && v.perspectiveRTL, I && v.horizontalAuto, I && te && v.horizontalOverScrollBehaviorAuto, z && v.verticalAuto, z && te && v.verticalOverScrollBehaviorAuto, Y), {
                "data-scrolltracepolicy": q,
                "data-testid": void 0,
                id: T,
                onMouseEnter: ye,
                onMouseLeave: Ce,
                onScroll: be,
                ref: pe,
                role: Ee,
                style: V,
                tabIndex: H,
                children: [X && Re, d.jsxs("div", babelHelpers.extends({}, {
                    0: {
                        className: "x78zum5 xdt5ytf x1iyjqo2 x1n2onr6"
                    },
                    4: {
                        className: "x78zum5 x1iyjqo2 x1n2onr6 x1q0g3np"
                    },
                    2: {
                        className: "x78zum5 xdt5ytf x1iyjqo2 x1n2onr6 xaci4zi"
                    },
                    6: {
                        className: "x78zum5 x1iyjqo2 x1n2onr6 x1q0g3np xaci4zi"
                    },
                    1: {
                        className: "x78zum5 xdt5ytf x1iyjqo2 x1n2onr6 x129vozr"
                    },
                    5: {
                        className: "x78zum5 x1iyjqo2 x1n2onr6 x1q0g3np x129vozr"
                    },
                    3: {
                        className: "x78zum5 xdt5ytf x1iyjqo2 x1n2onr6 xaci4zi x129vozr"
                    },
                    7: {
                        className: "x78zum5 x1iyjqo2 x1n2onr6 x1q0g3np xaci4zi x129vozr"
                    }
                } [!!(I && !z) << 2 | !!X << 1 | !!K << 0], {
                    ref: me,
                    children: [F ? d.jsx($, {
                        onVisible: F,
                        scrollerRef: pe
                    }) : null, a, w ? d.jsx(x, {
                        onVisible: w,
                        scrollerRef: pe
                    }) : null]
                })), K && Le, d.jsx("div", babelHelpers.extends({}, u.props([R.base, U]), r("CometVisualCompletionAttributes").IGNORE, {
                    "data-thumb": 1,
                    ref: fe
                })), d.jsx("div", babelHelpers.extends({}, u.props([S.base, L && S.rtl, (re || ie || ue) && S.hovered, W]), r("CometVisualCompletionAttributes").IGNORE, {
                    "data-thumb": 1,
                    ref: _e,
                    children: d.jsx("div", {
                        className: "x1hwfnsy xjwep3j x1t39747 x1wcsgtt x1pczhz8 x5yr21d xh8yej3"
                    })
                }))]
            }))
        })
    }
    E.displayName = E.name + " [from " + i.id + "]";
    var k = function(t) {
            t.preventDefault(), t.stopPropagation(), t.stopImmediatePropagation()
        },
        I = 1,
        T = {
            bottom: {
                bottom: "x1ey2m1c",
                $$css: !0
            },
            main: {
                height: "xjm9jq1",
                opacity: "xg01cxk",
                pointerEvents: "x47corl",
                position: "x10l6tqk",
                width: "x1i1rx1s",
                $$css: !0
            },
            top: {
                top: "x13vifvy",
                $$css: !0
            }
        };

    function D(e) {
        var t = e.xstyle,
            n = e.onVisible,
            o = e.scrollerRef,
            a = g(function() {
                return function() {
                    return o.current
                }
            }, [o]),
            i = r("useVisibilityObserver")({
                onVisible: n,
                options: {
                    root: a,
                    rootMargin: 0
                }
            });
        return d.jsx("div", babelHelpers.extends({}, (u || (u = r("stylex"))).props(T.main, t), {
            ref: i
        }))
    }
    D.displayName = D.name + " [from " + i.id + "]";

    function x(e) {
        var t = e.onVisible,
            n = e.scrollerRef;
        return d.jsx(D, {
            onVisible: t,
            scrollerRef: n,
            xstyle: T.bottom
        })
    }
    x.displayName = x.name + " [from " + i.id + "]";

    function $(e) {
        var t = e.onVisible,
            n = e.scrollerRef;
        return d.jsx(D, {
            onVisible: t,
            scrollerRef: n,
            xstyle: T.top
        })
    }
    $.displayName = $.name + " [from " + i.id + "]";

    function P() {
        return r("UserAgent").isPlatform("iOS") || r("UserAgent").isPlatform("Android") || r("UserAgent").isBrowser("Edge") || r("UserAgent").isBrowser("IE") || r("UserAgent").isBrowser("Firefox < 64") || r("gkx")("19588") && r("UserAgent").isBrowser("Chrome >= 142")
    }
    l.default = E
}), 98)