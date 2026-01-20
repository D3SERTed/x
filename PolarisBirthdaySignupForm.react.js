__d("PolarisBirthdaySignupForm.react", ["ix", "IGCoreImage.react", "IGDSBox.react", "IGDSTextVariants.react", "PolarisAgeCollectionHelpers", "PolarisAuthStrings", "PolarisBirthdayFormInput.react", "PolarisBirthdaysAdditionalInfoModal.react", "PolarisDateHelpers", "PolarisDateStrings", "PolarisExternalLink.react", "PolarisIGCoreButton.react", "PolarisReactRedux.react", "PolarisRegistrationLogger", "PolarisSignupActions", "PolarisSignupFormFields.react", "PolarisSignupTypesHelpers", "gkx", "react", "react-compiler-runtime", "usePolarisEmailOrPhoneContactpointType"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = e,
        d = c.useEffect,
        m = c.useState;

    function p(e) {
        var t = o("react-compiler-runtime").c(52),
            n = e.onBirthdayEntered,
            a = e.onSignup,
            i = e.pageIdentifier,
            l = e.requestInFlight,
            c = e.shouldShowBirthdayTransparency,
            p = e.shouldShowRedesignedSignup,
            f = e.signupNonSpecificError,
            g = e.style,
            h = c === void 0 ? !1 : c,
            y = p === void 0 ? !1 : p,
            C = g === void 0 ? "default" : g,
            b = o("PolarisReactRedux.react").useDispatch(),
            v = m(!1),
            S = v[0],
            R = v[1],
            L = o("PolarisReactRedux.react").useSelector(_),
            E;
        if (t[0] !== L) {
            var k;
            E = (L == null || (k = L.fields.birthday) == null ? void 0 : k.value) != null ? o("PolarisDateHelpers").dateToDateType(new Date(L.fields.birthday.value)) : o("PolarisDateHelpers").getOneYearAgoDateType(), t[0] = L, t[1] = E
        } else E = t[1];
        var I = m(E),
            T = I[0],
            D = I[1],
            x = r("usePolarisEmailOrPhoneContactpointType")(),
            $;
        t[2] !== x || t[3] !== b ? ($ = function() {
            b(o("PolarisSignupActions").returnToBaseSignupForm()), o("PolarisRegistrationLogger").logRegistrationEvent({
                contactpoint_type: x,
                event_name: "back_button_clicked",
                step: "birthday"
            })
        }, t[2] = x, t[3] = b, t[4] = $) : $ = t[4];
        var P = $,
            N;
        t[5] !== T ? (N = o("PolarisAgeCollectionHelpers").isDOBInputAttemptDisabled(T), t[5] = T, t[6] = N) : N = t[6];
        var M = N,
            w;
        t[7] !== T || t[8] !== n || t[9] !== a || t[10] !== L ? (w = function() {
            var e = o("PolarisSignupTypesHelpers").convertSignupResultToSignupFields(L);
            e.birthday = o("PolarisDateHelpers").dateTypeToString(T), r("gkx")("14029") === !0 && n(), a(e)
        }, t[7] = T, t[8] = n, t[9] = a, t[10] = L, t[11] = w) : w = t[11];
        var A = w,
            F;
        t[12] !== i ? (F = function(t) {
            o("PolarisRegistrationLogger").logRegistrationEvent({
                containermodule: i,
                event_name: "birthday_interaction"
            }), D(t)
        }, t[12] = i, t[13] = F) : F = t[13];
        var O = F,
            B, W;
        t[14] !== x ? (W = function() {
            o("PolarisRegistrationLogger").logRegistrationEvent({
                contactpoint_type: x,
                event_name: "form_load",
                step: "birthday"
            })
        }, B = [x], t[14] = x, t[15] = B, t[16] = W) : (B = t[15], W = t[16]), d(W, B);
        var q;
        t[17] !== y ? (q = y ? null : u.jsx(r("IGCoreImage.react"), {
            alt: o("PolarisAgeCollectionHelpers").BIRTHDAY_ICON_ALT_TEXT,
            src: {
                dark: s("877412"),
                light: s("877413")
            }
        }), t[17] = y, t[18] = q) : q = t[18];
        var U = y ? 5 : 2,
            V;
        t[19] === Symbol.for("react.memo_cache_sentinel") ? (V = u.jsx(r("PolarisIGCoreButton.react"), {
            borderless: !0,
            onClick: function() {
                return R(!0)
            },
            children: u.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
                color: "primaryButton",
                children: o("PolarisAuthStrings").BIRTHDAY_WHY_LINK_TEXT
            })
        }), t[19] = V) : V = t[19];
        var H;
        t[20] !== U ? (H = u.jsx(r("IGDSBox.react"), {
            marginBottom: U,
            position: "relative",
            children: V
        }), t[20] = U, t[21] = H) : H = t[21];
        var G;
        t[22] !== T ? (G = o("PolarisDateHelpers").dateTypeToString(T), t[22] = T, t[23] = G) : G = t[23];
        var z;
        t[24] !== O || t[25] !== y || t[26] !== G ? (z = u.jsx(r("IGDSBox.react"), {
            marginBottom: 2,
            marginTop: 2,
            position: "relative",
            children: u.jsx(r("PolarisBirthdayFormInput.react"), {
                birthday: G,
                onBirthdayChange: O,
                shouldShowRedesignedSignup: y
            })
        }), t[24] = O, t[25] = y, t[26] = G, t[27] = z) : z = t[27];
        var j;
        t[28] === Symbol.for("react.memo_cache_sentinel") ? (j = u.jsx(r("IGDSBox.react"), {
            marginBottom: 2,
            marginTop: 2,
            position: "relative",
            children: u.jsx(o("IGDSTextVariants.react").IGDSTextBody2, {
                color: "secondaryText",
                textAlign: "center",
                children: o("PolarisDateStrings").getBirthdayDisclaimerText()
            })
        }), t[28] = j) : j = t[28];
        var K;
        t[29] !== h ? (K = h && u.jsx(r("IGDSBox.react"), {
            marginBottom: 2,
            marginTop: 2,
            position: "relative",
            children: u.jsxs(o("IGDSTextVariants.react").IGDSTextBody2, {
                color: "secondaryText",
                textAlign: "center",
                children: [o("PolarisDateStrings").getBirthdayTransparencyText(), u.jsx(r("PolarisExternalLink.react"), {
                    href: o("PolarisDateStrings").PRIVACY_POLICY_LINK,
                    rel: "noopener noreferrer",
                    target: "_blank",
                    children: u.jsx(r("PolarisIGCoreButton.react"), {
                        borderless: !0,
                        children: u.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
                            color: "primaryButton",
                            children: o("PolarisDateStrings").getPrivacyPolicyText()
                        })
                    })
                })]
            })
        }), t[29] = h, t[30] = K) : K = t[30];
        var Q;
        t[31] !== K ? (Q = u.jsxs(r("IGDSBox.react"), {
            position: "relative",
            width: "100%",
            children: [j, K]
        }), t[31] = K, t[32] = Q) : Q = t[32];
        var X;
        t[33] !== H || t[34] !== z || t[35] !== Q ? (X = u.jsxs(u.Fragment, {
            children: [H, z, Q]
        }), t[33] = H, t[34] = z, t[35] = Q, t[36] = X) : X = t[36];
        var Y;
        t[37] !== P || t[38] !== A || t[39] !== M || t[40] !== l || t[41] !== y || t[42] !== f || t[43] !== C || t[44] !== q || t[45] !== X ? (Y = u.jsx(r("PolarisSignupFormFields.react"), {
            handleGoBack: P,
            handleNext: A,
            header: o("PolarisAuthStrings").BIRTHDAY_HEADER_TEXT,
            icon: q,
            isNextActionDisabled: M,
            maxWidth: 400,
            requestInFlight: l,
            shouldShowRedesignedSignup: y,
            signupNonSpecificError: f,
            style: C,
            subHeader: o("PolarisAuthStrings").BIRTHDAY_SUBHEADER_TEXT,
            children: X
        }), t[37] = P, t[38] = A, t[39] = M, t[40] = l, t[41] = y, t[42] = f, t[43] = C, t[44] = q, t[45] = X, t[46] = Y) : Y = t[46];
        var J;
        t[47] !== S ? (J = S && u.jsx(r("PolarisBirthdaysAdditionalInfoModal.react"), {
            onClose: function() {
                return R(!1)
            }
        }), t[47] = S, t[48] = J) : J = t[48];
        var Z;
        return t[49] !== Y || t[50] !== J ? (Z = u.jsxs(u.Fragment, {
            children: [Y, J]
        }), t[49] = Y, t[50] = J, t[51] = Z) : Z = t[51], Z
    }

    function _(e) {
        var t;
        return (t = e.auth.signup) == null ? void 0 : t.signupResult
    }
    l.default = p
}), 98)