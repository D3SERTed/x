__d("WebBloksPrivacyConsentUtils", ["IGCoreModal.react", "WebBloksScreen", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e, t, n, a, i) {
        if (i === void 0 && (i = !1), !!t) {
            var l = n == null ? void 0 : n.getExpression("handle_outside_tap_dismiss_action"),
                u = l != null ? function() {
                    e.executeCatch(l.getValue(), []), e.objectSet.navigationManager.pop()
                } : void 0,
                c = i !== !0,
                d = {
                    isModal: !0,
                    outerScreenComponent: function(t) {
                        return s.jsx(r("IGCoreModal.react"), {
                            disablePopInAnimation: !0,
                            fixedHeight: c,
                            fixedWidth: c,
                            isCriticalToPrivacyControls: !0,
                            isMobileFullScreen: a,
                            onClose: u,
                            size: "large",
                            children: s.jsx("div", babelHelpers.extends({}, {
                                0: {
                                    className: "xjp7ctv"
                                },
                                1: {
                                    className: "xjp7ctv xir0mxb x19osjzx"
                                }
                            } [!!a << 0], {
                                children: t
                            }))
                        })
                    }
                };
            e.objectSet.navigationManager.push(o("WebBloksScreen").WebBloksScreen.fromBloksParseResult(e.objectSet, t, d))
        }
    }
    l.openDialogOrScreen = u
}), 98)