__d("PolarisIGCoreButton.react", ["cx", "IGDSSpinner.react", "PolarisFastLink.react", "PolarisIGTheme.react", "joinClasses", "react", "react-compiler-runtime", "shouldUseIGDSPrismButton"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = {
            borderlessSecondary: {
                backgroundColor: "xjbqb8w",
                borderStartStartRadius: "x1i5p2am",
                borderStartEndRadius: "x1whfx0g",
                borderEndEndRadius: "xr2y4jy",
                borderEndStartRadius: "x1ihp6rs",
                color: "x5n08af",
                paddingTop: "x1iorvi4",
                paddingBottom: "xjkvuk6",
                paddingInlineStart: "xmzvs34",
                paddingInlineEnd: "xf159sx",
                paddingLeft: null,
                paddingRight: null,
                textDecoration: "x1hl2dhg",
                ":hover_backgroundColor": "xt494ux",
                ":hover_opacity": "x1o7uuvo",
                $$css: !0
            },
            textAlignCenter: {
                textAlign: "x2b8uid",
                $$css: !0
            }
        };

    function d(e, t, n) {
        var r = e === o("PolarisIGTheme.react").IGTheme.Light ? "dark" : "light";
        if (t) return r;
        switch (n) {
            case "barcelona-primary-button":
            case "ig-primary-button":
            case "web-always-white":
                return "light";
            case "ig-secondary-button":
            case "ig-error-or-destructive":
            default:
                return r
        }
    }

    function m(e) {
        var t = o("react-compiler-runtime").c(38),
            n = e["aria-label"],
            a = e.borderless,
            i = e.children,
            l = e.color,
            s = e.dangerouslySetClassName,
            m = e["data-testid"],
            p = e.disabled,
            _ = e.fullWidth,
            f = e.href,
            g = e.large,
            h = e.loading,
            y = e.onClick,
            C = e.onMouseEnter,
            b = e.preventLocationNavigationForHref,
            v = e.showLegacyPrimaryColor,
            S = e.target,
            R = e.textAlign,
            L = e.type,
            E = a === void 0 ? !1 : a,
            k = l === void 0 ? "ig-primary-button" : l,
            I = p === void 0 ? !1 : p,
            T = _ === void 0 ? !1 : _,
            D = g === void 0 ? !1 : g,
            x = h === void 0 ? !1 : h,
            $ = b === void 0 ? !1 : b,
            P = v === void 0 ? !1 : v,
            N = R === void 0 ? "center" : R,
            M = L === void 0 ? "button" : L,
            w = o("PolarisIGTheme.react").useTheme(),
            A, F, O;
        if (t[0] !== E || t[1] !== k || t[2] !== s || t[3] !== I || t[4] !== T || t[5] !== f || t[6] !== D || t[7] !== x || t[8] !== P || t[9] !== w || t[10] !== N) {
            var B = w.getTheme(),
                W = r("shouldUseIGDSPrismButton")(),
                q = W ? (k === "barcelona-primary-button" ? "_aswo" : "") + " _aswp" + (E ? " _aswq" : "") + (E ? "" : " _aswr") + (T ? " _asws" : "") + (k === "ig-error-or-destructive" ? " _aswt" : "") + (P !== !0 && k === "ig-primary-button" ? " _aswu" : "") + (P === !0 && k === "ig-primary-button" ? " _auer" : "") + (k === "ig-secondary-button" ? " _aswv" : "") + (k === "web-always-white" || k === "ig-lox-dynamic-black" && B === o("PolarisIGTheme.react").IGTheme.Dark ? " _asww" : "") + (k === "ig-lox-dynamic-black" && B === o("PolarisIGTheme.react").IGTheme.Light ? " _aswx" : "") + (k === "ig-custom-dark-background" ? " _audj" : "") + (k === "ig-custom-background-secondary" && B === o("PolarisIGTheme.react").IGTheme.Dark ? " _audk" : "") + (k === "ig-custom-background-secondary" && B === o("PolarisIGTheme.react").IGTheme.Light ? " _audl" : "") + (D ? " _aswy" : "") + (f ? " _aswz" : "") + (x ? " _asw-" : "") + (N === "center" ? " _asw_" : "") + (N === "left" ? " _asx0" : "") + (N === "right" ? " _asx1" : "") + " _asx2" : (k === "barcelona-primary-button" ? "_ap4u" : "") + " _acan" + (E ? " _acao" : "") + (E ? "" : " _acap") + (T ? " _acaq" : "") + (k === "ig-error-or-destructive" ? " _acar" : "") + (k === "ig-primary-button" ? " _acas" : "") + (k === "ig-secondary-button" ? " _acat" : "") + (k === "web-always-white" || k === "ig-lox-dynamic-black" && B === o("PolarisIGTheme.react").IGTheme.Dark ? " _acau" : "") + (k === "ig-lox-dynamic-black" && B === o("PolarisIGTheme.react").IGTheme.Light ? " _as2f" : "") + (k === "ig-custom-dark-background" ? " _audm" : "") + (k === "ig-custom-background-secondary" && B === o("PolarisIGTheme.react").IGTheme.Dark ? " _audn" : "") + (k === "ig-custom-background-secondary" && B === o("PolarisIGTheme.react").IGTheme.Light ? " _audo" : "") + (D ? " _acav" : "") + (f ? " _acaw" : "") + (x ? " _acax" : "") + (N === "center" ? " _aj1-" : "") + (N === "left" ? " _aj1_" : "") + (N === "right" ? " _aj20" : "") + " _ap30",
                U;
            t[14] !== q || t[15] !== s ? (U = s ? r("joinClasses")(s.__className, q) : q, t[14] = q, t[15] = s, t[16] = U) : U = t[16], A = U, F = I || x, O = x && u.jsx(r("IGDSSpinner.react"), {
                color: d(B, E, k),
                "data-testid": void 0,
                position: "absolute",
                size: D && !E ? "medium" : "small"
            }), t[0] = E, t[1] = k, t[2] = s, t[3] = I, t[4] = T, t[5] = f, t[6] = D, t[7] = x, t[8] = P, t[9] = w, t[10] = N, t[11] = A, t[12] = F, t[13] = O
        } else A = t[11], F = t[12], O = t[13];
        var V = O,
            H;
        t[17] !== E || t[18] !== k ? (H = E && k === "ig-secondary-button" ? {
            className: "xjbqb8w x1i5p2am x1whfx0g xr2y4jy x1ihp6rs x5n08af x1iorvi4 xjkvuk6 xmzvs34 xf159sx x1hl2dhg xt494ux x1o7uuvo"
        } : {}, t[17] = E, t[18] = k, t[19] = H) : H = t[19];
        var G = H,
            z = E && k === "ig-secondary-button" && c.borderlessSecondary,
            j = N === "center" && c.textAlignCenter,
            K;
        t[20] !== z || t[21] !== j ? (K = [z, j], t[20] = z, t[21] = j, t[22] = K) : K = t[22];
        var Q = K,
            X;
        return t[23] !== n || t[24] !== i || t[25] !== A || t[26] !== f || t[27] !== F || t[28] !== Q || t[29] !== y || t[30] !== C || t[31] !== $ || t[32] !== V || t[33] !== G || t[34] !== S || t[35] !== m || t[36] !== M ? (X = f != null ? u.jsxs(r("PolarisFastLink.react"), {
            "aria-label": n,
            className: A,
            "data-testid": void 0,
            disabled: F,
            href: f,
            onClick: y,
            onMouseEnter: C,
            preventLocalNavigation: $,
            target: S,
            xstyle: Q,
            children: [i, V]
        }) : u.jsxs("button", babelHelpers.extends({
            "aria-label": n,
            className: A,
            "data-testid": void 0,
            disabled: F,
            onClick: y,
            onMouseEnter: C,
            type: M
        }, G, {
            children: [i, V]
        })), t[23] = n, t[24] = i, t[25] = A, t[26] = f, t[27] = F, t[28] = Q, t[29] = y, t[30] = C, t[31] = $, t[32] = V, t[33] = G, t[34] = S, t[35] = m, t[36] = M, t[37] = X) : X = t[37], X
    }
    l.default = m
}), 98)