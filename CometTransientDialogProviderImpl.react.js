__d("CometTransientDialogProviderImpl.react", ["fbt", "BaseModal.react", "CometDialogContext", "CometDialogTransitionTypes", "CometErrorBoundary.react", "CometHeroLogging", "CometInteractionTracingQPLConfigContext", "FBLogger", "cometPushToast", "cr:945", "react", "useCometInteractionTracing", "useIsCalledDuringRender", "useIsMountedRef"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = e,
        d = c.startTransition,
        m = c.unstable_addTransitionType,
        p = c.useCallback,
        _ = c.useEffect,
        f = c.useRef,
        g = c.useState;

    function h(e) {
        var t, n, a, i, l, c = e.dialogConfig,
            h = e.dialogConfigsRef,
            y = e.removeDialogConfig,
            C = f(null);
        _(function() {
            return function() {
                C.current != null && window.cancelAnimationFrame(C.current)
            }
        }, []);
        var b = c.dialog,
            v = c.dialogProps,
            S = g(!1),
            R = S[0],
            L = S[1],
            E = p(function() {
                for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                C.current != null && window.cancelAnimationFrame(C.current);
                var o = h.current.indexOf(c);
                o < 0 && r("FBLogger")("comet_ui").blameToPreviousFrame().mustfix("Attempting to close a dialog that does not exist anymore."), C.current = window.requestAnimationFrame(function() {
                    c.unstable_animateExit ? d(function() {
                        m(r("CometDialogTransitionTypes").Exit), y(c, t)
                    }) : y(c, t), C.current = null
                })
            }, [c, h, y]),
            k = p(function() {
                E(), o("cometPushToast").cometPushErrorToast({
                    message: s._( /*BTDS*/ "Something isn't working. This may be because of a technical error we're working to fix."),
                    truncateText: !1
                })
            }, [E]),
            I = u.jsx(b, babelHelpers.extends({}, v, {
                onClose: E,
                onHide: L
            }));
        return u.jsx(r("CometErrorBoundary.react"), {
            onError: k,
            children: u.jsx(r("BaseModal.react"), {
                backdropXStyle: (t = c.baseModalProps) == null ? void 0 : t.backdropXStyle,
                disableGeoToCometModalsCompatibility_DO_NOT_USE: (n = c.baseModalProps) == null ? void 0 : n.disableGeoToCometModalsCompatibility_DO_NOT_USE,
                hidden: R,
                interactionDesc: c.interactionDesc,
                interactionUUID: c.interactionUUID,
                isOverlayTransparent: (a = c.baseModalProps) == null ? void 0 : a.isOverlayTransparent,
                stackingBehavior: "above-nav",
                unstable_animateEnter: (i = c.baseModalProps) == null ? void 0 : i.unstable_animateEnter,
                unstable_animateExit: (l = c.baseModalProps) == null ? void 0 : l.unstable_animateExit,
                children: I
            })
        })
    }
    h.displayName = h.name + " [from " + i.id + "]";

    function y(e) {
        var t = g([]),
            a = t[0],
            i = t[1],
            l = o("CometInteractionTracingQPLConfigContext").useDialogTraceQPLEvent(),
            s = r("useCometInteractionTracing")(l, "fluid", "INTERACTION"),
            c = r("useIsCalledDuringRender")(),
            y = p(function(e, t, o, a, l) {
                var u = o.loadType,
                    c = o.preloadTrigger,
                    p = o.traceAPIAddOn,
                    _ = o.tracePolicy;
                s(function(o) {
                    var s, f = r("CometHeroLogging").genHeroInteractionUUIDAndMarkStart(o.getTraceId());
                    o.addMetadata("interaction_type", "dialog"), o.addMetadata("load_type", u), c != null && o.addMetadata("preload_trigger", c), p == null || p(o);
                    var g = "Dialog",
                        h = function() {
                            i(function(n) {
                                var r, o, i, s = (r = l == null ? void 0 : l.replaceCurrentDialog) != null ? r : !1,
                                    u = {
                                        baseModalProps: l == null ? void 0 : l.baseModalProps,
                                        dialog: e,
                                        dialogProps: t,
                                        interactionDesc: g,
                                        interactionUUID: f,
                                        onClose: a,
                                        tracePolicy: _,
                                        unstable_animateEnter: (l == null || (o = l.baseModalProps) == null ? void 0 : o.unstable_animateEnter) === !0,
                                        unstable_animateExit: (l == null || (i = l.baseModalProps) == null ? void 0 : i.unstable_animateExit) === !0
                                    };
                                return s ? n.slice(0, n.length - 1).concat(u) : n.concat(u)
                            })
                        };
                    (l == null || (s = l.baseModalProps) == null ? void 0 : s.unstable_animateEnter) === !0 ? d(function() {
                        m(r("CometDialogTransitionTypes").Enter), h()
                    }) : h(), n("cr:945") && n("cr:945").logOpen(_, f)
                }, void 0, void 0, _)
            }, [c, s]),
            C = f(a);
        _(function() {
            C.current = a
        }, [a]);
        var b = r("useIsMountedRef")(),
            v = p(function(e, t) {
                b.current && (i(function(t) {
                    var n = t.indexOf(e);
                    return n < 0 ? t : t.slice(0, n)
                }), e.onClose && e.onClose.apply(e, t), n("cr:945") && n("cr:945").logClose(e.tracePolicy, e.interactionUUID))
            }, [b]),
            S = u.jsxs(u.Fragment, {
                children: [e.children, a.map(function(e, t) {
                    return u.jsx(h, {
                        dialogConfig: e,
                        dialogConfigsRef: C,
                        removeDialogConfig: v
                    }, t)
                })]
            });
        return u.jsx(r("CometDialogContext").Provider, {
            value: y,
            children: S
        })
    }
    y.displayName = y.name + " [from " + i.id + "]", l.default = y
}), 226)