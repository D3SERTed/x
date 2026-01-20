__d("PolarisAcceptTermsOfUseForm.react", ["PolarisAcceptTermsOfUseBody.react", "PolarisAuthStrings", "PolarisReactRedux.react", "PolarisRegistrationLogger", "PolarisSignupActions", "PolarisSignupFormFields.react", "PolarisSignupTypesHelpers", "react", "react-compiler-runtime", "usePolarisEmailOrPhoneContactpointType"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useEffect,
        d = u.useState;

    function m(e) {
        var t = o("react-compiler-runtime").c(18),
            n = e.onSignup,
            a = e.requestInFlight,
            i = e.signupNonSpecificError,
            l = e.style,
            u = l === void 0 ? "default" : l,
            m = o("PolarisReactRedux.react").useDispatch(),
            _ = o("PolarisReactRedux.react").useSelector(p),
            f = r("usePolarisEmailOrPhoneContactpointType")(),
            g;
        t[0] !== f || t[1] !== m ? (g = function() {
            m(o("PolarisSignupActions").returnToBaseSignupForm()), o("PolarisRegistrationLogger").logRegistrationEvent({
                contactpoint_type: f,
                event_name: "back_button_clicked",
                step: "acceptTerms"
            })
        }, t[0] = f, t[1] = m, t[2] = g) : g = t[2];
        var h = g,
            y;
        t[3] !== f || t[4] !== n || t[5] !== _ ? (y = function() {
            n(o("PolarisSignupTypesHelpers").convertSignupResultToSignupFields(_)), o("PolarisRegistrationLogger").logRegistrationEvent({
                contactpoint_type: f,
                event_name: "accept_terms_form_next_clicked"
            })
        }, t[3] = f, t[4] = n, t[5] = _, t[6] = y) : y = t[6];
        var C = y,
            b, v;
        t[7] !== f ? (b = function() {
            o("PolarisRegistrationLogger").logRegistrationEvent({
                contactpoint_type: f,
                event_name: "form_load",
                step: "acceptTerms"
            })
        }, v = [f], t[7] = f, t[8] = b, t[9] = v) : (b = t[8], v = t[9]), c(b, v);
        var S = d(!0),
            R = S[0],
            L = S[1],
            E;
        t[10] === Symbol.for("react.memo_cache_sentinel") ? (E = s.jsx(r("PolarisAcceptTermsOfUseBody.react"), {
            onAcceptAllTermsChange: function(t) {
                L(!t)
            }
        }), t[10] = E) : E = t[10];
        var k;
        return t[11] !== h || t[12] !== C || t[13] !== R || t[14] !== a || t[15] !== i || t[16] !== u ? (k = s.jsx(r("PolarisSignupFormFields.react"), {
            handleGoBack: h,
            handleNext: C,
            header: o("PolarisAuthStrings").AGREE_TO_TERMS,
            isNextActionDisabled: R,
            requestInFlight: a,
            signupNonSpecificError: i,
            style: u,
            subHeader: o("PolarisAuthStrings").PERSONAL_INFO_SECURE,
            children: E
        }), t[11] = h, t[12] = C, t[13] = R, t[14] = a, t[15] = i, t[16] = u, t[17] = k) : k = t[17], k
    }

    function p(e) {
        var t;
        return (t = e.auth.signup) == null ? void 0 : t.signupResult
    }
    l.default = m
}), 98)