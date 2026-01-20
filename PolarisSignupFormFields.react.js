__d("PolarisSignupFormFields.react", ["IGDSBox.react", "IGDSDialogFooter.react", "IGDSText.react", "IGDSTextVariants.react", "PolarisAuthConstants", "PolarisAuthStrings", "PolarisGenericStrings", "PolarisIGCoreButton.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = o("react-compiler-runtime").c(38),
            n = e.children,
            a = e.handleGoBack,
            i = e.handleNext,
            l = e.header,
            u = e.icon,
            c = e.isNextActionDisabled,
            d = e.maxWidth,
            m = e.requestInFlight,
            p = e.shouldShowRedesignedSignup,
            _ = e.signupNonSpecificError,
            f = e.style,
            g = e.subHeader,
            h = d === void 0 ? 350 : d,
            y = p === void 0 ? !1 : p,
            C = y ? 0 : 2,
            b;
        t[0] !== l || t[1] !== y ? (b = y ? s.jsx(r("IGDSText.react"), {
            color: "primaryText",
            size: "title",
            textAlign: "center",
            weight: "bold",
            children: l
        }) : s.jsx(o("IGDSTextVariants.react").IGDSTextBodyEmphasized, {
            textAlign: "center",
            children: l
        }), t[0] = l, t[1] = y, t[2] = b) : b = t[2];
        var v;
        t[3] !== C || t[4] !== b ? (v = s.jsx(r("IGDSBox.react"), {
            marginBottom: C,
            marginTop: 4,
            position: "relative",
            children: b
        }), t[3] = C, t[4] = b, t[5] = v) : v = t[5];
        var S;
        t[6] !== g ? (S = s.jsx(r("IGDSBox.react"), {
            marginBottom: 2,
            marginTop: 4,
            position: "relative",
            children: s.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
                textAlign: "center",
                children: g
            })
        }), t[6] = g, t[7] = S) : S = t[7];
        var R;
        t[8] !== i || t[9] !== c || t[10] !== m || t[11] !== y || t[12] !== f ? (R = f === "default" && s.jsx(r("IGDSBox.react"), {
            marginTop: 2,
            paddingX: 2,
            paddingY: y === !0 ? 2 : 4,
            position: "relative",
            width: "100%",
            children: s.jsx(r("PolarisIGCoreButton.react"), {
                disabled: c,
                fullWidth: !0,
                loading: m,
                onClick: i,
                children: o("PolarisGenericStrings").NEXT
            })
        }), t[8] = i, t[9] = c, t[10] = m, t[11] = y, t[12] = f, t[13] = R) : R = t[13];
        var L;
        t[14] !== _ ? (L = _ != null && s.jsx(r("IGDSBox.react"), {
            marginBottom: 2,
            position: "relative",
            children: s.jsx("div", {
                className: "x1qjc9v5 x972fbf x10w94by x1qhh985 x14e42zd x9f619 xkmlbd1 x78zum5 xdt5ytf x2lah0s xln7xf2 xvs91rp xd4r4e8 xdj266r x14z9mp xat24cr x1lziwak xexx8yu xyri2b x18d9i69 x1c1uobl x1n2onr6 x2b8uid x11njtxf",
                children: s.jsx("p", {
                    "aria-atomic": "true",
                    id: o("PolarisAuthConstants").SLIM_SIGNUP_FORM_ALERT_ID,
                    role: "alert",
                    children: _
                })
            })
        }), t[14] = _, t[15] = L) : L = t[15];
        var E;
        t[16] !== a || t[17] !== y || t[18] !== f ? (E = f === "default" && s.jsx(r("IGDSBox.react"), {
            marginBottom: 2,
            position: "relative",
            width: "100%",
            children: y ? s.jsx(r("IGDSBox.react"), {
                paddingX: 2,
                position: "relative",
                width: "100%",
                children: s.jsx(r("PolarisIGCoreButton.react"), {
                    borderless: !1,
                    color: "ig-secondary-button",
                    fullWidth: !0,
                    onClick: a,
                    children: o("PolarisGenericStrings").BACK_TEXT
                })
            }) : s.jsx(r("PolarisIGCoreButton.react"), {
                borderless: !0,
                onClick: a,
                children: o("PolarisGenericStrings").GO_BACK
            })
        }), t[16] = a, t[17] = y, t[18] = f, t[19] = E) : E = t[19];
        var k;
        t[20] !== n || t[21] !== u || t[22] !== h || t[23] !== v || t[24] !== S || t[25] !== R || t[26] !== L || t[27] !== E ? (k = s.jsxs(r("IGDSBox.react"), {
            alignItems: "center",
            maxWidth: h,
            paddingX: 7,
            paddingY: 2,
            position: "relative",
            children: [u, v, S, n, R, L, E]
        }), t[20] = n, t[21] = u, t[22] = h, t[23] = v, t[24] = S, t[25] = R, t[26] = L, t[27] = E, t[28] = k) : k = t[28];
        var I;
        t[29] !== a || t[30] !== i || t[31] !== c || t[32] !== m || t[33] !== f ? (I = f === "modal" && s.jsx(r("IGDSBox.react"), {
            marginTop: 5,
            position: "relative",
            width: "100%",
            children: s.jsx(r("IGDSDialogFooter.react"), {
                endAdornment: s.jsx(r("PolarisIGCoreButton.react"), {
                    borderless: !0,
                    disabled: c,
                    loading: m,
                    onClick: i,
                    children: o("PolarisAuthStrings").CONTINUE
                }),
                startAdornment: s.jsx(r("PolarisIGCoreButton.react"), {
                    borderless: !0,
                    onClick: a,
                    children: o("PolarisGenericStrings").BACK_TEXT
                })
            })
        }), t[29] = a, t[30] = i, t[31] = c, t[32] = m, t[33] = f, t[34] = I) : I = t[34];
        var T;
        return t[35] !== k || t[36] !== I ? (T = s.jsxs(s.Fragment, {
            children: [k, I]
        }), t[35] = k, t[36] = I, t[37] = T) : T = t[37], T
    }
    l.default = u
}), 98)