__d("PolarisAccountPrivacyForm.react", ["IGDSBox.react", "IGDSLockOutline96Icon.react", "IGDSTextVariants.react", "IgtsDefaultsFalcoEvent", "InstagramODS", "PolarisAccountPrivacyBody.react", "PolarisAccountPrivacyHelpers", "PolarisAuthStrings", "PolarisConfig", "PolarisGenericOnboardingUnit.react", "PolarisReactRedux.react", "PolarisSettingsActionSetPrivateAccount", "gkx", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useEffect,
        d = u.useState;

    function m(e) {
        var t = o("react-compiler-runtime").c(32),
            n = e.buttonLabel,
            a = e.defaultedToPrivate,
            i = e.handleNext,
            l = e.subtitle,
            u = a || r("gkx")("6489") || r("gkx")("25363"),
            m = d(u ? o("PolarisAccountPrivacyHelpers").PrivacyOptionsEnum.PRIVATE : null),
            p = m[0],
            _ = m[1],
            f;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (f = o("PolarisConfig").getViewerId(), t[0] = f) : f = t[0];
        var g = f,
            h = o("PolarisReactRedux.react").useDispatch(),
            y = d(!1),
            C = y[0],
            b = y[1],
            v = d(null),
            S = v[0],
            R = v[1],
            L, E;
        t[1] !== u ? (L = function() {
            r("InstagramODS").incr("web.pbd.impression"), r("IgtsDefaultsFalcoEvent").log(function() {
                return {
                    client_userid: g,
                    event_type: o("PolarisAccountPrivacyHelpers").PBDNuxEventsEnum.NUX_FORM_IMPRESSION,
                    is_set_to_private: u
                }
            })
        }, E = [u, g], t[1] = u, t[2] = L, t[3] = E) : (L = t[2], E = t[3]), c(L, E);
        var k;
        t[4] !== i || t[5] !== p ? (k = function() {
            r("InstagramODS").incr("web.pbd.set_private_success"), r("IgtsDefaultsFalcoEvent").log(function() {
                return {
                    client_userid: g,
                    event_type: o("PolarisAccountPrivacyHelpers").PBDNuxEventsEnum.NUX_FORM_SET_PRIVATE_SUCCESS,
                    target_control_type: p
                }
            }), i()
        }, t[4] = i, t[5] = p, t[6] = k) : k = t[6];
        var I = k,
            T;
        t[7] !== p ? (T = function() {
            r("InstagramODS").incr("web.pbd.set_private_failure"), r("IgtsDefaultsFalcoEvent").log(function() {
                return {
                    client_userid: g,
                    event_type: o("PolarisAccountPrivacyHelpers").PBDNuxEventsEnum.NUX_FORM_SET_PRIVATE_FAILURE,
                    target_control_type: p
                }
            })
        }, t[7] = p, t[8] = T) : T = t[8];
        var D = T,
            x;
        t[9] !== h || t[10] !== D || t[11] !== I || t[12] !== p ? (x = function() {
            r("InstagramODS").incr("web.pbd.next_button_click"), r("IgtsDefaultsFalcoEvent").log(function() {
                return {
                    client_userid: g,
                    event_type: o("PolarisAccountPrivacyHelpers").PBDNuxEventsEnum.NUX_FORM_NEXT_BUTTON_CLICK,
                    target_control_type: p
                }
            }), h(o("PolarisSettingsActionSetPrivateAccount").setPrivateAccount({
                handleFailure: D,
                handleSuccess: I,
                isNuxAction: !0,
                privateAccount: p === o("PolarisAccountPrivacyHelpers").PrivacyOptionsEnum.PRIVATE,
                publicToPrivateRateLimitOverride: !0,
                setErrorMessage: R,
                setLoading: b
            }))
        }, t[9] = h, t[10] = D, t[11] = I, t[12] = p, t[13] = x) : x = t[13];
        var $ = x,
            P;
        t[14] === Symbol.for("react.memo_cache_sentinel") ? (P = function(t) {
            r("InstagramODS").incr("web.pbd.option_select"), r("IgtsDefaultsFalcoEvent").log(function() {
                return {
                    client_userid: g,
                    event_type: o("PolarisAccountPrivacyHelpers").PBDNuxEventsEnum.NUX_FORM_SELECT_OPTION,
                    target_control_type: t
                }
            }), _(t)
        }, t[14] = P) : P = t[14];
        var N = P,
            M;
        t[15] !== l ? (M = s.jsx(r("IGDSBox.react"), {
            marginBottom: 4,
            position: "relative",
            children: s.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
                color: "secondaryText",
                textAlign: "center",
                children: l
            })
        }), t[15] = l, t[16] = M) : M = t[16];
        var w;
        t[17] !== p ? (w = s.jsx(r("PolarisAccountPrivacyBody.react"), {
            selectedBodyOption: p,
            setSelectedBodyOption: N
        }), t[17] = p, t[18] = w) : w = t[18];
        var A;
        t[19] !== M || t[20] !== w ? (A = s.jsxs(s.Fragment, {
            children: [M, w]
        }), t[19] = M, t[20] = w, t[21] = A) : A = t[21];
        var F = p == null,
            O;
        t[22] !== S ? (O = S != null ? s.jsx(r("IGDSBox.react"), {
            paddingX: 1,
            paddingY: 4,
            position: "relative",
            children: s.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
                color: "errorOrDestructive",
                textAlign: "center",
                children: S
            })
        }) : null, t[22] = S, t[23] = O) : O = t[23];
        var B;
        t[24] === Symbol.for("react.memo_cache_sentinel") ? (B = s.jsx(r("IGDSLockOutline96Icon.react"), {
            alt: o("PolarisAuthStrings").ACCOUNT_PRIVACY_HEADER_TEXT,
            size: 64
        }), t[24] = B) : B = t[24];
        var W;
        return t[25] !== n || t[26] !== $ || t[27] !== C || t[28] !== A || t[29] !== F || t[30] !== O ? (W = s.jsx(r("PolarisGenericOnboardingUnit.react"), {
            bodyText: A,
            buttonDisabled: F,
            buttonText: n,
            footer: O,
            headerText: o("PolarisAuthStrings").ACCOUNT_PRIVACY_HEADER_TEXT,
            icon: B,
            isProcessing: C,
            onButtonClick: $
        }), t[25] = n, t[26] = $, t[27] = C, t[28] = A, t[29] = F, t[30] = O, t[31] = W) : W = t[31], W
    }
    l.default = m
}), 98)