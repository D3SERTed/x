__d("PolarisLoggedOutDialogV2ContentBaseImpl.react", ["IGDSBox.react", "IGDSText.react", "IGDSTextVariants.react", "PolarisConsentQEHelpers", "PolarisConsentStrings.react", "react", "react-compiler-runtime", "usePolarisDynamicDesktopLandingUpsell", "usePolarisLogCTAImpressionWhenViewedRef.react", "usePolarisShellProps"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = o("react-compiler-runtime").c(31),
            n = e.avatar,
            a = e.bodyText,
            i = e.dialogType,
            l = e.headerText,
            u = e.primaryCTA,
            c = e.secondaryCTA,
            d = e.showTermsAndPolicyLink,
            m = e.textTrigger,
            p = d === void 0 ? !1 : d,
            _ = o("usePolarisDynamicDesktopLandingUpsell").usePolarisDynamicDesktopLandingUpsell(),
            f = r("usePolarisShellProps")(),
            g = f.seoPostPageLandingDialogContentVariant,
            h = a != null && (g == null || g === 0),
            y = i === "feature_wall" || i === "landing_page_desktop" && !_ ? "center" : "start",
            C;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (C = {
            isDismissible: !0
        }, t[0] = C) : C = t[0];
        var b = r("usePolarisLogCTAImpressionWhenViewedRef.react")("logged_out_dialog_v2_body_text", C, m),
            v;
        t[1] !== n ? (v = s.jsx(r("IGDSBox.react"), {
            alignItems: "center",
            justifyContent: "center",
            children: n
        }), t[1] = n, t[2] = v) : v = t[2];
        var S;
        t[3] !== l || t[4] !== y ? (S = l != null && s.jsx(r("IGDSText.react"), {
            color: "primaryText",
            size: "headline2",
            textAlign: y,
            weight: "bold",
            children: l
        }), t[3] = l, t[4] = y, t[5] = S) : S = t[5];
        var R;
        t[6] !== b || t[7] !== a || t[8] !== h || t[9] !== y ? (R = h && s.jsx(r("IGDSBox.react"), {
            containerRef: b,
            marginTop: 4,
            children: s.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
                color: "primaryText",
                textAlign: y,
                children: a
            })
        }), t[6] = b, t[7] = a, t[8] = h, t[9] = y, t[10] = R) : R = t[10];
        var L;
        t[11] !== p || t[12] !== y ? (L = (p || o("PolarisConsentQEHelpers").shouldShowIPFingerPrintingDisclosure()) && s.jsx(r("IGDSBox.react"), {
            marginBottom: p ? 4 : 0,
            marginTop: 4,
            children: s.jsx(o("IGDSTextVariants.react").IGDSTextFootnote, {
                color: "secondaryText",
                textAlign: y,
                children: p ? o("PolarisConsentStrings.react").instagramTermsOfUseAndPrivacyPolicyText("secondaryText") : o("PolarisConsentStrings.react").INSTAGRAM_TERMS_OF_USE_AND_PRIVACY_POLICY_TEXT
            })
        }), t[11] = p, t[12] = y, t[13] = L) : L = t[13];
        var E;
        t[14] !== S || t[15] !== R || t[16] !== L ? (E = s.jsx(r("IGDSBox.react"), {
            alignItems: "stretch",
            marginTop: 6,
            paddingX: 2,
            children: s.jsxs(r("IGDSBox.react"), {
                alignItems: "stretch",
                marginBottom: 6,
                children: [S, R, L]
            })
        }), t[14] = S, t[15] = R, t[16] = L, t[17] = E) : E = t[17];
        var k;
        t[18] !== v || t[19] !== E ? (k = s.jsxs(r("IGDSBox.react"), {
            alignItems: "stretch",
            flex: "grow",
            justifyContent: "center",
            children: [v, E]
        }), t[18] = v, t[19] = E, t[20] = k) : k = t[20];
        var I;
        t[21] !== u ? (I = s.jsx(r("IGDSBox.react"), {
            alignItems: "stretch",
            justifyContent: "center",
            minHeight: 44,
            children: u
        }), t[21] = u, t[22] = I) : I = t[22];
        var T;
        t[23] !== c ? (T = s.jsx(r("IGDSBox.react"), {
            alignItems: "center",
            "data-testid": void 0,
            justifyContent: "center",
            marginTop: 3,
            children: c
        }), t[23] = c, t[24] = T) : T = t[24];
        var D;
        t[25] !== T || t[26] !== I ? (D = s.jsxs(r("IGDSBox.react"), {
            alignItems: "stretch",
            children: [I, T]
        }), t[25] = T, t[26] = I, t[27] = D) : D = t[27];
        var x;
        return t[28] !== D || t[29] !== k ? (x = s.jsxs(s.Fragment, {
            children: [k, D]
        }), t[28] = D, t[29] = k, t[30] = x) : x = t[30], x
    }
    l.default = u
}), 98)