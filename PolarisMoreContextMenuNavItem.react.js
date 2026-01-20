__d("PolarisMoreContextMenuNavItem.react", ["IGDSEntryPointPopoverTrigger.react", "IGDSMenuPanoFilledIcon.react", "IGDSMenuPanoOutlineIcon.react", "PolarisConfig", "PolarisCreatorMarketplaceEntryPointLogger", "PolarisLoggingOutDialog.react", "PolarisLogoutActions", "PolarisLogoutModal.react", "PolarisMenuQEHelpers", "PolarisMoreContextMenuRoot.entrypoint", "PolarisNavigationActionConstants", "PolarisNavigationItem.react", "PolarisNavigationLayoutContext", "PolarisNavigationStrings", "PolarisNotificationsNavItemBadge.react", "PolarisReactRedux.react", "cr:9743", "react", "useEmptyFunction", "usePrevious"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = s,
        d = c.useEffect,
        m = c.useLayoutEffect,
        p = c.useRef,
        _ = c.useState,
        f = (e = n("cr:9743")) != null ? e : r("useEmptyFunction"),
        g = "desktop_nav_menu";

    function h(e) {
        var t = e.onMenuStateChange,
            n = e.productAttribution,
            a = e.size,
            i = _(!1),
            l = i[0],
            s = i[1],
            c = r(l ? "IGDSMenuPanoFilledIcon.react" : "IGDSMenuPanoOutlineIcon.react"),
            h = o("PolarisNavigationLayoutContext").usePolarisNavigationLayoutContext(),
            y = h.showLabels,
            C = p(null),
            b = r("usePrevious")(y);
        m(function() {
            if (b !== y && C.current != null) {
                var e;
                (e = C.current) == null || e.hide()
            }
        }, [b, y]);
        var v = _(!1),
            S = v[0],
            R = v[1],
            L = _(!1),
            E = L[0],
            k = L[1],
            I = o("PolarisReactRedux.react").useDispatch(),
            T = function() {
                R(!0), k(!1), I(o("PolarisLogoutActions").logout({
                    source: g,
                    viewerId: o("PolarisConfig").getViewerId()
                }))
            },
            D = o("PolarisMenuQEHelpers").shouldShowMBSLeftNavEntryPoint(),
            x = f();
        d(function() {
            o("PolarisCreatorMarketplaceEntryPointLogger").logCreatorMarketplaceEntrypointMoreMenuEvent(o("PolarisCreatorMarketplaceEntryPointLogger").IG_WEB_CREATOR_MARKETPLACE_ENTRYPOINT_MORE_IMPRESSION, x)
        }, []);
        var $ = u.jsx(c, {
            alt: o("PolarisNavigationStrings").SETTINGS_TEXT,
            size: a
        });
        return u.jsxs(u.Fragment, {
            children: [u.jsx(r("IGDSEntryPointPopoverTrigger.react"), {
                align: y ? "start" : "end",
                disableAutoFlip: !0,
                entryPointParams: {
                    routeParams: {},
                    routeProps: {}
                },
                imperativeRef: C,
                onVisibilityChange: function(n) {
                    n && o("PolarisCreatorMarketplaceEntryPointLogger").logCreatorMarketplaceEntrypointMoreMenuEvent(o("PolarisCreatorMarketplaceEntryPointLogger").IG_WEB_CREATOR_MARKETPLACE_ENTRYPOINT_MORE_CLICK, x), s(n), t == null || t(n)
                },
                otherProps: {
                    creatorMarketplaceEntrypointData: x,
                    setShowLoggingOutDialog: R,
                    setShowLogoutConfirmation: k,
                    showMBSLeftNavEntryPoint: D
                },
                popoverEntryPoint: r("PolarisMoreContextMenuRoot.entrypoint"),
                position: y ? "above" : "end",
                preloadTrigger: "tooltip",
                children: function(t, a, i, s, c, d) {
                    return u.jsx(r("PolarisNavigationItem.react"), {
                        actionName: "userMenuMoreClick",
                        badge: x != null && x.shouldShowBadge ? u.jsx(r("PolarisNotificationsNavItemBadge.react"), {}) : void 0,
                        "data-testid": void 0,
                        icon: $,
                        isActive: l,
                        label: o("PolarisNavigationStrings").MORE_TEXT,
                        onClick: a,
                        onHoverEnd: c,
                        onHoverStart: s,
                        onPressStart: d,
                        productAttribution: n,
                        ref: t,
                        section: o("PolarisNavigationActionConstants").NAVIGATION_SECTION_MORE
                    })
                }
            }), S && u.jsx(r("PolarisLoggingOutDialog.react"), {}), E && u.jsx(r("PolarisLogoutModal.react"), {
                onCloseConfirm: T,
                onCloseModal: function() {
                    return k(!1)
                }
            })]
        })
    }
    h.displayName = h.name + " [from " + i.id + "]", l.default = h
}), 98)