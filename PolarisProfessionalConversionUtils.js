__d("PolarisProfessionalConversionUtils", ["InstagramQueryParamsHelper", "PolarisProfessionalAccountLoggerUtils", "URI", "polarisIsInternalURIString", "vulture"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = 250,
        u = 3,
        c = 12,
        d = 3e4,
        m = new Set(["business_basic", "business_manage_comments", "business_manage_messages", "business_content_publish", "instagram_business_basic", "instagram_business_manage_comments", "instagram_business_manage_messages", "instagram_business_content_publish", "instagram_business_manage_insights"]),
        p = Object.freeze({
            account_type_selection: "account_type_selection",
            business_login_info: "business_login_info",
            choose_category: "choose_category",
            confirmation: "confirmation",
            context: "context",
            edit_contact_info: "edit_contact_info",
            init: "init",
            intro: "intro"
        }),
        _ = Object.freeze({
            business: "business",
            media_creator: "media_creator",
            personal: "personal",
            unknown: "unknown"
        });

    function f(e) {
        switch (e) {
            case _.media_creator:
                return "3";
            case _.business:
                return "2";
            case _.personal:
                return "1";
            case _.unknown:
            default:
                return "0"
        }
    }

    function g(e) {
        switch (e) {
            case 3:
                return _.media_creator;
            case 2:
                return _.business;
            case 1:
                return _.personal;
            case 0:
            default:
                return r("vulture")("uvFMr22ZcrLC1D7rGE3ll-lgc5s="), _.unknown
        }
    }

    function h(e, t) {
        if (t === void 0 && (t = !1), t) return o("PolarisProfessionalAccountLoggerUtils").Flow.interest_account_conversion;
        switch (e) {
            case _.media_creator:
                return o("PolarisProfessionalAccountLoggerUtils").Flow.creator_conversion;
            case _.business:
                return o("PolarisProfessionalAccountLoggerUtils").Flow.business_conversion;
            case _.personal:
            case _.unknown:
            default:
                return o("PolarisProfessionalAccountLoggerUtils").Flow.interest_account_conversion
        }
    }

    function y() {
        var e = o("InstagramQueryParamsHelper").getQueryParams(window.location.href).redirect_uri;
        return e != null ? e : ""
    }

    function C(e) {
        return e == null || e === ""
    }
    var b = function(n) {
        if (!r("polarisIsInternalURIString")(n)) return !1;
        var t = new(e || (e = r("URI")))(n);
        if (!t.getPath().startsWith("/oauth/authorize")) return !1;
        var o = t.getQueryData(),
            a = o.client_id,
            i = o.scope,
            l = /^\d+$/.test(a);
        if (!l || C(o.redirect_uri) || C(o.response_type) || C(i)) return !1;
        var s = i.split(",");
        return s.length === 0 ? !1 : !s.some(function(e) {
            return !m.has(e)
        })
    };

    function v(e, t) {
        return "/accounts/safe_redirect?app_id=" + e + "&redirect_uri=" + encodeURIComponent(t)
    }
    var S = function(n, o) {
            var t = new(e || (e = r("URI")))(n);
            o && t.addQueryData({
                user_cancelled_pro_account_conversion: o ? 1 : 0
            });
            var a = t.getQueryData().client_id;
            return v(a, t.toString())
        },
        R = function(t) {
            return S(t, !1)
        },
        L = function(t) {
            return S(t, !0)
        };
    l.KEYPRESS_SEARCH_DELAY = s, l.RADIO_BUTTON_SPACING = u, l.SEARCH_ICON_SIZE = c, l.IGPCP_TIMEOUT = d, l.ConversionStep = p, l.InterestAccount = _, l.encodeInterestAccountType = f, l.decodeInterestAccountType = g, l.getLoggingFlow = h, l.getRedirectUri = y, l.getIsIGOAuthRedirectUriForBusinessLogin = b, l.getSafeRedirectUriToFirstPartyApp = v, l.getSafeRedirectUriToOAuthForSuccessfulAccountConversion = R, l.getSafeRedirectUriToOAuthForCancelledAccountConversion = L
}), 98)