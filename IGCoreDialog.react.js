__d("IGCoreDialog.react", ["cx", "IGCoreModal.react", "IGDSBox.react", "IGDSSpinner.react", "IGDSTextVariants.react", "LegacyIGCoreModal.react", "PolarisUA", "react", "react-compiler-runtime", "shouldUseIGDSPrismButton"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e = ["ref", "children", "color", "disabled", "loading"],
        u, c = u || (u = o("react"));

    function d(e) {
        var t = o("react-compiler-runtime").c(24),
            n = e.body,
            a = e.children,
            i = e["data-testid"],
            l = e.disableMediaMargin,
            s = e.disablePopInAnimation,
            u = e.isCriticalToPrivacyControls,
            d = e.isVisible,
            m = e.media,
            p = e.onModalClose,
            _ = e.ref,
            f = e.size,
            g = e.title,
            h = e.useLegacy,
            y = u === void 0 ? !1 : u,
            C = f === void 0 ? "default" : f,
            b = h === void 0 ? !1 : h,
            v = !!m,
            S = g != null || n != null,
            R = o("PolarisUA").isMobile() || b ? r("LegacyIGCoreModal.react") : r("IGCoreModal.react"),
            L;
        t[0] !== l || t[1] !== m ? (L = m != null && c.jsx("div", {
            className: "_a9-w" + (l ? " _a9-x" : ""),
            children: m
        }), t[0] = l, t[1] = m, t[2] = L) : L = t[2];
        var E;
        t[3] !== n || t[4] !== v || t[5] !== S || t[6] !== g ? (E = S && c.jsxs("div", {
            className: "_a9-y",
            children: [g != null && (v ? c.jsx(o("IGDSTextVariants.react").IGDSTextHeadline2, {
                children: g
            }) : c.jsx(o("IGDSTextVariants.react").IGDSTextTitle, {
                children: g
            })), n != null && c.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
                color: "secondaryText",
                children: n
            })]
        }), t[3] = n, t[4] = v, t[5] = S, t[6] = g, t[7] = E) : E = t[7];
        var k;
        t[8] !== a ? (k = a != null && c.jsx("div", {
            className: "_a9-z",
            children: a
        }), t[8] = a, t[9] = k) : k = t[9];
        var I;
        t[10] !== i || t[11] !== _ || t[12] !== L || t[13] !== E || t[14] !== k ? (I = c.jsxs("div", {
            className: "_a9-v",
            "data-testid": void 0,
            ref: _,
            children: [L, E, k]
        }), t[10] = i, t[11] = _, t[12] = L, t[13] = E, t[14] = k, t[15] = I) : I = t[15];
        var T;
        return t[16] !== R || t[17] !== s || t[18] !== y || t[19] !== d || t[20] !== p || t[21] !== C || t[22] !== I ? (T = c.jsx(R, {
            disablePopInAnimation: s,
            isCriticalToPrivacyControls: y,
            isVisible: d,
            onClose: p,
            size: C,
            children: I
        }), t[16] = R, t[17] = s, t[18] = y, t[19] = d, t[20] = p, t[21] = C, t[22] = I, t[23] = T) : T = t[23], T
    }
    var m = d;

    function p(t) {
        var n = o("react-compiler-runtime").c(16),
            a, i, l, s, u, d;
        n[0] !== t ? (i = t.ref, a = t.children, s = t.color, u = t.disabled, d = t.loading, l = babelHelpers.objectWithoutPropertiesLoose(t, e), n[0] = t, n[1] = a, n[2] = i, n[3] = l, n[4] = s, n[5] = u, n[6] = d) : (a = n[1], i = n[2], l = n[3], s = n[4], u = n[5], d = n[6]);
        var m = s === void 0 ? "ig-secondary-button" : s,
            p = u === void 0 ? !1 : u,
            _ = d === void 0 ? !1 : d,
            f = r("shouldUseIGDSPrismButton")(),
            g = "_a9-- _ap36" + (m === "ig-error-or-destructive" ? " _a9-_" : "") + (!f && m === "ig-primary-button" ? " _a9_0" : "") + (f && m === "ig-primary-button" ? " _asz1" : "") + (m === "ig-secondary-button" ? " _a9_1" : "") + (p ? " _a9_2" : ""),
            h = _ || p,
            y;
        n[7] !== a || n[8] !== _ ? (y = _ === !0 ? c.jsx(r("IGDSBox.react"), {
            alignItems: "center",
            position: "relative",
            children: c.jsx(r("IGDSSpinner.react"), {
                size: "small"
            })
        }) : a, n[7] = a, n[8] = _, n[9] = y) : y = n[9];
        var C;
        return n[10] !== g || n[11] !== i || n[12] !== l || n[13] !== h || n[14] !== y ? (C = c.jsx("button", babelHelpers.extends({}, l, {
            className: g,
            disabled: h,
            ref: i,
            tabIndex: 0,
            children: y
        })), n[10] = g, n[11] = i, n[12] = l, n[13] = h, n[14] = y, n[15] = C) : C = n[15], C
    }
    l.IGCoreDialog = m, l.IGCoreDialogItem = p
}), 98)