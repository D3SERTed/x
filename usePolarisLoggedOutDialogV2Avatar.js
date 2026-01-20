__d("usePolarisLoggedOutDialogV2Avatar", ["ix", "IGCoreImage.react", "IGDSIconButton.react", "InstagramODS", "PolarisAppInstallStrings", "PolarisFaceSwarm.next.react", "PolarisLoggedOutCtaClickLogger", "PolarisLoggedOutIntentDialogIllustrations.react", "PolarisSenderNameHelpers", "PolarisUA", "PolarisUserAvatar.react", "react", "react-compiler-runtime", "usePolarisFBConnectedUser", "usePolarisLogCTAImpressionWhenViewedRef.react", "usePolarisLoggedInFBUserForDialogs", "usePolarisOneTapLoginInfo", "usePolarisOneTapLoginInfoSSRSafe", "usePolarisOpenApp", "usePolarisPageID"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = e.useCallback,
        d = {
            icon: {
                height: "x5yr21d",
                width: "xh8yej3",
                $$css: !0
            }
        },
        m = 96;

    function p(e, t) {
        switch (e) {
            case "logged_out_megaphone_signup":
            case "mweb_dynamic_landing_dialog":
            case "more_lox_profile_header_bio":
            case "post_username_click":
                return !0;
            case "profile_post":
                return t !== "non_rebound_login_dialog";
            default:
                return !1
        }
    }

    function _(e) {
        var t = o("react-compiler-runtime").c(6),
            n = e.handleAppClick,
            a = e.profilePictureUrl,
            i = e.trigger,
            l = e.username,
            s;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (s = {
            isDismissible: !0
        }, t[0] = s) : s = t[0];
        var c = r("usePolarisLogCTAImpressionWhenViewedRef.react")("logged_out_dialog_v2_avatar", s, i),
            d;
        return t[1] !== c || t[2] !== n || t[3] !== a || t[4] !== l ? (d = u.jsx(r("PolarisUserAvatar.react"), {
            isLink: !1,
            onClick: n,
            profilePictureUrl: a,
            ref: c,
            size: m,
            username: l
        }), t[1] = c, t[2] = n, t[3] = a, t[4] = l, t[5] = d) : d = t[5], d
    }

    function f(e, t, n, a, i, l, c) {
        var m = o("react-compiler-runtime").c(37),
            f = r("usePolarisFBConnectedUser")(),
            g = r("usePolarisLoggedInFBUserForDialogs")(),
            h = r("usePolarisPageID")(),
            y = r("usePolarisOpenApp")(),
            C;
        m[0] !== h || m[1] !== y || m[2] !== t ? (C = function(n) {
            n && n.preventDefault(), o("PolarisUA").isDesktop() && r("InstagramODS").incr("web.desktop.app_open_click.useDialogAvatarBase"), o("PolarisLoggedOutCtaClickLogger").logLoggedOutCtaClickEvent("app_open", t, h, {
                isDismissible: !0
            }), y()
        }, m[0] = h, m[1] = y, m[2] = t, m[3] = C) : C = m[3];
        var b = C,
            v;
        m[4] === Symbol.for("react.memo_cache_sentinel") ? (v = {
            isDismissible: !0
        }, m[4] = v) : v = m[4];
        var S = r("usePolarisLogCTAImpressionWhenViewedRef.react")("logged_out_dialog_v2_avatar", v, "starter_pack_profile_pic"),
            R = function(t) {
                return u.jsx(r("PolarisFaceSwarm.next.react"), {
                    ref: S,
                    userProfilePicUrls: t
                })
            },
            L;
        m[5] === Symbol.for("react.memo_cache_sentinel") ? (L = {
            isDismissible: !0
        }, m[5] = L) : L = m[5];
        var E = r("usePolarisLogCTAImpressionWhenViewedRef.react")("logged_out_dialog_v2_avatar", L, "ig_square_logo"),
            k;
        m[6] !== b ? (k = function(t) {
            return b(t)
        }, m[6] = b, m[7] = k) : k = m[7];
        var I;
        m[8] === Symbol.for("react.memo_cache_sentinel") ? (I = u.jsx(r("IGCoreImage.react"), {
            alt: o("PolarisAppInstallStrings").GO_TO_THE_APP,
            src: {
                light: s("879111")
            }
        }), m[8] = I) : I = m[8];
        var T;
        m[9] !== E || m[10] !== k ? (T = u.jsx(r("IGDSIconButton.react"), {
            "data-testid": void 0,
            innerRef: E,
            onClick: k,
            padding: 0,
            xstyle: d.icon,
            children: I
        }), m[9] = E, m[10] = k, m[11] = T) : T = m[11];
        var D = T,
            x;
        m[12] !== b ? (x = function(t, n, r) {
            return u.jsx(_, {
                handleAppClick: b,
                profilePictureUrl: t,
                trigger: r,
                username: n
            })
        }, m[12] = b, m[13] = x) : x = m[13];
        var $ = x;
        if (c != null && c.starterPackProfilePicArray != null) return R(c.starterPackProfilePicArray);
        if (l != null && l.username != null) {
            var P;
            return m[14] !== $ || m[15] !== l.profilePicUrl || m[16] !== l.username ? (P = $(l.profilePicUrl, l.username, "one_tap_login"), m[14] = $, m[15] = l.profilePicUrl, m[16] = l.username, m[17] = P) : P = m[17], P
        } else if (f != null && f.username != null) {
            var N;
            return m[18] !== $ || m[19] !== f.profilePictureUrl || m[20] !== f.username ? (N = $(f.profilePictureUrl, f.username, "fb_connect"), m[18] = $, m[19] = f.profilePictureUrl, m[20] = f.username, m[21] = N) : N = m[21], N
        } else if (i != null && o("PolarisSenderNameHelpers").isCurrentPageEligibleForSenderName(i, h, a, e)) {
            var M, w = (M = i.profilePicUrlHd) != null ? M : i.profilePicUrl,
                A;
            return m[22] !== $ || m[23] !== i.username || m[24] !== w ? (A = $(w, i.username, "sharer_info"), m[22] = $, m[23] = i.username, m[24] = w, m[25] = A) : A = m[25], A
        } else if (g != null && g.profile_name != null) {
            var F;
            return m[26] !== $ || m[27] !== g.profile_name || m[28] !== g.profile_pic_url ? (F = $(g.profile_pic_url, g.profile_name, "logged_in_fb_user"), m[26] = $, m[27] = g.profile_name, m[28] = g.profile_pic_url, m[29] = F) : F = m[29], F
        } else if (n != null && !p(n, t)) {
            var O;
            if (m[30] !== D || m[31] !== n) {
                var B;
                O = (B = o("PolarisLoggedOutIntentDialogIllustrations.react").getIntentDialogIllustration(n)) != null ? B : D, m[30] = D, m[31] = n, m[32] = O
            } else O = m[32];
            return O
        } else if (e != null) {
            var W = e.profilePictureUrlHd != null && e.profilePictureUrlHd !== "" ? e.profilePictureUrlHd : e.profilePictureUrl,
                q;
            return m[33] !== $ || m[34] !== e.username || m[35] !== W ? (q = $(W, e.username, "page_owner"), m[33] = $, m[34] = e.username, m[35] = W, m[36] = q) : q = m[36], q
        }
        return D
    }

    function g(e, t, n, o, a, i) {
        var l = r("usePolarisOneTapLoginInfo")();
        return f(e, t, n, o, a, l, i)
    }

    function h(e, t, n, o, a) {
        var i = r("usePolarisOneTapLoginInfoSSRSafe")();
        return f(e, t, n, o, a, i)
    }
    l.usePolarisLoggedOutDialogV2Avatar = g, l.usePolarisLoggedOutDialogV2AvatarSSRSafe = h
}), 98)