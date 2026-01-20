__d("CometPushView.react", ["BaseCometModal.react", "BaseViewportMarginsAddonContextProvider.react", "CometBackOnEsc.react", "CometPushViewNavigationButton.react", "gkx", "react", "stylex"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = 60,
        d = {
            pushViewBackgroundWash: {
                backgroundColor: "x443n21",
                $$css: !0
            },
            view: {
                display: "x78zum5",
                flexDirection: "xdt5ytf",
                minHeight: "xg6iff7",
                position: "x1n2onr6",
                zIndex: "x1ja2u2z",
                $$css: !0
            },
            viewDvh: {
                display: "x78zum5",
                flexDirection: "xdt5ytf",
                height: "x1gvbg2u",
                minHeight: "x1wjobn4",
                position: "x1n2onr6",
                $$css: !0
            },
            viewWithTabBar: {
                minHeight: "xat3117",
                top: "xxzkxad",
                $$css: !0
            },
            viewWithTabBarDvh: {
                minHeight: "xpvvgw5",
                top: "xxzkxad",
                $$css: !0
            }
        };

    function m(t) {
        var n = t.background,
            o = n === void 0 ? "web-wash" : n,
            a = t.children,
            i = t.contextKey,
            l = t.forceTransparentOverlay,
            s = l === void 0 ? !1 : l,
            m = t.hasTabBar,
            p = m === void 0 ? !1 : m,
            _ = t.hidden,
            f = _ === void 0 ? !1 : _,
            g = t.interactionDesc,
            h = t.interactionUUID,
            y = t.isDialog,
            C = y === void 0 ? !1 : y,
            b = t.isHiddenSubtreeContextHidden,
            v = b === void 0 ? !1 : b,
            S = t.label,
            R = t.shouldUseCloseButton,
            L = R === void 0 ? !1 : R,
            E = t.topNavigationComponent,
            k = E === void 0 ? r("CometPushViewNavigationButton.react") : E,
            I = k,
            T = r("gkx")("10057"),
            D = C ? u.jsx("div", babelHelpers.extends({
                "aria-label": S,
                className: "x78zum5 xdt5ytf x1iyjqo2",
                "data-testid": void 0
            }, L ? {
                role: "dialog"
            } : {}, {
                children: a
            })) : u.jsxs(u.Fragment, {
                children: [o === "web-wash" && u.jsx("div", {
                    className: "x443n21 x1ey2m1c xtijo5x x1o0tod xixxii4 x13vifvy"
                }), u.jsx("div", babelHelpers.extends({
                    "aria-label": S,
                    className: (e || (e = r("stylex")))(T ? d.viewDvh : d.view, o === "web-wash" && d.pushViewBackgroundWash, p && (T ? d.viewWithTabBarDvh : d.viewWithTabBar)),
                    "data-testid": void 0
                }, L ? {
                    role: "dialog"
                } : {}, {
                    children: u.jsxs(r("BaseViewportMarginsAddonContextProvider.react"), {
                        addon: p ? c : 0,
                        children: [u.jsx(I, {
                            navigationType: L === !0 ? "CLOSE" : "BACK"
                        }), a]
                    })
                }))]
            });
        return u.jsxs(r("BaseCometModal.react"), {
            contextKey: i,
            hidden: f,
            interactionDesc: g,
            interactionUUID: h,
            isHiddenSubtreeContextHidden: v,
            isOverlayTransparent: s || !(o === "web-wash" || C),
            noPortal: !0,
            stackingBehavior: "above-everything",
            children: [L ? u.jsx(r("CometBackOnEsc.react"), {
                closeOnEsc: !0
            }) : null, D]
        })
    }
    m.displayName = m.name + " [from " + i.id + "]", l.default = m
}), 98)