__d("MDSTextImpl.react", ["BaseHeading.react", "BaseText.react", "BaseTextContext", "CometDensityModeContext", "JSResourceForInteraction", "MDSTextConfig", "react", "useXPlatReactTranslationKeyForTextParent", "xplatToDOMRef"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useContext,
        d = u.useMemo,
        m = r("JSResourceForInteraction")("MDSTooltipImpl.react").__setRef("MDSTextImpl.react"),
        p = o("BaseText.react").createBaseTextComponent(r("MDSTextConfig"), m),
        _ = {
            heading: {
                maxWidth: "x193iq5w",
                minWidth: "xeuugli",
                $$css: !0
            },
            text: {
                whiteSpace: "xq9mrsl",
                $$css: !0
            }
        },
        f = {
            disabled: "disabledButton",
            highlight: "primaryDeemphasizedButton",
            secondary: "secondaryButton",
            white: "primaryButton"
        };

    function g(e, t) {
        var n;
        return t && (n = f[e]) != null ? n : e
    }
    var h = ["entityHeaderMeta1", "entityHeaderMeta2", "meta1", "meta2", "meta3", "meta4"];

    function y(e) {
        var t = e.ref,
            n = e.align,
            a = n === void 0 ? "auto" : n,
            i = e.children,
            l = e.color,
            u = e.dir,
            m = u === void 0 ? "auto" : u,
            f = e.id,
            y = e.isPrimaryHeading,
            C = y === void 0 ? !1 : y,
            b = e.isSemanticHeading,
            v = b === void 0 ? !1 : b,
            S = e.numberOfLines,
            R = e.showTruncationTooltip,
            L = R === void 0 ? !0 : R,
            E = e.testid,
            k = e.truncationTooltip,
            I = e.type,
            T = d(function() {
                return h.includes(I) ? "secondary" : "primary"
            }, [I]),
            D = g(l != null ? l : T, I === "button1" || I === "button2"),
            x = r("useXPlatReactTranslationKeyForTextParent")(),
            $ = o("BaseTextContext").useBaseTextContext(),
            P = c(r("CometDensityModeContext")),
            N = P[0],
            M = ($ == null ? void 0 : $.nested) === !0,
            w = s.jsx(p, {
                alignment: a != null ? a : void 0,
                colorName: D,
                dir: M ? void 0 : m,
                id: f,
                isDenseModeEnabled: N,
                lines: S || 0,
                ref: o("xplatToDOMRef").xplatToDOMRef(t),
                styleName: I,
                testid: void 0,
                truncationTooltip: L ? {
                    tooltip: k != null ? k : i
                } : void 0,
                xstyle: _.text,
                children: i
            }, x);
        return v || C ? s.jsx(r("BaseHeading.react"), {
            isPrimaryHeading: C,
            xstyle: _.heading,
            children: w
        }) : w
    }
    y.displayName = y.name + " [from " + i.id + "]", y.displayName = "MDSText", l.default = y
}), 98)