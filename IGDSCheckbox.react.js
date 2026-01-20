__d("IGDSCheckbox.react", ["BaseStyledCheckbox.react", "CometPressable.react", "IGDSCheckFilledIcon.react", "IGDSTextVariants.react", "PolarisGenericStrings", "react", "react-compiler-runtime", "stylex", "useCometPressableEventHandlers"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = {
            text: {
                flexBasis: "x1r8uery",
                flexGrow: "x1iyjqo2",
                marginInlineStart: "x13fj5qh",
                minWidth: "xeuugli",
                $$css: !0
            }
        };

    function d(e) {
        var t, n = o("react-compiler-runtime").c(38),
            a = e["aria-label"],
            i = e["aria-labelledby"],
            l = e.checkboxShape,
            s = e.children,
            d = e["data-testid"],
            m = e.isChecked,
            _ = e.isDashed,
            f = e.isDisabled,
            g = e.label,
            h = e.name,
            y = e.onChange,
            C = e.size,
            b = e.tabIndex,
            v = e.zeroPadding,
            S = l === void 0 ? "square" : l,
            R = _ === void 0 ? !1 : _,
            L = f === void 0 ? !1 : f,
            E = C === void 0 ? 24 : C,
            k = v === void 0 ? !1 : v,
            I;
        n[0] !== L ? (I = {
            disabled: L
        }, n[0] = L, n[1] = I) : I = n[1];
        var T = r("useCometPressableEventHandlers")(I),
            D = T[0],
            x = T[3],
            $ = m ? o("PolarisGenericStrings").CHECKMARK_FILLED_ICON_ALT : o("PolarisGenericStrings").CHECKMARK_OUTLINE_ICON_ALT,
            P;
        n[2] !== k ? (P = {
            0: "x6s0dn4 x78zum5 x1n2onr6 xggy1nq",
            1: "x6s0dn4 x78zum5 x1n2onr6 xggy1nq x1y1aw1k xwib8y2"
        } [(k === !1) << 0], n[2] = k, n[3] = P) : P = n[3];
        var N = h != null ? h : "checkbox",
            M = i != null ? void 0 : (t = a != null ? a : g) != null ? t : $,
            w;
        n[4] !== S || n[5] !== R || n[6] !== L || n[7] !== E ? (w = u.jsx(p, {
            checkboxShape: S,
            isChecked: !0,
            isDashed: R,
            isDisabled: L,
            size: E
        }), n[4] = S, n[5] = R, n[6] = L, n[7] = E, n[8] = w) : w = n[8];
        var A = h != null ? h : "checkbox",
            F;
        n[9] !== S || n[10] !== R || n[11] !== L || n[12] !== E ? (F = u.jsx(p, {
            checkboxShape: S,
            isChecked: !1,
            isDashed: R,
            isDisabled: L,
            size: E
        }), n[9] = S, n[10] = R, n[11] = L, n[12] = E, n[13] = F) : F = n[13];
        var O;
        n[14] !== i || n[15] !== d || n[16] !== m || n[17] !== L || n[18] !== y || n[19] !== w || n[20] !== A || n[21] !== F || n[22] !== M || n[23] !== b ? (O = u.jsx(r("BaseStyledCheckbox.react"), {
            "aria-label": M,
            "aria-labelledby": i,
            checked: m,
            checkedIcon: w,
            disabled: L,
            name: A,
            onChange: y,
            suppressFocusRing: !1,
            tabIndex: b,
            testid: void 0,
            uncheckedIcon: F,
            value: m
        }), n[14] = i, n[15] = d, n[16] = m, n[17] = L, n[18] = y, n[19] = w, n[20] = A, n[21] = F, n[22] = M, n[23] = b, n[24] = O) : O = n[24];
        var B;
        n[25] !== g ? (B = g != null && g !== "" && u.jsx("div", {
            className: "x1r8uery x1iyjqo2 x13fj5qh xeuugli",
            children: u.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
                textAlign: "start",
                children: g
            })
        }), n[25] = g, n[26] = B) : B = n[26];
        var W;
        n[27] !== s || n[28] !== y ? (W = s != null && u.jsx(r("CometPressable.react"), {
            onPress: y,
            overlayDisabled: !0,
            xstyle: c.text,
            children: s
        }), n[27] = s, n[28] = y, n[29] = W) : W = n[29];
        var q;
        return n[30] !== x || n[31] !== D || n[32] !== O || n[33] !== B || n[34] !== W || n[35] !== P || n[36] !== N ? (q = u.jsxs("label", babelHelpers.extends({
            className: P
        }, x, {
            htmlFor: N,
            ref: D,
            children: [O, B, W]
        })), n[30] = x, n[31] = D, n[32] = O, n[33] = B, n[34] = W, n[35] = P, n[36] = N, n[37] = q) : q = n[37], q
    }
    var m = {
        box: {
            alignItems: "x6s0dn4",
            borderStartStartRadius: "xr9e8f9",
            borderStartEndRadius: "x1e4oeot",
            borderEndEndRadius: "x1ui04y5",
            borderEndStartRadius: "x6en5u8",
            boxSizing: "x9f619",
            display: "x78zum5",
            justifyContent: "xl56j7k",
            $$css: !0
        },
        boxHeight16: {
            height: "xlup9mm",
            width: "x1kky2od",
            $$css: !0
        },
        boxHeight24: {
            height: "xxk0z11",
            width: "xvy4d1p",
            $$css: !0
        },
        boxIsChecked: {
            backgroundColor: "x15c3nr2",
            $$css: !0
        },
        boxIsDashed: {
            borderTopStyle: "xlya59e",
            borderInlineEndStyle: "xwy3id5",
            borderBottomStyle: "xpvcztv",
            borderInlineStartStyle: "x11nt7xy",
            $$css: !0
        },
        boxIsDisabledOff: {
            backgroundColor: null,
            borderTopColor: "xp7kkzq",
            borderInlineEndColor: "xg2x9yw",
            borderBottomColor: "x1t79mt2",
            borderInlineStartColor: "xr7j8pl",
            borderTopStyle: "x13fuv20",
            borderInlineEndStyle: "x18b5jzi",
            borderBottomStyle: "x1q0q8m5",
            borderInlineStartStyle: "x1t7ytsu",
            borderTopWidth: "x178xt8z",
            borderInlineEndWidth: "x1lun4ml",
            borderBottomWidth: "xso031l",
            borderInlineStartWidth: "xpilrb4",
            $$css: !0
        },
        boxIsDisabledOn: {
            backgroundColor: "xg0fgvc",
            $$css: !0
        },
        boxIsUnchecked: {
            borderTopColor: "xf6sqap",
            borderInlineEndColor: "x1ufpczo",
            borderBottomColor: "xtyxrdr",
            borderInlineStartColor: "x1w61qkc",
            borderTopStyle: "x13fuv20",
            borderInlineEndStyle: "x18b5jzi",
            borderBottomStyle: "x1q0q8m5",
            borderInlineStartStyle: "x1t7ytsu",
            borderTopWidth: "x178xt8z",
            borderInlineEndWidth: "x1lun4ml",
            borderBottomWidth: "xso031l",
            borderInlineStartWidth: "xpilrb4",
            $$css: !0
        },
        circle: {
            borderStartStartRadius: "x1c9tyrk",
            borderStartEndRadius: "xeusxvb",
            borderEndEndRadius: "x1pahc9y",
            borderEndStartRadius: "x1ertn4p",
            $$css: !0
        }
    };

    function p(t) {
        var n = o("react-compiler-runtime").c(12),
            a = t.checkboxShape,
            i = t.isChecked,
            l = t.isDashed,
            s = t.isDisabled,
            c = t.size,
            d = a === void 0 ? "square" : a,
            p = l === void 0 ? !1 : l,
            _ = c === void 0 ? 24 : c,
            f;
        n[0] !== d || n[1] !== i || n[2] !== p || n[3] !== s || n[4] !== _ ? (f = (e || (e = r("stylex"))).props(m.box, _ === 24 ? m.boxHeight24 : m.boxHeight16, d === "circle" && m.circle, i ? m.boxIsChecked : m.boxIsUnchecked, s && (i ? m.boxIsDisabledOn : m.boxIsDisabledOff), p && !i && m.boxIsDashed), n[0] = d, n[1] = i, n[2] = p, n[3] = s, n[4] = _, n[5] = f) : f = n[5];
        var g;
        n[6] !== i || n[7] !== _ ? (g = i && u.jsx(r("IGDSCheckFilledIcon.react"), {
            alt: "",
            color: "ig-stroke-prism",
            size: _ === 24 ? 14 : 10
        }), n[6] = i, n[7] = _, n[8] = g) : g = n[8];
        var h;
        return n[9] !== f || n[10] !== g ? (h = u.jsx("div", babelHelpers.extends({}, f, {
            children: g
        })), n[9] = f, n[10] = g, n[11] = h) : h = n[11], h
    }
    l.default = d
}), 98)