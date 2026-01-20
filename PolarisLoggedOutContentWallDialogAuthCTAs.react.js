__d("PolarisLoggedOutContentWallDialogAuthCTAs.react", ["IGDSText.react", "PolarisAppInstallStrings", "PolarisConsentStrings.react", "PolarisLoggedOutLoginButton.react", "PolarisLoggedOutSignupButton.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = {
            button: {
                height: "xn3w4p2",
                $$css: !0
            }
        };

    function c() {
        var e = o("react-compiler-runtime").c(5),
            t, n, a, i;
        e[0] === Symbol.for("react.memo_cache_sentinel") ? (t = {
            className: "xkh2ocl x78zum5 xdt5ytf xyamay9 xv54qhq x1l90r2v xf7dkkf x3pnbk8"
        }, n = s.jsx(r("PolarisLoggedOutSignupButton.react"), {
            ctaTypeV2: "auth_form_dialog",
            isDismissible: !0,
            label: o("PolarisAppInstallStrings").SIGNUP_UP_FOR_INSTAGRAM_APP,
            loginSource: "logged_out_megaphone_signup",
            variant: "primary",
            xstyle: u.button
        }), a = s.jsx(r("PolarisLoggedOutLoginButton.react"), {
            ctaTypeV2: "auth_form_dialog",
            loginSource: "logged_out_megaphone_signup",
            variant: "secondary",
            xstyle: u.button
        }), i = {
            className: "xz9dl7a xsag5q8"
        }, e[0] = t, e[1] = n, e[2] = a, e[3] = i) : (t = e[0], n = e[1], a = e[2], i = e[3]);
        var l;
        return e[4] === Symbol.for("react.memo_cache_sentinel") ? (l = s.jsxs("div", babelHelpers.extends({}, t, {
            children: [n, a, s.jsx("div", babelHelpers.extends({}, i, {
                children: s.jsx(r("IGDSText.react"), {
                    color: "secondaryText",
                    size: "footnote",
                    textAlign: "center",
                    children: o("PolarisConsentStrings.react").instagramTermsOfUseAndPrivacyPolicyText("secondaryText")
                })
            }))]
        })), e[4] = l) : l = e[4], l
    }
    l.default = c
}), 98)