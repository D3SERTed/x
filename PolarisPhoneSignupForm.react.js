__d("PolarisPhoneSignupForm.react", ["fbt", "invariant", "FBLogger", "IGDSBox.react", "PolarisAssetManagerGlyphMapping", "PolarisIGCoreIcon.react", "PolarisPhoneSignupChangeNumberForm.react", "PolarisPhoneSignupConfirmForm.react", "PolarisReactRedux.react", "PolarisRegistrationLogger", "PolarisSignupActions", "isStringNullOrEmpty", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s, u) {
    "use strict";
    var e, c = e || (e = o("react")),
        d = e.useEffect,
        m = s._( /*BTDS*/ "Phone confirmation");

    function p(e) {
        var t = o("react-compiler-runtime").c(37),
            n = e.onSubmit,
            a = e.pageIdentifier,
            i = e.requestInFlight,
            l = e.shouldShowRedesignedSignup,
            p = l === void 0 ? !1 : l,
            y = o("PolarisReactRedux.react").useSelector(h),
            C = o("PolarisReactRedux.react").useSelector(g),
            b = o("PolarisReactRedux.react").useSelector(f),
            v = o("PolarisReactRedux.react").useSelector(_),
            S = o("PolarisReactRedux.react").useDispatch(),
            R;
        t[0] !== S ? (R = function() {
            return S(o("PolarisSignupActions").switchPhoneSignupStep("changePhoneNumber"))
        }, t[0] = S, t[1] = R) : R = t[1];
        var L = R,
            E;
        t[2] !== S ? (E = function() {
            return S(o("PolarisSignupActions").switchPhoneSignupStep("enterCode"))
        }, t[2] = S, t[3] = E) : E = t[3];
        var k = E,
            I;
        t[4] !== S ? (I = function(t) {
            return S(o("PolarisSignupActions").rerequestSMSCode(t))
        }, t[4] = S, t[5] = I) : I = t[5];
        var T = I,
            D;
        t[6] !== S ? (D = function() {
            return S(o("PolarisSignupActions").rerequestSMSCode())
        }, t[6] = S, t[7] = D) : D = t[7];
        var x = D;
        !r("isStringNullOrEmpty")(C) || u(0, 51615);
        var $, P;
        t[8] !== a ? ($ = function() {
            o("PolarisRegistrationLogger").logRegistrationEvent({
                contactpoint_type: "phone",
                containermodule: a,
                event_name: "form_load",
                step: "twofac"
            })
        }, P = [a], t[8] = a, t[9] = $, t[10] = P) : ($ = t[9], P = t[10]), d($, P);
        var N;
        if (b === "enterCode") {
            var M;
            t[11] !== v ? (M = v && c.jsx("div", {
                className: "x1qjc9v5 x972fbf x10w94by x1qhh985 x14e42zd x9f619 x5n08af x78zum5 xdt5ytf x2lah0s xln7xf2 x1f6kntn xd4r4e8 x1anpbxc x3aesyq xyorhqc xqsn43r xexx8yu xyri2b x18d9i69 x1c1uobl x1n2onr6 x2b8uid x11njtxf",
                children: s._( /*BTDS*/ "Your code was resent.")
            }), t[11] = v, t[12] = M) : M = t[12];
            var w;
            t[13] !== L || t[14] !== x || t[15] !== n || t[16] !== a || t[17] !== C || t[18] !== i || t[19] !== p || t[20] !== y ? (w = c.jsx(r("PolarisPhoneSignupConfirmForm.react"), {
                errorMessage: y,
                onChangeNumberClick: L,
                onResendClick: x,
                onSubmit: n,
                pageIdentifier: a,
                phoneNumber: C,
                requestInFlight: i,
                shouldShowRedesignedSignup: p,
                successMessage: null
            }), t[13] = L, t[14] = x, t[15] = n, t[16] = a, t[17] = C, t[18] = i, t[19] = p, t[20] = y, t[21] = w) : w = t[21];
            var A;
            t[22] !== M || t[23] !== w ? (A = c.jsxs("div", {
                children: [M, w]
            }), t[22] = M, t[23] = w, t[24] = A) : A = t[24], N = A
        } else if (b === "changePhoneNumber") {
            var F;
            t[25] !== T || t[26] !== k || t[27] !== C || t[28] !== i || t[29] !== y ? (F = c.jsx(r("PolarisPhoneSignupChangeNumberForm.react"), {
                errorMessage: y,
                initialPhoneNumber: C,
                onGoBackClick: k,
                onSubmit: T,
                requestInFlight: i
            }), t[25] = T, t[26] = k, t[27] = C, t[28] = i, t[29] = y, t[30] = F) : F = t[30], N = F
        } else return r("FBLogger")("ig_web").mustfix("Unexpected phone signup step"), null;
        var O;
        t[31] !== b || t[32] !== p ? (O = (!p || b === "changePhoneNumber") && c.jsx(r("PolarisIGCoreIcon.react"), {
            alt: m,
            icon: o("PolarisAssetManagerGlyphMapping").ICONS.PHONE_CONFIRM
        }), t[31] = b, t[32] = p, t[33] = O) : O = t[33];
        var B;
        return t[34] !== N || t[35] !== O ? (B = c.jsxs(r("IGDSBox.react"), {
            alignItems: "center",
            position: "relative",
            children: [O, N]
        }), t[34] = N, t[35] = O, t[36] = B) : B = t[36], B
    }

    function _(e) {
        var t;
        return ((t = e.auth.signup) == null ? void 0 : t.resentResetCode) || !1
    }

    function f(e) {
        var t;
        return (t = e.auth.signup) == null ? void 0 : t.phoneSignupConfirmStep
    }

    function g(e) {
        var t;
        return (t = e.auth.signup) == null || (t = t.signupCredentials) == null ? void 0 : t.phoneNumber
    }

    function h(e) {
        var t;
        return (t = e.auth.signup) == null ? void 0 : t.signupNonSpecificError
    }
    l.default = p
}), 226)