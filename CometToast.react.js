__d("CometToast.react", ["fbt", "BaseToast.react", "CometPressable.react", "FBNucleusCrossFilled12Icon.react", "FDSCircleButton.react", "FDSText.react", "XPlatReactEnvironment", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e = ["action", "href", "icon", "impressionLoggingRef", "message", "onDismiss", "target", "testid", "truncateText", "useVerticalLayout", "withoutCloseButton"],
        u, c = u || (u = o("react")),
        d = u.useMemo,
        m = {
            pressable: {
                alignItems: "x6s0dn4",
                display: "x78zum5",
                flexDirection: "x1q0g3np",
                width: "xh8yej3",
                $$css: !0
            }
        };

    function p(t) {
        var n = t.action,
            a = t.href,
            i = t.icon,
            l = t.impressionLoggingRef,
            u = t.message,
            p = t.onDismiss,
            _ = t.target,
            f = t.testid,
            g = f === void 0 ? "Toast" : f,
            h = t.truncateText,
            y = h === void 0 ? !0 : h,
            C = t.useVerticalLayout,
            b = C === void 0 ? !1 : C,
            v = t.withoutCloseButton,
            S = v === void 0 ? !1 : v,
            R = babelHelpers.objectWithoutPropertiesLoose(t, e),
            L = d(function() {
                return a != null ? {
                    target: _,
                    url: a
                } : void 0
            }, [a, _]);
        return c.jsx(r("BaseToast.react"), {
            action: n != null ? {
                label: n.label,
                labelRenderer: function(t) {
                    return c.jsx(r("FDSText.react"), {
                        color: "blueLink",
                        numberOfLines: 1,
                        type: o("XPlatReactEnvironment").isWeb() ? "bodyLink3" : "body3",
                        children: t
                    })
                },
                onPress: n.onPress,
                testid: n.testid
            } : void 0,
            addOnStart: i,
            closeButton: S !== !0 && c.jsx(r("FDSCircleButton.react"), {
                "aria-label": s._( /*BTDS*/ "Close"),
                icon: r("FBNucleusCrossFilled12Icon.react"),
                onPress: p,
                size: 24,
                testid: void 0
            }),
            linkWrapper: R.onPress != null || L != null ? function(e) {
                return c.jsx(r("CometPressable.react"), babelHelpers.extends({}, R, {
                    expanding: !0,
                    linkProps: L,
                    xstyle: m.pressable,
                    children: e
                }))
            } : void 0,
            message: function(t) {
                var e = t.toastMessageId;
                return c.jsx(r("FDSText.react"), {
                    color: "primary",
                    id: e,
                    numberOfLines: y ? 4 : void 0,
                    type: "body3",
                    children: u
                })
            },
            onDismiss: p,
            testid: void 0,
            toastRef: l,
            useVerticalLayout: b
        })
    }
    p.displayName = p.name + " [from " + i.id + "]", l.default = p
}), 226)