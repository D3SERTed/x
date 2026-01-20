__d("PolarisCaptchaSignupForm.react", ["IGDSBox.react", "IGDSTextVariants.react", "PolarisAuthStrings", "PolarisReactRedux.react", "PolarisRecaptcha", "PolarisRegistrationLogger", "PolarisSignupActions", "PolarisSignupFormFields.react", "PolarisSignupTypesHelpers", "react", "react-compiler-runtime", "usePolarisEmailOrPhoneContactpointType"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useEffect,
        d = u.useState;

    function m(e) {
        var t = o("react-compiler-runtime").c(24),
            n = e.onSignup,
            a = e.requestInFlight,
            i = e.signupNonSpecificError,
            l = e.style,
            u = l === void 0 ? "default" : l,
            m = o("PolarisReactRedux.react").useDispatch(),
            f = d(_),
            g = f[0],
            h = f[1],
            y = o("PolarisReactRedux.react").useSelector(p),
            C = r("usePolarisEmailOrPhoneContactpointType")(),
            b, v;
        t[0] !== C ? (b = function() {
            o("PolarisRegistrationLogger").logRegistrationEvent({
                contactpoint_type: C,
                event_name: "form_load",
                step: "captcha"
            })
        }, v = [C], t[0] = C, t[1] = b, t[2] = v) : (b = t[1], v = t[2]), c(b, v);
        var S;
        t[3] !== C || t[4] !== m ? (S = function() {
            m(o("PolarisSignupActions").returnToBaseSignupForm()), o("PolarisRegistrationLogger").logRegistrationEvent({
                contactpoint_type: C,
                event_name: "back_button_clicked",
                step: "captcha"
            })
        }, t[3] = C, t[4] = m, t[5] = S) : S = t[5];
        var R = S,
            L = g === "",
            E;
        t[6] !== g || t[7] !== n || t[8] !== y ? (E = function() {
            var e = o("PolarisSignupTypesHelpers").convertSignupResultToSignupFields(y);
            e.captcha = g, n(e)
        }, t[6] = g, t[7] = n, t[8] = y, t[9] = E) : E = t[9];
        var k = E,
            I;
        t[10] !== C ? (I = function(t) {
            o("PolarisRegistrationLogger").logRegistrationEvent({
                contactpoint_type: C,
                event_name: "captcha_solved"
            }), h(t)
        }, t[10] = C, t[11] = I) : I = t[11];
        var T = I,
            D;
        t[12] !== T ? (D = s.jsx(r("IGDSBox.react"), {
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            children: s.jsx(r("PolarisRecaptcha"), {
                onChange: T
            })
        }), t[12] = T, t[13] = D) : D = t[13];
        var x;
        t[14] !== i ? (x = i != null && s.jsx(r("IGDSBox.react"), {
            marginTop: 4,
            position: "relative",
            children: s.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
                color: "errorOrDestructive",
                textAlign: "center",
                children: i
            })
        }), t[14] = i, t[15] = x) : x = t[15];
        var $;
        return t[16] !== R || t[17] !== k || t[18] !== L || t[19] !== a || t[20] !== u || t[21] !== D || t[22] !== x ? ($ = s.jsxs(r("PolarisSignupFormFields.react"), {
            handleGoBack: R,
            handleNext: k,
            header: o("PolarisAuthStrings").SIGN_UP_BUTTON_TEXT,
            isNextActionDisabled: L,
            requestInFlight: a,
            style: u,
            subHeader: o("PolarisAuthStrings").SIGN_UP_PHONE_LINK_TEXT,
            children: [D, x]
        }), t[16] = R, t[17] = k, t[18] = L, t[19] = a, t[20] = u, t[21] = D, t[22] = x, t[23] = $) : $ = t[23], $
    }

    function p(e) {
        var t;
        return (t = e.auth.signup) == null ? void 0 : t.signupResult
    }

    function _() {
        return ""
    }
    l.default = m
}), 98)