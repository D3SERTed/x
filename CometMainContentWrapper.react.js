__d("CometMainContentWrapper.react", ["BaseDocumentScrollView.react", "BaseViewportMarginsContext", "CometAppNavigationConstants", "CometContextualLayerAnchorRoot.react", "CometPlaceholder.react", "CometRootContainer.react", "CometRouterUIComponentContext", "CometSSRRenderingStateHooks", "gkx", "react", "stylex"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["children", "headerHeight", "shouldRenderTopNav", "shouldUseDvhMinHeight", "shouldRenderContextualLayerAnchor", "disableScrollResetForSSRHydration"],
        s, u, c = u || (u = o("react")),
        d = u,
        m = d.useContext,
        p = d.useMemo,
        _ = {
            base: {
                display: "x78zum5",
                flexDirection: "xdt5ytf",
                position: "x1n2onr6",
                $$css: !0
            },
            innerHiddenTopNav: {
                minHeight: "xg6iff7",
                top: "x13vifvy",
                $$css: !0
            },
            innerHiddenTopNavDvh: {
                "@supports (min-height: 100dvh)_minHeight": "xippug5",
                $$css: !0
            },
            innerHiddenTopNavDvhTest: {
                minHeight: "x1wjobn4",
                top: "x13vifvy",
                $$css: !0
            },
            innerWithTopNav: {
                minHeight: "xat3117",
                top: "xxzkxad",
                $$css: !0
            },
            innerWithTopNavDvh: {
                "@supports (min-height: 100dvh)_minHeight": "x4m6w61",
                $$css: !0
            },
            innerWithTopNavDvhTest: {
                minHeight: "xpvvgw5",
                top: "xxzkxad",
                $$css: !0
            }
        };

    function f(t) {
        var n = t.children,
            a = t.headerHeight,
            l = a === void 0 ? o("CometAppNavigationConstants").HEADER_HEIGHT : a,
            u = t.shouldRenderTopNav,
            d = u === void 0 ? !0 : u,
            f = t.shouldUseDvhMinHeight,
            g = f === void 0 ? !1 : f,
            h = t.shouldRenderContextualLayerAnchor,
            y = h === void 0 ? !0 : h,
            C = t.disableScrollResetForSSRHydration,
            b = C === void 0 ? !1 : C,
            v = babelHelpers.objectWithoutPropertiesLoose(t, e),
            S = o("CometSSRRenderingStateHooks").useIsServerRenderingOrHydrating(),
            R = S ? !b : !0,
            L = m(r("CometRouterUIComponentContext")),
            E = L.FallbackRoot,
            k = p(function() {
                return {
                    bottom: 0,
                    left: 0,
                    right: 0,
                    top: d ? l : 0
                }
            }, [l, d]),
            I = [r("gkx")("19301") ? d ? _.innerWithTopNavDvhTest : _.innerHiddenTopNavDvhTest : d ? _.innerWithTopNav : _.innerHiddenTopNav, g ? d ? _.innerWithTopNavDvh : _.innerHiddenTopNavDvh : void 0],
            T = c.jsx(r("CometPlaceholder.react"), {
                fallback: E ? c.jsx(E, {}) : c.jsx("div", {}),
                name: i.id,
                children: n
            });
        return c.jsx(r("BaseDocumentScrollView.react"), babelHelpers.extends({}, v, {
            resetScrollOnMount: R,
            children: c.jsx(r("CometRootContainer.react"), {
                children: c.jsx(r("BaseViewportMarginsContext").Provider, {
                    value: k,
                    children: c.jsx("div", babelHelpers.extends({}, (s || (s = r("stylex"))).props(_.base, I), {
                        children: y ? c.jsx(r("CometContextualLayerAnchorRoot.react"), {
                            children: T
                        }) : T
                    }))
                })
            })
        }))
    }
    f.displayName = f.name + " [from " + i.id + "]", l.default = f
}), 98)