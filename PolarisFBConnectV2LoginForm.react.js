__d("PolarisFBConnectV2LoginForm.react", ["IGDSBox.react", "IGDSButton.react", "IGDSText.react", "PolarisAuthStrings", "PolarisFBConnectHelpers", "PolarisLoggedOutCtaClickLogger", "PolarisLoggedOutLandingDialogStrings.react", "PolarisNavigationReferrerUrlSession", "PolarisUserAvatar.react", "react", "react-compiler-runtime", "useCometRouterState", "useCurrentRoute", "usePolarisLoggedInFBUserForHomepage", "usePolarisPageID"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = {
            primaryButton: {
                borderStartStartRadius: "x6nl9eh",
                borderStartEndRadius: "x1a5l9x9",
                borderEndEndRadius: "x7vuprf",
                borderEndStartRadius: "x1mg3h75",
                height: "x5kalc8",
                paddingTop: "xz9dl7a",
                paddingInlineEnd: "x1xnnf8n",
                paddingBottom: "xsag5q8",
                paddingInlineStart: "x106a9eq",
                $$css: !0
            },
            root: {
                maxWidth: "x1tpxq4b",
                width: "xh8yej3",
                $$css: !0
            }
        },
        c = 96;

    function d() {
        var e = o("react-compiler-runtime").c(15),
            t = r("usePolarisLoggedInFBUserForHomepage")(),
            n = r("usePolarisPageID")(),
            a = r("useCurrentRoute")(),
            i = r("useCometRouterState")();
        if (t == null || t.profile_name == null) return null;
        var l;
        e[0] !== t.profile_name || e[1] !== t.profile_pic_url ? (l = s.jsx(r("PolarisUserAvatar.react"), {
            isLink: !1,
            profilePictureUrl: t.profile_pic_url,
            size: c,
            username: t.profile_name
        }), e[0] = t.profile_name, e[1] = t.profile_pic_url, e[2] = l) : l = e[2];
        var d = l,
            m;
        e[3] !== t.profile_name ? (m = o("PolarisLoggedOutLandingDialogStrings.react").continueWithYourFacebookAccount(t.profile_name), e[3] = t.profile_name, e[4] = m) : m = e[4];
        var p;
        e[5] !== m ? (p = s.jsx(r("IGDSText.react"), {
            color: "primaryText",
            size: "headline3",
            textAlign: "center",
            weight: "bold",
            children: m
        }), e[5] = m, e[6] = p) : p = e[6];
        var _ = p,
            f;
        e[7] !== n || e[8] !== (a == null ? void 0 : a.url) || e[9] !== i ? (f = s.jsx(r("IGDSButton.react"), {
            display: "block",
            label: o("PolarisAuthStrings").FB_CONTINUE_BUTTON_TEXT,
            onClick: function(t) {
                var e;
                t && t.preventDefault(), o("PolarisLoggedOutCtaClickLogger").logLoggedOutCtaClickEvent("fb_connect", "auth_form", n, {
                    isDismissible: !0
                }, "auth_form_fb_connect_v2"), o("PolarisNavigationReferrerUrlSession").setCurrentUrlInformation(i, n), o("PolarisFBConnectHelpers").redirectToFBOAuth((e = a == null ? void 0 : a.url) != null ? e : "", n)
            },
            variant: "primary",
            xstyle: u.primaryButton
        }), e[7] = n, e[8] = a == null ? void 0 : a.url, e[9] = i, e[10] = f) : f = e[10];
        var g = f,
            h;
        return e[11] !== d || e[12] !== g || e[13] !== _ ? (h = s.jsxs(r("IGDSBox.react"), {
            alignItems: "center",
            direction: "column",
            justifyContent: "center",
            paddingX: 8,
            paddingY: 2,
            rowGap: 4,
            xstyle: u.root,
            children: [d, _, g]
        }), e[11] = d, e[12] = g, e[13] = _, e[14] = h) : h = e[14], h
    }
    l.default = d
}), 98)