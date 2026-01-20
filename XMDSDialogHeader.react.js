__d("XMDSDialogHeader.react", ["fbt", "Locale", "MetaBrandCaretLeftOutline24Icon.react", "MetaBrandCaretRightOutline24Icon.react", "MetaBrandXFilled24Icon.react", "XMDSDialogHeaderContainer.react", "XMDSDialogMetaLockupHeading.react", "XMDSDialogTitle.react", "XMDSIcon.react", "XMDSIconButton.react", "XMDSText.react", "emptyFunction", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = o("Locale").isRTL();

    function d(e) {
        var t = e.addOnEnd,
            n = e.backTestID,
            o = n === void 0 ? "back-button" : n,
            a = e.closeTestID,
            i = a === void 0 ? "close-button" : a,
            l = e.disabled,
            d = l === void 0 ? !1 : l,
            m = e.onBack,
            p = m === void 0 ? r("emptyFunction") : m,
            _ = e.onClose,
            f = _ === void 0 ? r("emptyFunction") : _,
            g = e.title,
            h = e.titleHidden,
            y = h === void 0 ? !1 : h,
            C = e.withBackButton,
            b = C === void 0 ? !1 : C,
            v = e.withCloseButton,
            S = v === void 0 ? !0 : v,
            R = e.withCompanyLogo,
            L = R === void 0 ? !1 : R,
            E = !!g,
            k = s.isFbtInstance(g) || typeof g == "string",
            I = E ? u.jsx("div", babelHelpers.extends({}, {
                0: {},
                1: {
                    className: "xzpqnlu x1hyvwdk xjm9jq1 x6ikm8r x10wlt62 x10l6tqk x1i1rx1s"
                }
            } [!!y << 0], {
                children: u.jsx(r("XMDSDialogTitle.react"), {
                    children: k ? u.jsx(r("XMDSText.react"), {
                        isSemanticHeading: !0,
                        textStyle: "headline3",
                        children: g != null ? g : null
                    }) : g != null ? g : null
                })
            })) : null,
            T = u.jsx("div", {
                className: "x1vqgdyp x100vrsf"
            }),
            D = S && !L ? T : null,
            x = t != null ? T : null,
            $ = b || L ? T : null,
            P = L ? T : null;
        return u.jsxs(r("XMDSDialogHeaderContainer.react"), {
            children: [u.jsxs("div", {
                className: "x78zum5 x13fj5qh x1xegmmw",
                children: [L ? u.jsx(r("XMDSDialogMetaLockupHeading.react"), {}) : b ? u.jsx(r("XMDSIconButton.react"), {
                    "aria-label": s._( /*BTDS*/ "Back"),
                    disabled: d,
                    onPress: p,
                    testid: void 0,
                    children: u.jsx(r("XMDSIcon.react"), {
                        color: "primary",
                        icon: r(c ? "MetaBrandCaretRightOutline24Icon.react" : "MetaBrandCaretLeftOutline24Icon.react"),
                        size: 24
                    })
                }) : D, x]
            }), u.jsx("div", {
                className: "x78zum5 x1iyjqo2 xl56j7k",
                children: I
            }), u.jsxs("div", {
                className: "x78zum5 x13fj5qh x1xegmmw",
                children: [t != null ? t : P, S ? u.jsx(r("XMDSIconButton.react"), {
                    "aria-label": s._( /*BTDS*/ "Close"),
                    disabled: d,
                    onPress: f,
                    testid: void 0,
                    children: u.jsx(r("XMDSIcon.react"), {
                        color: "primary",
                        icon: r("MetaBrandXFilled24Icon.react"),
                        size: 24
                    })
                }) : $]
            })]
        })
    }
    d.displayName = d.name + " [from " + i.id + "]", l.default = d
}), 226)