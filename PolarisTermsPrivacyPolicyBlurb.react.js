__d("PolarisTermsPrivacyPolicyBlurb.react", ["fbt", "IGDSTextVariants.react", "PolarisConsentTypes", "PolarisExternalRoutes", "PolarisFastLink.react", "PolarisReactRedux.react", "PolarisRoutes", "URI", "gkx", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u, c = u || (u = o("react"));

    function d(t, n) {
        return new(e || (e = r("URI")))(t).addQueryData({
            entry_point: n
        }).toString()
    }
    var m = "ig_polaris_email_signup_eu_terms",
        p = "ig_polaris_email_signup_eu_privacy_policy",
        _ = "ig_polaris_email_signup_eu_cookies_policy",
        f = "ig_polaris_email_signup_row_terms",
        g = "ig_polaris_email_signup_row_privacy_policy",
        h = "ig_polaris_email_signup_row_cookies_policy";

    function y() {
        return r("gkx")("25366") === !0
    }

    function C(e) {
        var t = o("react-compiler-runtime").c(3),
            n = e.className,
            a;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (a = c.jsx(o("IGDSTextVariants.react").IGDSTextBody2, {
            color: "secondaryText",
            children: s._( /*BTDS*/ "By signing up, you agree to our {=Terms} & {=Privacy Policy} .", [s._param("=Terms", c.jsx(r("PolarisFastLink.react"), {
                href: "/legal/terms/",
                target: "_blank",
                children: s._( /*BTDS*/ "Terms")
            })), s._param("=Privacy Policy", c.jsx(r("PolarisFastLink.react"), {
                href: "/legal/privacy/",
                target: "_blank",
                children: s._( /*BTDS*/ "Privacy Policy")
            }))])
        }), t[0] = a) : a = t[0];
        var i;
        return t[1] !== n ? (i = c.jsx("p", {
            className: n,
            children: a
        }), t[1] = n, t[2] = i) : i = t[2], i
    }

    function b(e) {
        return e === void 0 && (e = !0), c.jsxs(c.Fragment, {
            children: [c.jsx(o("IGDSTextVariants.react").IGDSTextBody2, {
                color: "secondaryText",
                children: s._( /*BTDS*/ "People who use our service may have uploaded your contact information to Instagram. {Contact uploading for non-users privacy policy}", [s._param("Contact uploading for non-users privacy policy", c.jsx(r("PolarisFastLink.react"), {
                    href: o("PolarisExternalRoutes").FACEBOOK_CONTACT_UPLOADING_AND_NON_USERS,
                    target: "_blank",
                    children: s._( /*BTDS*/ "Learn More")
                }))])
            }), e && c.jsxs(c.Fragment, {
                children: [c.jsx("br", {}), c.jsx("br", {})]
            })]
        })
    }

    function v(e) {
        var t = o("react-compiler-runtime").c(7),
            n = e.className,
            a;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (a = c.jsxs(o("IGDSTextVariants.react").IGDSTextBody2, {
            color: "secondaryText",
            children: [b(), s._( /*BTDS*/ "By signing up, you agree to our {=Terms}. Learn how we collect, use and share your data in our {Privacy Policy} and how we use cookies and similar technology in our {Cookies Policy}.", [s._param("=Terms", c.jsx(r("PolarisFastLink.react"), {
                href: d(o("PolarisExternalRoutes").NEW_LEGAL_TERMS_PATH, m),
                target: "_blank",
                children: s._( /*BTDS*/ "Terms")
            })), s._param("Privacy Policy", c.jsx(r("PolarisFastLink.react"), {
                href: d(o("PolarisExternalRoutes").NEW_PRIVACY_POLICY_PATH, p),
                target: "_blank",
                children: s._( /*BTDS*/ "Privacy Policy")
            })), s._param("Cookies Policy", c.jsx(r("PolarisFastLink.react"), {
                href: d(o("PolarisRoutes").NEW_COOKIE_POLICY_PATH, _),
                target: "_blank",
                children: s._( /*BTDS*/ "Cookies Policy")
            }))])]
        }), t[0] = a) : a = t[0];
        var i, l;
        t[1] !== n ? (i = c.jsx("p", {
            className: n,
            children: a
        }), l = y() && c.jsx("p", {
            className: n,
            children: c.jsx(o("IGDSTextVariants.react").IGDSTextBody2, {
                color: "secondaryText",
                children: s._( /*BTDS*/ "We {=fund our services} by using your personal data to show ads.", [s._param("=fund our services", c.jsx(r("PolarisFastLink.react"), {
                    href: d(o("PolarisExternalRoutes").NEW_LEGAL_TERMS_PATH, m),
                    target: "_blank",
                    children: s._( /*BTDS*/ "fund our services")
                }))])
            })
        }), t[1] = n, t[2] = i, t[3] = l) : (i = t[2], l = t[3]);
        var u;
        return t[4] !== i || t[5] !== l ? (u = c.jsxs(c.Fragment, {
            children: [i, l]
        }), t[4] = i, t[5] = l, t[6] = u) : u = t[6], u
    }

    function S(e) {
        var t = o("react-compiler-runtime").c(3),
            n = e.className,
            a;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (a = c.jsxs(o("IGDSTextVariants.react").IGDSTextBody2, {
            color: "secondaryText",
            children: [b(), s._( /*BTDS*/ "By signing up, you agree to our {=Terms} , {Privacy Policy} and {Cookies Policy} .", [s._param("=Terms", c.jsx(r("PolarisFastLink.react"), {
                href: d(o("PolarisExternalRoutes").NEW_LEGAL_TERMS_PATH, f),
                target: "_blank",
                children: s._( /*BTDS*/ "Terms")
            })), s._param("Privacy Policy", c.jsx(r("PolarisFastLink.react"), {
                href: d(o("PolarisExternalRoutes").NEW_PRIVACY_POLICY_PATH, g),
                target: "_blank",
                children: s._( /*BTDS*/ "Privacy Policy")
            })), s._param("Cookies Policy", c.jsx(r("PolarisFastLink.react"), {
                href: d(o("PolarisRoutes").NEW_COOKIE_POLICY_PATH, h),
                target: "_blank",
                children: s._( /*BTDS*/ "Cookies Policy")
            }))])]
        }), t[0] = a) : a = t[0];
        var i;
        return t[1] !== n ? (i = c.jsx("p", {
            className: n,
            children: a
        }), t[1] = n, t[2] = i) : i = t[2], i
    }

    function R(e) {
        var t = o("react-compiler-runtime").c(3),
            n = e.className,
            r;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (r = b(!1), t[0] = r) : r = t[0];
        var a;
        return t[1] !== n ? (a = c.jsx("p", {
            className: n,
            children: r
        }), t[1] = n, t[2] = a) : a = t[2], a
    }

    function L(e) {
        var t = o("react-compiler-runtime").c(8),
            n = e.className,
            r = e.cpeOnly,
            a = e.tosVersion,
            i = r === void 0 ? !1 : r;
        if (i) {
            var l;
            return t[0] !== n ? (l = c.jsx(R, {
                className: n
            }), t[0] = n, t[1] = l) : l = t[1], l
        }
        switch (a) {
            case o("PolarisConsentTypes").TosVersion.EU: {
                var s;
                return t[2] !== n ? (s = c.jsx(v, {
                    className: n
                }), t[2] = n, t[3] = s) : s = t[3], s
            }
            case o("PolarisConsentTypes").TosVersion.ROW: {
                var u;
                return t[4] !== n ? (u = c.jsx(S, {
                    className: n
                }), t[4] = n, t[5] = u) : u = t[5], u
            }
            case o("PolarisConsentTypes").TosVersion.DEFAULT:
            default: {
                var d;
                return t[6] !== n ? (d = c.jsx(C, {
                    className: n
                }), t[6] = n, t[7] = d) : d = t[7], d
            }
        }
    }

    function E(e) {
        return {
            tosVersion: e.signup.tosVersion
        }
    }
    var k = o("PolarisReactRedux.react").connect(E)(L);
    l.default = k
}), 226)