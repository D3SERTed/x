__d("BasePopoverTrigger.react", ["BaseButtonPopoverContext", "BaseContextualLayer.react", "BaseContextualLayerDefaultContainer.react", "BaseMenuContext", "BasePopoverLayerVisibility.react", "BasePopoverReflowSheet.react", "BaseScrollableAreaContext", "Bootloader", "CometErrorBoundary.react", "CometEventTimings", "CometHeroInteractionContextPassthrough.react", "CometHeroInteractionWithDiv.react", "CometHeroLogging", "CometHideLayerOnEscape.react", "CometInteractionVC", "CometPlaceholder.react", "CometPrerenderer.react", "gkx", "react", "useCometPrerenderer", "useMatchViewport", "useMergeRefs", "useOnOutsideClick", "useVisibilityObserver"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["allowNativePointerEventsOnPreviousLayer", "children", "doNotCloseOnOutsideClick", "fallback", "imperativeRef", "interactionTracker", "onHighIntentPreload", "onLayerDetached", "onOutsideClick", "onVisibilityChange", "popover", "reflowToPosition", "disableReflowToPositionOnNarrowWidth", "popoverRenderer", "popoverPreloadResource", "popoverProps", "popoverType", "preloadTrigger", "traceAPIAddOn", "tracePolicy", "unloadDelay", "visibleOnLoad", "triggerOutsideClickOnDrag", "isAnimationEnabled", "onPopoverReady"],
        s, u = s || (s = o("react")),
        c = s,
        d = c.useCallback,
        m = c.useContext,
        p = c.useEffect,
        _ = c.useImperativeHandle,
        f = c.useLayoutEffect,
        g = c.useMemo,
        h = c.useRef,
        y = c.useState;

    function C(e) {
        var t = e.content,
            n = e.fallback;
        return u.jsx(r("CometPlaceholder.react"), {
            fallback: n != null ? n : null,
            name: i.id,
            children: t
        })
    }
    C.displayName = C.name + " [from " + i.id + "]";

    function b(e) {
        var t = e.contextualLayerRef;
        return f(function() {
            var e = t.current;
            e && e.reposition({
                autoflip: !0
            })
        }, [t]), null
    }
    b.displayName = b.name + " [from " + i.id + "]";

    function v(t) {
        var n = t.allowNativePointerEventsOnPreviousLayer,
            a = t.children,
            i = t.doNotCloseOnOutsideClick,
            l = i === void 0 ? !1 : i,
            s = t.fallback,
            c = t.imperativeRef,
            v = t.interactionTracker,
            S = t.onHighIntentPreload,
            R = t.onLayerDetached,
            L = t.onOutsideClick,
            E = t.onVisibilityChange,
            k = t.popover,
            I = t.reflowToPosition,
            T = I === void 0 ? !1 : I,
            D = t.disableReflowToPositionOnNarrowWidth,
            x = D === void 0 ? !1 : D,
            $ = t.popoverRenderer,
            P = $ === void 0 ? C : $,
            N = t.popoverPreloadResource,
            M = t.popoverProps,
            w = t.popoverType,
            A = w === void 0 ? "dialog" : w,
            F = t.preloadTrigger,
            O = t.traceAPIAddOn,
            B = t.tracePolicy,
            W = t.unloadDelay,
            q = W === void 0 ? 0 : W,
            U = t.visibleOnLoad,
            V = U === void 0 ? !1 : U,
            H = t.triggerOutsideClickOnDrag,
            G = t.isAnimationEnabled,
            z = t.onPopoverReady,
            j = babelHelpers.objectWithoutPropertiesLoose(t, e),
            K = r("useMatchViewport")("max", "width", 600),
            Q = !x && (T || K && r("gkx")("5279") === !0),
            X = h(!1),
            Y = y(!1),
            J = Y[0],
            Z = Y[1],
            ee = y("close"),
            te = ee[0],
            ne = ee[1],
            re = y(null),
            oe = re[0],
            ae = re[1],
            ie = h(null),
            le = h(null),
            se = h(null),
            ue = d(function(e) {
                Z(e), E && E(e)
            }, [E]),
            ce = d(function() {
                window.clearTimeout(se.current), se.current = null
            }, []),
            de = d(function(e) {
                e === void 0 && (e = !1), ne("close"), q > 0 ? (ce(), se.current = window.setTimeout(function() {
                    ue(!1), ce()
                }, q)) : ue(!1), ae(null), e && ke(), le.current = null
            }, [ue, q, ce]),
            me = d(function(e) {
                if (!J)
                    if (q > 0 && ce(), ne("show"), v == null) ue(!0);
                    else {
                        var t = o("CometEventTimings").getCurrentQueueTime(e == null ? void 0 : e.timeStamp),
                            n = t[0],
                            a = t[1];
                        v(function(e) {
                            le.current = e, ue(!0), ae(r("CometHeroLogging").genHeroInteractionUUIDAndMarkStart(e.getTraceId())), O == null || O(e)
                        }, n, a)
                    }
            }, [J, q, v, ce, ue, O]);
        _(c, function() {
            return {
                hide: function() {
                    de()
                },
                show: function() {
                    me()
                }
            }
        }, [me, de]);
        var pe = d(function(e) {
                e != null && oe != null && o("CometInteractionVC").addMutationRootForTraceId(oe, e)
            }, [oe]),
            _e = h(null),
            fe = r("useCometPrerenderer")(F, J, N, S),
            ge = fe[0],
            he = fe[1],
            ye = fe[2],
            Ce = fe[3],
            be = fe[4],
            ve = fe[5];
        f(function() {
            V === !0 && X.current === !1 && (X.current = !0, me())
        }, [me, V]), p(function() {
            return ce
        }, [ce]);
        var Se = m(r("BaseScrollableAreaContext")),
            Re = r("useVisibilityObserver")({
                onHidden: d(function(e) {
                    var t = e.hiddenReason;
                    if (t !== "COMPONENT_UNMOUNTED") {
                        var n = Se[Se.length - 1];
                        n != null && de()
                    }
                }, [de, Se])
            }),
            Le = g(function() {
                switch (A) {
                    case "menu":
                        return {
                            expanded: J, haspopup: "menu"
                        };
                    case "dialog":
                    default:
                        return null
                }
            }, [J, A]),
            Ee = d(function(e) {
                ie.current = e != null ? e : null, Re(e)
            }, [Re]),
            ke = function() {
                var e = le.current,
                    t = e == null ? void 0 : e.getTrace();
                if (!(e == null || t == null)) {
                    var n = t.traceStatus;
                    if (!(n != null && n !== "START")) {
                        e.addAnnotationBoolean("hasResourceError", r("Bootloader").getErrorCount() > 0);
                        var o = !0;
                        e.cancelTrace("close_popover", o)
                    }
                }
            },
            Ie = d(function() {
                l || (L == null || L(), de(!0))
            }, [l, de, L]),
            Te = r("useOnOutsideClick")(J ? Ie : null, g(function() {
                return {
                    isTargetEligible: function(t) {
                        var e = ie.current;
                        return e != null ? !e.contains(t) : !0
                    },
                    triggerOutsideClickOnDrag: H
                }
            }, [H])),
            De = d(function(e) {
                J ? de(!0) : me(e)
            }, [J, de, me]),
            xe = r("useMergeRefs")(Te, pe),
            $e = g(function() {
                return {
                    onClose: de
                }
            }, [de]),
            Pe = A === "menu",
            Ne = function(t) {
                return u.createElement(r("BaseContextualLayer.react"), babelHelpers.extends({}, t, j, {
                    containFocus: !0,
                    contextRef: ie,
                    customContainer: r("BaseContextualLayerDefaultContainer.react"),
                    imperativeRef: _e,
                    key: "popover",
                    onEscapeFocusRegion: Pe ? de : void 0,
                    ref: xe,
                    reflowToPosition: Q
                }), u.jsx(r("CometHideLayerOnEscape.react"), {
                    onHide: de,
                    children: u.jsx(r("BaseMenuContext").Provider, {
                        value: $e,
                        children: u.jsx(r("CometHeroInteractionContextPassthrough.react"), {
                            clear: !0,
                            children: u.jsx(r("CometHeroInteractionWithDiv.react"), {
                                interactionDesc: "popover_" + (N != null ? N.getModuleId() : "Unknown"),
                                interactionUUID: oe,
                                children: u.jsx(r("BasePopoverLayerVisibility.react"), {
                                    onLayerDetached: R,
                                    children: P({
                                        content: u.jsxs(u.Fragment, {
                                            children: [u.jsx(b, {
                                                contextualLayerRef: _e
                                            }), u.jsx(k, babelHelpers.extends({}, M, {
                                                onClose: de
                                            }))]
                                        }),
                                        fallback: u.jsxs(u.Fragment, {
                                            children: [u.jsx(b, {
                                                contextualLayerRef: _e
                                            }), s]
                                        }),
                                        state: te
                                    })
                                })
                            })
                        })
                    })
                }))
            };
        return u.jsxs(u.Fragment, {
            children: [u.jsx(r("BaseButtonPopoverContext").Provider, {
                value: Le,
                children: a(Ee, De, de, he, ye, Ce, be, J, ve)
            }), u.jsx(r("CometErrorBoundary.react"), {
                children: u.jsx(r("CometPrerenderer.react"), {
                    prerenderingProps: ge,
                    children: function(t) {
                        return Q ? u.jsx(r("BasePopoverReflowSheet.react"), {
                            children: Ne(t)
                        }) : Ne(t)
                    }
                })
            })]
        })
    }
    v.displayName = v.name + " [from " + i.id + "]", l.default = v
}), 98)