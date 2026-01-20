__d("PolarisLoggedOutAppSheetInnerContent.react", ["ix", "IGCoreImage.react", "IGDSBox.react", "IGDSButton.react", "IGDSIconButton.react", "IGDSTextVariants.react", "InstagramODS", "PolarisAppInstallStrings", "PolarisAuthStrings", "PolarisConsentQEHelpers", "PolarisConsentStrings.react", "PolarisLinkBuilder", "PolarisLoggedOutAppSheetInnerContentText.react", "PolarisLoggedOutCtaClickLogger", "PolarisLoggedOutDialogUserAvatarContainer.react", "PolarisLoggedOutUtils", "PolarisProfilePostsActions", "PolarisReactRedux.react", "PolarisUA", "PolarisUseAppPill.react", "PolarisUserAvatar.react", "polarisUserSelectors", "qex", "react", "react-compiler-runtime", "usePolarisCentralizedUpsellState", "usePolarisOpenApp", "usePolarisPageID"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = e,
        d = c.useCallback,
        m = c.useEffect,
        p = 86,
        _ = 4,
        f = {
            icon: {
                height: "x5yr21d",
                width: "xh8yej3",
                $$css: !0
            }
        };

    function g(e) {
        var t = o("react-compiler-runtime").c(51),
            n = e.intentSource,
            a = e.variantShown,
            i = e.variantShownV2,
            l = r("usePolarisPageID")(),
            c = r("usePolarisCentralizedUpsellState")(),
            d = c[0],
            g = d.isProfileOrPostPage,
            C = d.lastViewedOwnerID,
            b;
        t[0] !== g || t[1] !== C ? (b = function(t) {
            return g && C != null ? o("polarisUserSelectors").maybeGetUserById(t, C) : null
        }, t[0] = g, t[1] = C, t[2] = b) : b = t[2];
        var v = o("PolarisReactRedux.react").useSelector(b),
            S = o("PolarisReactRedux.react").useSelector(y),
            R = S.currentPostId,
            L = S.sharerInformation,
            E = o("PolarisReactRedux.react").useDispatch(),
            k, I;
        t[3] !== E || t[4] !== C ? (k = function() {
            C != null && E(o("PolarisProfilePostsActions").requestProfilePosts(C))
        }, I = [E, C], t[3] = E, t[4] = C, t[5] = k, t[6] = I) : (k = t[5], I = t[6]), m(k, I);
        var T = r("usePolarisOpenApp")(),
            D;
        t[7] !== l || t[8] !== T || t[9] !== i ? (D = function(t) {
            t && t.preventDefault(), o("PolarisLoggedOutCtaClickLogger").logLoggedOutCtaClickEvent("app_open", i, l, {
                isDismissible: !0
            }), o("PolarisUA").isDesktop() && r("InstagramODS").incr("web.desktop.app_open_click.PolarisLoggedOutAppSheetInnerContent"), T()
        }, t[7] = l, t[8] = T, t[9] = i, t[10] = D) : D = t[10];
        var x = D,
            $ = h,
            P;
        if (t[11] !== (v == null ? void 0 : v.isProfessionalAccount)) {
            var N;
            P = (N = v == null ? void 0 : v.isProfessionalAccount) != null && N ? r("qex")._("471") : null, t[11] = v == null ? void 0 : v.isProfessionalAccount, t[12] = P
        } else P = t[12];
        var M = P,
            w;
        t[13] !== l || t[14] !== T || t[15] !== i ? (w = function(t) {
            t && t.preventDefault(), o("PolarisLoggedOutCtaClickLogger").logLoggedOutCtaClickEvent("follow", i, l, {
                isDismissible: !0
            }), T(), $()
        }, t[13] = l, t[14] = T, t[15] = i, t[16] = w) : w = t[16];
        var A = w,
            F;
        t[17] !== A || t[18] !== M || t[19] !== i ? (F = function() {
            return M === "primary" ? u.jsx(r("IGDSBox.react"), {
                alignItems: "center",
                justifyContent: "center",
                minHeight: 40,
                width: "100%",
                children: u.jsx(r("IGDSButton.react"), {
                    fullWidth: !0,
                    label: o("PolarisAppInstallStrings").FOLLOW,
                    onClick: A,
                    variant: "primary"
                })
            }) : u.jsx(r("PolarisUseAppPill.react"), {
                ctaTypeV2: i,
                isDismissible: !0,
                triggerDismiss: $
            })
        }, t[17] = A, t[18] = M, t[19] = i, t[20] = F) : F = t[20];
        var O = F,
            B;
        t[21] !== l || t[22] !== A || t[23] !== T || t[24] !== M || t[25] !== i ? (B = function() {
            return M === "primary" ? u.jsx(r("IGDSBox.react"), {
                alignItems: "center",
                justifyContent: "center",
                minHeight: 40,
                width: "100%",
                children: u.jsx(r("IGDSButton.react"), {
                    fullWidth: !0,
                    label: o("PolarisAppInstallStrings").OPEN_APP,
                    onClick: function() {
                        o("PolarisLoggedOutCtaClickLogger").logLoggedOutCtaClickEvent("app_open", i, l, {
                            isDismissible: !0
                        }), T(), $()
                    },
                    variant: "primary_link"
                })
            }) : M === "secondary" ? u.jsx(r("IGDSBox.react"), {
                alignItems: "center",
                justifyContent: "center",
                minHeight: 40,
                width: "100%",
                children: u.jsx(r("IGDSButton.react"), {
                    fullWidth: !0,
                    label: o("PolarisAppInstallStrings").FOLLOW,
                    onClick: A,
                    variant: "primary_link"
                })
            }) : u.jsx(r("IGDSBox.react"), {
                alignItems: "center",
                justifyContent: "center",
                minHeight: 40,
                width: "100%",
                children: u.jsx(r("IGDSButton.react"), {
                    fullWidth: !0,
                    href: o("PolarisLinkBuilder").buildSignupLink(),
                    label: o("PolarisAuthStrings").RATE_LIMITING_MODAL_SIGNUP_CTA,
                    onClick: function() {
                        o("PolarisLoggedOutCtaClickLogger").logLoggedOutCtaClickEvent("signup", i, l, {
                            isDismissible: !0
                        }), $()
                    },
                    variant: "primary_link"
                })
            })
        }, t[21] = l, t[22] = A, t[23] = T, t[24] = M, t[25] = i, t[26] = B) : B = t[26];
        var W = B,
            q;
        t[27] !== l || t[28] !== v || t[29] !== R || t[30] !== x || t[31] !== (L == null ? void 0 : L.profilePicUrl) || t[32] !== (L == null ? void 0 : L.sharedMediaId) || t[33] !== (L == null ? void 0 : L.username) ? (q = u.jsx(r("PolarisLoggedOutDialogUserAvatarContainer.react"), {
            avatarBorderSize: _,
            avatarSize: p,
            "data-testid": void 0,
            children: v != null ? u.jsx(r("PolarisUserAvatar.react"), {
                isLink: !1,
                onClick: function(t) {
                    return x(t)
                },
                profilePictureUrl: l === "postPage" && R === (L == null ? void 0 : L.sharedMediaId) && (L == null ? void 0 : L.profilePicUrl) != null ? L == null ? void 0 : L.profilePicUrl : v.profilePictureUrl,
                size: p,
                username: (L == null ? void 0 : L.username) != null ? L == null ? void 0 : L.username : v.username
            }) : u.jsx(r("IGDSBox.react"), {
                alignItems: "center",
                color: "primaryBackground",
                height: p,
                justifyContent: "center",
                shape: "circle",
                width: p,
                children: u.jsx(r("IGDSIconButton.react"), {
                    "data-testid": void 0,
                    onClick: function(t) {
                        return x(t)
                    },
                    padding: 0,
                    xstyle: f.icon,
                    children: u.jsx(r("IGCoreImage.react"), {
                        alt: o("PolarisAppInstallStrings").GO_TO_THE_APP,
                        objectFit: "cover",
                        src: {
                            light: s("879114")
                        }
                    })
                })
            })
        }), t[27] = l, t[28] = v, t[29] = R, t[30] = x, t[31] = L == null ? void 0 : L.profilePicUrl, t[32] = L == null ? void 0 : L.sharedMediaId, t[33] = L == null ? void 0 : L.username, t[34] = q) : q = t[34];
        var U = M != null,
            V;
        t[35] !== n || t[36] !== U || t[37] !== a ? (V = u.jsx(r("PolarisLoggedOutAppSheetInnerContentText.react"), {
            ctaType: a,
            intentSource: n,
            useProAccountUpsell: U
        }), t[35] = n, t[36] = U, t[37] = a, t[38] = V) : V = t[38];
        var H;
        t[39] !== O ? (H = O(), t[39] = O, t[40] = H) : H = t[40];
        var G;
        t[41] !== W ? (G = W(), t[41] = W, t[42] = G) : G = t[42];
        var z;
        t[43] === Symbol.for("react.memo_cache_sentinel") ? (z = o("PolarisConsentQEHelpers").shouldShowIPFingerPrintingDisclosure() && u.jsx(r("IGDSBox.react"), {
            marginBottom: 6,
            marginTop: 3,
            children: u.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
                color: "secondaryText",
                textAlign: "center",
                children: o("PolarisConsentStrings.react").INSTAGRAM_TERMS_OF_USE_AND_PRIVACY_POLICY_TEXT
            })
        }), t[43] = z) : z = t[43];
        var j;
        t[44] !== V || t[45] !== H || t[46] !== G ? (j = u.jsxs(r("IGDSBox.react"), {
            marginTop: 3,
            paddingX: 4,
            children: [V, H, G, z]
        }), t[44] = V, t[45] = H, t[46] = G, t[47] = j) : j = t[47];
        var K;
        return t[48] !== q || t[49] !== j ? (K = u.jsxs(u.Fragment, {
            children: [q, j]
        }), t[48] = q, t[49] = j, t[50] = K) : K = t[50], K
    }

    function h() {
        o("PolarisLoggedOutUtils").setLoggedOutCTADismissed()
    }

    function y(e) {
        return e.upsell
    }
    l.default = g
}), 98)