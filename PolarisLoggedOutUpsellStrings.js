__d("PolarisLoggedOutUpsellStrings", ["fbt", "CometRelay", "InstagramODS", "PolarisAppInstallGuideStrings", "PolarisAppInstallStrings", "PolarisAuthStrings", "PolarisLandingFormUtils", "PolarisLoggedOutLoginConstants", "PolarisLoggedOutUpsellStringsNameForDisplay_user.graphql", "PolarisSenderNameHelpers", "PolarisUA", "react", "stylex"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u, c, d = c || (c = o("react")),
        m = s._( /*BTDS*/ "Log in"),
        p = s._( /*BTDS*/ "Log in to continue."),
        _ = s._( /*BTDS*/ "Sign up"),
        f = s._( /*BTDS*/ "sign up"),
        g = s._( /*BTDS*/ "Log into Instagram"),
        h = s._( /*BTDS*/ "Log in to see photos and videos from friends and discover other accounts you'll love."),
        y = s._( /*BTDS*/ "Discover more free photos when you sign up."),
        C = s._( /*BTDS*/ "Discover more photos and videos from this account."),
        b = s._( /*BTDS*/ "Sign up for Instagram"),
        v = s._( /*BTDS*/ "See what your friends are up to and connect with the things you love.");

    function S(e) {
        return s._( /*BTDS*/ "See more from {username}", [s._param("username", e)])
    }

    function R(e) {
        return e == null || e === "" ? g : s._( /*BTDS*/ "Continue as {fb_username}", [s._param("fb_username", e)])
    }
    var L = s._( /*BTDS*/ "friends");

    function E(e) {
        return s._( /*BTDS*/ "Have fun with {friends}", [s._param("friends", d.jsx("span", {
            style: {
                color: e
            },
            children: L
        }))])
    }

    function k() {
        return s._( /*BTDS*/ "Spread the {joy}", [s._param("joy", d.jsx("span", babelHelpers.extends({}, (u || (u = r("stylex"))).props(o("PolarisLandingFormUtils").styles.instagramGradient), {
            children: s._( /*BTDS*/ "joy")
        })))])
    }
    var I = s._( /*BTDS*/ "Send photos, videos, selfie stickers, and other messaging effects."),
        T = s._( /*BTDS*/ "Express");

    function D(e) {
        return s._( /*BTDS*/ "{Express} yourself", [s._param("Express", d.jsx("span", {
            style: {
                color: e
            },
            children: T
        }))])
    }

    function x() {
        return s._( /*BTDS*/ "Express who {you are}", [s._param("you are", d.jsx("span", babelHelpers.extends({}, (u || (u = r("stylex"))).props(o("PolarisLandingFormUtils").styles.instagramGradient), {
            children: s._( /*BTDS*/ "you are")
        })))])
    }
    var $ = s._( /*BTDS*/ "Share photos and videos of things that matter to you."),
        P = s._( /*BTDS*/ "Share a little about yourself on your Instagram profile."),
        N = s._( /*BTDS*/ "See everything from the latest updates to everyday moments."),
        M = 14,
        w = 20;

    function A(e) {
        if (Array.from(e).length > w) return !1;
        for (var t = new RegExp("[a-zA-Z0-9 ,.'_-]"), n = 0; n < e.length; n++) {
            var r = e.charCodeAt(n);
            if (!t.test(e.charAt(n)) && !(r >= 768 && r <= 879)) return !1
        }
        return !0
    }

    function F(e) {
        var t = e == null ? void 0 : e.fullName;
        return t != null && (e == null ? void 0 : e.isVerified) === !0 && A(t) ? t : e == null ? void 0 : e.username
    }

    function O(t) {
        var r = o("CometRelay").useFragment(e !== void 0 ? e : e = n("PolarisLoggedOutUpsellStringsNameForDisplay_user.graphql"), t);
        if (r == null) return null;
        var a = r.full_name,
            i = r.is_verified,
            l = r.username;
        return a != null && i === !0 && A(a) ? a : l
    }

    function B(e, t) {
        return e == null ? null : e.length <= t ? e : e.substr(0, t - 1) + "\u2026"
    }

    function W(e, t) {
        return G(t != null ? t : e)
    }

    function q(e, t) {
        return z(t != null ? t : e)
    }

    function U(e, t, n, r, a, i, l, u, c, d, m, p) {
        if (t === "locationPage") return o("PolarisAppInstallGuideStrings").LOCATION_PAGE_STICKY_BANNER_UPSELL_HEADER;
        var _ = e ? M : w,
            f = B(n == null ? void 0 : n.username, _);
        if (p != null) {
            var h;
            return o("PolarisLoggedOutLoginConstants").getContentTextFromIntentSource(p, (h = f != null ? f : r) != null ? h : a)
        }
        if (f != null) {
            if (e) return t === "postPage" && (r != null || a != null) && i === l && o("PolarisSenderNameHelpers").shouldShowSenderName(t) ? G(a) : o("PolarisAppInstallStrings").stickyBannerHeader(f);
            switch (t) {
                case "profilePage":
                case "postPage":
                    return u != null ? s._( /*BTDS*/ "{header}", [s._param("header", u)]) : c === !0 && (n == null ? void 0 : n.username) != null ? o("PolarisAppInstallStrings").followHeader(n == null ? void 0 : n.username) : t === "postPage" && (r != null || a != null) && i === l && o("PolarisSenderNameHelpers").shouldShowSenderName(t) ? W(r, a) : m === !0 && d === "app_dialog" ? o("PolarisAppInstallStrings").getHeaderTextForIGLite() : o("PolarisUA").isMobile() ? o("PolarisAppInstallStrings").SEE_MORE_POSTS_GUIDE_HEADER_V2 : d === "content_blocking_sign_up_dialog" ? o("PolarisAuthStrings").SIGN_UP_HEADER_VALUE_PROP : o("PolarisAuthStrings").LOGIN_HEADER_VALUE_PROP
            }
        }
        return o("PolarisUA").isMobile() ? o("PolarisAppInstallGuideStrings").GUIDE_HEADER_COPY : d === "content_blocking_sign_up_dialog" ? o("PolarisAppInstallStrings").SIGNUP_UP_FOR_INSTAGRAM_APP : g
    }

    function V(e, t, n, a, i, l, u, c, d, m, p) {
        var _ = B(t == null ? void 0 : t.username, w);
        if (p != null) {
            var f;
            return o("PolarisLoggedOutLoginConstants").getContentSubtextFromIntentSource(p, (f = _ != null ? _ : n) != null ? f : a)
        }
        if (_ != null) switch (e) {
            case "profilePage":
            case "postPage":
                return u != null ? s._( /*BTDS*/ "{body}", [s._param("body", u)]) : m === !0 && o("PolarisUA").isMobile() ? N : e === "postPage" && (n != null || a != null) && i === l && o("PolarisSenderNameHelpers").shouldShowSenderName(e) ? q(n, a) : d && c === "app_dialog" ? (r("InstagramODS").incr("web.iglite.value_props.app_dialog.page_is_profile_or_post"), o("PolarisAppInstallStrings").seeMorePostsGuideBodyForIGLite(_)) : o("PolarisAppInstallStrings").seeMorePostsGuideBody(_)
        }
        return d && c === "app_dialog" && r("InstagramODS").incr("web.iglite.value_props.app_dialog.page_is_other_than_profile_or_post"), o("PolarisUA").isMobile() ? o("PolarisAppInstallGuideStrings").GUIDE_BODY_TEXT_V2 : c === "content_blocking_sign_up_dialog" ? v : h
    }
    var H = s._( /*BTDS*/ "Keep watching in the app");

    function G(e) {
        return s._( /*BTDS*/ "Join {name} on Instagram", [s._param("name", e)])
    }

    function z(e) {
        return s._( /*BTDS*/ "See photos, videos and more from {name}.", [s._param("name", e)])
    }
    var j = s._( /*BTDS*/ "Related searches");

    function K(e) {
        return s._( /*BTDS*/ "See this post in the app by following {username}", [s._param("username", e)])
    }
    l.LOGIN_BUTTON_TEXT = m, l.LOGIN_TO_CONTINUE_TEXT = p, l.SIGNUP_BUTTON_SENTENCE_CASE_TEXT = _, l.SIGNUP_BUTTON_TEXT_LOWER_CASE_TEXT = f, l.DEFAULT_TITLE_LOG_IN = g, l.DEFAULT_BODY_LOG_IN = h, l.ZERO_RATING_BODY = y, l.SIDECAR_UPSELL_BODY = C, l.DEFAULT_TITLE_SIGN_UP = b, l.DEFAULT_BODY_SIGN_UP = v, l.getSeeMoreFrom = S, l.getContinueWithFB = R, l.getLandingUpsellDirectTabHeader = E, l.getLandingUpsellDirectTabHeaderV2 = k, l.LANDING_UPSELL_DIRECT_TAB_BODY = I, l.getLandingUpsellProfileTabHeader = D, l.getLandingUpsellProfileTabHeaderV2 = x, l.LANDING_UPSELL_PROFILE_TAB_BODY = $, l.LANDING_UPSELL_PROFILE_TAB_BODY_V2 = P, l.proAccountHalfSheetUpsellBody = N, l.isValidDisplayName = A, l.getNameForDisplay = F, l.usePolarisLoggedOutNameForDisplay = O, l.getUpsellHeaderCopy = U, l.getUpsellBodyCopy = V, l.KEEP_WATCHING_TEXT = H, l.joinSharerHeaderText = G, l.seePhotosFromFullNameBodyText = z, l.RELATED_SEARCHES_TEXT = j, l.getPrivatePostLandingPageHeaderText = K
}), 226)