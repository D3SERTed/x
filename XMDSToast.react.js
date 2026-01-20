__d("XMDSToast.react", ["fbt", "BaseToast.react", "CDSThemeConfig", "CometThemeInfraUtils", "MetaBrandXFilled24Icon.react", "XMDSIcon.react", "XMDSIconButton.react", "XMDSText.react", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = {
            header: {
                marginBottom: "x1e56ztr",
                $$css: !0
            },
            link: {
                paddingTop: "x1iorvi4",
                paddingBottom: "xjkvuk6",
                wordBreak: "xdnwjd9",
                $$css: !0
            }
        },
        d = {
            margin20: {
                marginBottom: "xieb3on",
                $$css: !0
            },
            margin32: {
                marginBottom: "x1iymm2a",
                $$css: !0
            },
            margin48: {
                marginBottom: "x13ihpsm",
                $$css: !0
            },
            margin64: {
                marginBottom: "x16bybu0",
                $$css: !0
            }
        },
        m = {
            20: d.margin20,
            32: d.margin32,
            48: d.margin48,
            64: d.margin64
        };

    function p(e) {
        var t = e.action,
            n = e.addOnStart,
            a = e.density,
            i = e.header,
            l = e.message,
            d = e.offsetFooter,
            p = e.onDismiss,
            _ = e.ref,
            f = e.size,
            g = f === void 0 ? "full-width" : f,
            h = e.testid,
            y = e.withoutCloseButton,
            C = y === void 0 ? !1 : y;
        return u.jsx(r("BaseToast.react"), {
            action: t != null ? {
                label: t.label,
                labelRenderer: function(t) {
                    return u.jsx(r("XMDSText.react"), {
                        color: "toastTextLink",
                        textStyle: "body",
                        xstyle: c.link,
                        children: t
                    })
                },
                onPress: function(n) {
                    t.onPress(n, t.dismissToastOnPress === !0 ? p : function() {})
                },
                testid: t.testid
            } : void 0,
            addOnStart: n,
            closeButton: !C && u.jsx(r("XMDSIconButton.react"), {
                "aria-label": s._( /*BTDS*/ "Close"),
                onPress: p,
                children: u.jsx(r("XMDSIcon.react"), {
                    color: "toast-DO_NOT_USE_WILL_BE_DELETED_WITHOUT_NOTICE",
                    icon: r("MetaBrandXFilled24Icon.react"),
                    size: 24
                })
            }),
            density: a,
            message: function(t) {
                var e = t.toastMessageId;
                return u.jsxs("div", {
                    className: "x78zum5 xdt5ytf",
                    id: e,
                    children: [i != null && u.jsx(r("XMDSText.react"), {
                        color: "toastText_DO_NOT_USE_WILL_BE_DELETED_WITHOUT_NOTICE",
                        textStyle: "bodyEmphasized",
                        xstyle: c.header,
                        children: i
                    }), u.jsx(r("XMDSText.react"), {
                        color: "toastText_DO_NOT_USE_WILL_BE_DELETED_WITHOUT_NOTICE",
                        textStyle: "body",
                        children: l
                    })]
                })
            },
            offsetStyles: d && m[d],
            onDismiss: p,
            size: g,
            testid: void 0,
            themeConfigOverride: o("CometThemeInfraUtils").enableCometThemeInfraThemeInXMDSComponents() ? void 0 : r("CDSThemeConfig"),
            toastRef: _
        })
    }
    p.displayName = p.name + " [from " + i.id + "]", l.default = p
}), 226)