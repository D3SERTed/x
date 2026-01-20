__d("PolarisLinkBuilder", ["ConstUriUtils", "CountryNames", "ISOCountryCode", "InstagramQueryParamsHelper", "PolarisExternalRoutes", "PolarisMultiSignupTypes", "PolarisRoutes", "PolarisSEO", "PolarisSavedPostsTypes", "PolarisUA", "PolarisUrlHelpers", "URI", "XPolarisExploreTopicsControllerRouteBuilder", "XPolarisMediaInsightsControllerRouteBuilder", "XPolarisPopularSearchControllerRouteBuilder", "isStringNullOrEmpty", "justknobx", "polarisGetPostFromGraphMediaInterface"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = ":",
        u = "https://www.instagram.com";

    function c() {
        return "/accounts/edit/"
    }

    function d(e) {
        return "" + o("PolarisRoutes").DIRECT_THREADS + e
    }

    function m(e) {
        return "" + o("PolarisRoutes").PARTNERSHIP_THREADS + e
    }

    function p(e) {
        return "/tv/upload/" + e + "/"
    }

    function _(e) {
        var t = e.id,
            n = e.slug,
            a = "" + o("PolarisRoutes").LOCATIONS_PATH + t + "/";
        return a = r("isStringNullOrEmpty")(n) ? a : "" + a + n + "/", a
    }

    function f(e, t) {
        var n = C(e);
        return n != null ? n : t === !0 ? M(e) : h(e)
    }

    function g(e) {
        return function(t, n) {
            var r = C(t);
            if (r != null) return r;
            if (b(t)) return f(t, n);
            var o = f(t, n);
            return e != null ? "/" + e + o : o
        }
    }

    function h(e) {
        var t = C(e);
        return t != null ? t : "/p/" + e + "/"
    }

    function y(e, t, n) {
        var r = C(t);
        if (r != null) return r;
        var a = (n == null ? void 0 : n.isVideo) === !0 || (n == null ? void 0 : n.productType) === o("polarisGetPostFromGraphMediaInterface").PRODUCT_TYPE_CLIPS ? "reel" : "p";
        if (b(t)) return a === "reel" ? M(t) : h(t);
        var i = e != null ? "/" + e + "/" : "/";
        return "" + i + a + "/" + t + "/"
    }

    function C(e) {
        var t = r("PolarisSEO").post_shortcode_to_uri_mapping != null ? r("PolarisSEO").post_shortcode_to_uri_mapping[e] : null;
        return t == null ? null : new URL(t).pathname
    }

    function b(e) {
        return r("PolarisSEO").post_shortcode_to_remove_username != null && r("PolarisSEO").post_shortcode_to_remove_username.includes(e)
    }

    function v(e, t) {
        return r("XPolarisMediaInsightsControllerRouteBuilder").buildURL({
            boosted_id: t,
            media_id: e
        })
    }

    function S(e, t, n) {
        var r = "/p/" + e + "/" + (t ? "comments/" : "");
        return n ? o("InstagramQueryParamsHelper").appendQueryParams(r, n) : r
    }

    function R(e, t, n, r) {
        return r ? n != null ? "/p/" + e + "/comments/c/" + t + "/r/" + n + "/" : "/p/" + e + "/comments/c/" + t + "/" : n != null ? "/p/" + e + "/c/" + t + "/r/" + n + "/" : "/p/" + e + "/c/" + t + "/"
    }

    function L(e, t, n) {
        return R(e, t, null, n)
    }

    function E(e, t) {
        return "/linking/fundraiser?fundraiser_id=" + e + "&source_name=" + t
    }

    function k(e, t, n, r) {
        return R(e, t, n, r)
    }

    function I(e, t, n, r) {
        var o = "";
        return e != null && (o += "effect_id=" + encodeURIComponent(e)), t != null && (o !== "" && (o += "&"), o += "ch=" + encodeURIComponent(t)), n != null && (o !== "" && (o += "&"), o += "revision_id=" + encodeURIComponent(n)), r != null && (o !== "" && (o += "&"), o += "encoded_token=" + encodeURIComponent(r) + "&device_position=back"), o
    }

    function T(e, t, n) {
        if (e == null) return "";
        var o = I(null, t, n, null),
            a = o ? "/ar/" + e + "/?" + o : "/ar/" + e + "/",
            i = "/reels/effect/" + e;
        return r("justknobx")._("643") ? i : a
    }

    function D(e, t, n) {
        var r = I(null, t, n, null);
        return r ? "/ar/reels/" + e + "/?" + r : "/ar/reels/" + e + "/"
    }

    function x(e, t, n) {
        var r = I(e, t, n, null);
        return "/a/r/?" + r
    }

    function $(e) {
        return "/p/" + e + "/?chaining=true"
    }

    function P(e, t) {
        return "/p/" + e + "/?q=" + t
    }

    function N(e) {
        return "/tv/" + e + "/"
    }

    function M(e, t) {
        var n = C(e);
        return n != null ? n : t != null && !b(e) ? "/" + t + "/reel/" + e + "/" : "/reel/" + e + "/"
    }

    function w(e) {
        return "/reels/" + e + "/"
    }

    function A(e, t) {
        return "/popular/" + e + "/reels/" + t + "/"
    }

    function F(e) {
        return "/reels/audio/" + e + "/"
    }

    function O(e, t) {
        return "/reels/app/" + e + "/" + t + "/"
    }

    function B(e) {
        return "/" + e + "/"
    }

    function W(e, t) {
        return "" + B(e) + t + "/"
    }

    function q(e, t, n) {
        return n === o("PolarisSavedPostsTypes").SAVED_COLLECTION_TYPE.ALL_MEDIA_AUTO_COLLECTION ? "/" + e + "/saved/" + o("PolarisSavedPostsTypes").ALL_POSTS_SAVED_COLLECTION_PATH + "/" : n === o("PolarisSavedPostsTypes").SAVED_COLLECTION_TYPE.AUDIO_AUTO_COLLECTION ? "/" + e + "/saved/" + o("PolarisSavedPostsTypes").AUDIO_SAVED_COLLECTION_PATH + "/" : "/" + e + "/saved/" + t + "/" + n + "/"
    }

    function U(e) {
        return "/_u" + B(e)
    }

    function V(e) {
        return encodeURI("/explore/tags/" + e + "/")
    }

    function H(e) {
        var t = e.split(" ").join("-");
        return encodeURI("/_n/shop/products/" + t + "/")
    }

    function G(e) {
        var t = e.split(" ").join("-"),
            n = "shopping_search_SEO";
        return "shopping_home?destination=product_serp&query=" + t + "&title=" + t + "&prior_module=" + n
    }

    function z(e, t, n) {
        var r = I(e, t, n, null);
        return "instagram://reels-camera/?" + r
    }

    function j(e, t, n) {
        var r = I(e, t, n, null);
        return "instagram://story-camera/?" + r
    }

    function K(e, t) {
        var n = I(e, null, null, t);
        return "instagram://aradscamera/?" + n
    }

    function Q(e, t) {
        var n = I(e, null, null, t);
        return "/aradscamera/?" + n
    }

    function X(e, t, n) {
        var r = new URLSearchParams;
        return e != null && r.append("effect_id", e), t != null && r.append("ch", t), n != null && r.append("revision_id", n), r.append("src", "vc"), r.toString()
    }

    function Y(e, t, n) {
        var r = X(e, t, n);
        return "instagram://rtc-ar/?" + r
    }

    function J(e, t, n) {
        var r = X(e, t, n);
        return r ? "/ar/" + e + "/?" + r : "/ar/" + e + "/"
    }

    function Z(e, t, n, r) {
        var o = new URLSearchParams;
        return e != null && o.append("product_id", e), t != null && o.append("merchant_id", t), n != null && o.append("ch", n), r != null && o.append("revision_id", r), o.toString()
    }

    function ee(e, t, n, r) {
        var o = Z(e, t, n, r);
        return "instagram://shopping_camera/?" + o
    }

    function te(e, t, n, r) {
        var o = Z(null, t, n, r);
        return "/ar/shopping/" + e + "/?" + o
    }

    function ne(e) {
        return "/stories/" + e + "/"
    }

    function re(e, t, n) {
        var r = "/stories/" + e + "/" + t + "/";
        return o("InstagramQueryParamsHelper").appendQueryParams(r, babelHelpers.extends({}, n))
    }

    function oe(e) {
        return "/stories/direct/" + e + "/"
    }

    function ae(e) {
        var t = typeof e == "string" ? e : e.toString(),
            n = t.split(s),
            r = n.length > 1 ? n[1] : n[0];
        return "/stories/highlights/" + r + "/"
    }

    function ie(e, t) {
        var n = e;
        return n != null && n.startsWith("/accounts/login/") && (n = ""), o("InstagramQueryParamsHelper").appendQueryParams(o("PolarisRoutes").LOGIN_PATH, r("isStringNullOrEmpty")(n) ? babelHelpers.extends({}, t) : babelHelpers.extends({}, {
            next: n
        }, t))
    }

    function le(e) {
        return "/" + e + "/following/"
    }

    function se(e) {
        return "/" + e + "/hashtag_following/"
    }

    function ue(e, t) {
        return "/" + e + "/live/" + (t != null ? t : "")
    }

    function ce(e) {
        return "/" + e + "/similar_accounts/"
    }

    function de(e) {
        return "/" + e + "/related_profiles/"
    }

    function me(e) {
        return "/categories/accounts/" + e.toLowerCase().replace(/_/g, "-") + "/"
    }

    function pe() {
        return o("PolarisUA").isMobile() ? "" + o("PolarisRoutes").SIGNUP_PATH + o("PolarisMultiSignupTypes").getFirstStep() : o("PolarisRoutes").EMAIL_SIGNUP_PATH
    }

    function _e(e) {
        return o("PolarisRoutes").KEYWORD_SEARCH_EXPLORE_PATH + "?q=" + encodeURIComponent(e)
    }

    function fe(e, t) {
        var n = o("PolarisUrlHelpers").slugify(t);
        return r("XPolarisExploreTopicsControllerRouteBuilder").buildUri(babelHelpers.extends({
            tid: e
        }, n !== "" && {
            slug: n
        })).toString()
    }

    function ge(e, t) {
        return r("XPolarisPopularSearchControllerRouteBuilder").buildUri(babelHelpers.extends({
            keyword: e
        }, t !== void 0 && {
            utm_source: t
        })).toString()
    }

    function he(e) {
        return o("PolarisRoutes").EXPLORE_SERP_TOP_RESULTS_PATH + "?q=" + encodeURIComponent(e)
    }

    function ye(e) {
        return _e(e)
    }

    function Ce(t, n) {
        return new(e || (e = r("URI")))(t).addQueryData({
            URLs1: n
        }).toString()
    }

    function be(e) {
        var t = JSON.stringify({
                content_urls: e
            }),
            n = JSON.stringify({
                content_urls: e,
                counterfeitredirect: t
            });
        return JSON.stringify({
            submit_copyright_report: t,
            submit_tm_report: n
        })
    }

    function ve(e, t) {
        var n = JSON.stringify({
                content_url: t,
                whatcountry: e
            }),
            r = JSON.stringify({
                content_url: t,
                crtformredirect: n,
                whatcountry: e
            }),
            o = JSON.stringify({
                content_url: t,
                crtformredirect: r
            }),
            a = JSON.stringify({
                Jurisdiction: e,
                URLs: t
            });
        return JSON.stringify({
            erasure_cf_redirect: a,
            ipr_cf_redirect: o
        })
    }

    function Se(t, n, o) {
        var a = o != null ? encodeURIComponent(r("CountryNames")[r("ISOCountryCode")[o]]) : o,
            i = be(n),
            l = ve(a, n),
            s = JSON.stringify({
                URLs1: n,
                gb_country: a
            }),
            u = JSON.stringify({
                URLs1: n
            });
        return new(e || (e = r("URI")))(t).addQueryData({
            Defamation_CF_redirect: s,
            Erasure_Redirect: l,
            French_IG_LRRP_redirect: u,
            IP_CF_redirect: i,
            LOBComment3: n,
            URLs1: n,
            gb_country: a
        }).toString()
    }

    function Re(t, n) {
        return new(e || (e = r("URI")))(t).addQueryData({
            URLs1: n
        }).toString()
    }

    function Le(t, n) {
        return new(e || (e = r("URI")))(t).addQueryData({
            broadcast_channel_id: n
        }).toString()
    }

    function Ee(e) {
        return o("ConstUriUtils").getUriOrThrow("" + o("PolarisRoutes").TERMS_START_PATH + e)
    }

    function ke() {
        return o("ConstUriUtils").getUriOrThrow(o("PolarisExternalRoutes").FAMILY_CENTER_HOME_PATH)
    }

    function Ie(e, t, n, r, o) {
        return "ms-windows-store://pdp/?productid=9nblggh5l9xt&referrer=appbadge&source=" + e + "&mode=mini&pos=" + [t, n, r, o].join()
    }

    function Te(e) {
        return o("ConstUriUtils").getUriOrThrow((o("PolarisUA").isMobile() ? o("PolarisExternalRoutes").BILLING_HUB_MSITE_PATH : o("PolarisExternalRoutes").BILLING_HUB_DESKTOP_PATH) + "asset_id=" + e)
    }
    l.BASE_INSTAGRAM_URL = u, l.buildEditProfileLink = c, l.buildDirectThreadLink = d, l.buildPartnershipThreadLink = m, l.buildFelixEditUploadLink = p, l.buildLocationLink = _, l.buildDynamicMediaLink = f, l.buildDynamicUsernameMediaLink = g, l.buildMediaLink = h, l.buildUsernameMediaLink = y, l.extractPathFromUrl = C, l.removeUsernameFromUrl = b, l.buildImmersiveMediaInsightsLink = v, l.buildMediaCommentsLink = S, l.buildCommentPermalink = L, l.buildFundraiserPermalink = E, l.buildReplyPermalink = k, l.buildEffectPreviewLink = T, l.buildReelsEffectPreviewLink = D, l.buildLegacyEffectPreviewLink = x, l.buildChainingMediaLink = $, l.buildChainingMediaLinkForKeyword = P, l.buildFelixMediaLink = N, l.buildClipsMediaLink = M, l.buildClipsImmersiveMediaLink = w, l.buildPopularSearchReelsTabMediaLink = A, l.buildClipsAudioPageLink = F, l.buildClipsAppPageLink = O, l.buildUserLink = B, l.buildUserPathLink = W, l.buildUserSavedCollectionLink = q, l.buildUserLinkForAndroid = U, l.buildTagLink = V, l.buildAndroidIGShoppingSearchResultPageLink = H, l.buildIOSIGShoppingSearchResultPageLink = G, l.buildIOSReelsCameraLink = z, l.buildIOSStoryCameraLink = j, l.buildIOSOneCameraLink = K, l.buildAndroidOneCameraLink = Q, l.buildIOSRtcEffectLink = Y, l.buildRtcAREffectLink = J, l.buildIOSShoppingCameraLink = ee, l.buildShoppingAREffectLink = te, l.buildUserStoryLink = ne, l.buildUserStoryLinkWithMediaId = re, l.buildDirectUserStoryLink = oe, l.buildHighlightStoryLink = ae, l.buildLoginLink = ie, l.buildUserFollowingLink = le, l.buildUserHashtagFollowingLink = se, l.buildUserLiveLink = ue, l.buildUserSimilarAccountsLink = ce, l.buildUserRelatedProfilesLink = de, l.buildBusinessCategoryPageLink = me, l.buildSignupLink = pe, l.buildKeywordSearchExploreLink = _e, l.buildExploreTopicLink = fe, l.buildPopularSearchKeywordLink = ge, l.buildExploreSERPTopResultsLink = he, l.getKeywordSearchResultLink = ye, l.buildLegalReportLink = Ce, l.buildIPParams = be, l.buildErasureRedirectParams = ve, l.buildDSALegalReportLink = Se, l.buildLoggedOutReportLink = Re, l.buildLoggedOutReportChannelLink = Le, l.buildGdprConsentLink = Ee, l.buildFamilyCenterLink = ke, l.buildMicrosoftPopupStoreLink = Ie, l.buildBillingHubLink = Te
}), 98)