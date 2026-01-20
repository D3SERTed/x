__d("BaseCometModal.react", ["BaseContextualLayerAnchorRoot.react", "BaseDocumentScrollView.react", "BaseHeadingContext", "BasePortal.react", "BaseThemeProvider.react", "CometDialogTransitionTypes", "CometHeroInteractionContextPassthrough.react", "CometHeroInteractionWithDiv.react", "CometLayerKeyCommandWrapper.react", "CometVisualCompletionAttributes", "FocusRegion.react", "HiddenSubtreeContext", "cr:1024", "cr:1829844", "focusScopeQueries", "getGeoAndCometModalCompatible", "react", "stylex", "useCometVisualChangeTracker", "useStable"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = s,
        d = c.unstable_ViewTransition,
        m = c.useContext,
        p = {
            content: {
                display: "x78zum5",
                flexDirection: "xdt5ytf",
                minHeight: "xg6iff7 xippug5",
                position: "x1n2onr6",
                $$css: !0
            },
            hidden: {
                visibility: "xlshs6z",
                $$css: !0
            },
            mask: {
                bottom: "x1ey2m1c",
                insetInlineEnd: "xtijo5x",
                insetInlineStart: "x1o0tod",
                position: "xixxii4",
                top: "x13vifvy",
                $$css: !0
            },
            maskOverlay: {
                backgroundColor: "x1h0vfkc",
                $$css: !0
            },
            root: {
                position: "x1n2onr6",
                $$css: !0
            },
            rootStatic: {
                position: "x1uhb9sk",
                $$css: !0
            }
        },
        _ = {
            "above-everything": {
                zIndex: "x1vjfegm",
                $$css: !0
            },
            "above-nav": {
                zIndex: "xzkaem6",
                $$css: !0
            },
            normal: {
                zIndex: "x1ja2u2z",
                $$css: !0
            }
        };

    function f(t) {
        var a, i, l = t.backdropXStyle,
            s = t.blockKeyCommands,
            c = s === void 0 ? !1 : s,
            f = t.children,
            g = t.contextKey,
            h = t.disableGeoToCometModalsCompatibility_DO_NOT_USE,
            y = h === void 0 ? !1 : h,
            C = t.hidden,
            b = C === void 0 ? !1 : C,
            v = t.ignoreVC,
            S = v === void 0 ? !1 : v,
            R = t.interactionDesc,
            L = t.interactionUUID,
            E = t.isHiddenSubtreeContextHidden,
            k = E === void 0 ? !1 : E,
            I = t.isOverlayTransparent,
            T = I === void 0 ? !1 : I,
            D = t.noPortal,
            x = D === void 0 ? !1 : D,
            $ = t.stackingBehavior,
            P = $ === void 0 ? "auto" : $,
            N = t.unstable_animateEnter,
            M = N === void 0 ? !1 : N,
            w = t.unstable_animateExit,
            A = w === void 0 ? !1 : w,
            F = m(r("HiddenSubtreeContext")),
            O = F.hidden,
            B = r("useStable")(function() {
                return L !== void 0
            }),
            W = r("useCometVisualChangeTracker")(),
            q = u.jsxs(u.Fragment, {
                children: [u.jsx("div", babelHelpers.extends({}, (e || (e = r("stylex"))).props(p.mask, !T && p.maskOverlay, l))), u.jsx(r("BaseContextualLayerAnchorRoot.react"), {
                    children: u.jsx(o("FocusRegion.react").FocusRegion, {
                        autoFocusQuery: o("focusScopeQueries").headerFirstTabbableSecondScopeQuery,
                        autoRestoreFocus: !0,
                        containFocusQuery: o("focusScopeQueries").tabbableScopeQuery,
                        recoverFocusQuery: o("focusScopeQueries").headerFirstTabbableSecondScopeQuery,
                        children: c ? f : u.jsx(r("CometLayerKeyCommandWrapper.react"), {
                            debugName: "modal layer",
                            children: f
                        })
                    })
                })]
            });
        n("cr:1829844") != null && (q = u.jsx(n("cr:1829844"), {
            name: "modal",
            children: q
        }));
        var U = O ? "normal" : P,
            V = [U === "auto" ? p.rootStatic : p.root, b && p.hidden, U !== "auto" && (n("cr:1024") != null && !y && r("getGeoAndCometModalCompatible")() ? n("cr:1024")[U] : _[U])],
            H = u.jsx(r("BaseDocumentScrollView.react"), {
                contextKey: g,
                hiddenWhenDetached: b,
                isHiddenSubtreeContextHidden: k,
                children: u.jsx(r("BaseHeadingContext").Provider, {
                    value: 1,
                    children: B ? u.jsx(r("CometHeroInteractionContextPassthrough.react"), {
                        clear: !0,
                        children: u.jsx(r("CometHeroInteractionWithDiv.react"), {
                            interactionDesc: R,
                            interactionUUID: L,
                            ref: W,
                            xstyle: p.content,
                            children: q
                        })
                    }) : u.jsx("div", {
                        className: "x78zum5 xdt5ytf xg6iff7 xippug5 x1n2onr6",
                        ref: W,
                        children: q
                    })
                })
            });
        return x ? u.jsx(r("BaseThemeProvider.react"), {
            children: function(n, o) {
                return u.jsx("div", {
                    className: (e || (e = r("stylex")))(n, V),
                    style: o,
                    children: H
                })
            }
        }) : M || A ? u.jsx(d, {
            enter: "none",
            exit: (a = {}, a[r("CometDialogTransitionTypes").Exit] = "root", a.default = "none", a),
            update: (i = {}, i[r("CometDialogTransitionTypes").Enter] = "root", i.default = "none", i),
            children: u.jsx(r("BasePortal.react"), babelHelpers.extends({
                hidden: O,
                xstyle: V
            }, S ? r("CometVisualCompletionAttributes").IGNORE : {}, {
                children: H
            }))
        }) : u.jsx(r("BasePortal.react"), babelHelpers.extends({
            hidden: O,
            xstyle: V
        }, S ? r("CometVisualCompletionAttributes").IGNORE : {}, {
            children: H
        }))
    }
    f.displayName = f.name + " [from " + i.id + "]", l.default = f
}), 98)