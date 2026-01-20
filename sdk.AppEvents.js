__d("sdk.AppEvents", ["AppUserPropertyAPIBuiltinField", "Assert", "FBAppEvents", "sdk.Impressions", "sdk.Model", "sdk.Runtime"], function(C, b, n, r, v, S, i) {
    var e = Object.freeze({
            COMPLETED_REGISTRATION: "fb_mobile_complete_registration",
            VIEWED_CONTENT: "fb_mobile_content_view",
            SEARCHED: "fb_mobile_search",
            RATED: "fb_mobile_rate",
            COMPLETED_TUTORIAL: "fb_mobile_tutorial_completion",
            ADDED_TO_CART: "fb_mobile_add_to_cart",
            ADDED_TO_WISHLIST: "fb_mobile_add_to_wishlist",
            INITIATED_CHECKOUT: "fb_mobile_initiated_checkout",
            ADDED_PAYMENT_INFO: "fb_mobile_add_payment_info",
            ACHIEVED_LEVEL: "fb_mobile_level_achieved",
            UNLOCKED_ACHIEVEMENT: "fb_mobile_achievement_unlocked",
            PAGE_VIEW: "fb_page_view",
            SPENT_CREDITS: "fb_mobile_spent_credits"
        }),
        t = Object.freeze({
            ACTIVATED_APP: "fb_mobile_activate_app",
            PURCHASED: "fb_mobile_purchase"
        }),
        o = Object.freeze({
            APP_USER_ID: "_app_user_id",
            APP_VERSION: "_appVersion",
            CURRENCY: "fb_currency",
            REGISTRATION_METHOD: "fb_registration_method",
            CONTENT_TYPE: "fb_content_type",
            CONTENT_ID: "fb_content_id",
            SEARCH_STRING: "fb_search_string",
            SUCCESS: "fb_success",
            MAX_RATING_VALUE: "fb_max_rating_value",
            PAYMENT_INFO_AVAILABLE: "fb_payment_info_available",
            NUM_ITEMS: "fb_num_items",
            LEVEL: "fb_level",
            DESCRIPTION: "fb_description"
        }),
        a = /^[0-9a-zA-Z_][0-9a-zA-Z _-]{0,39}$/,
        l = 40,
        s = a,
        u = l,
        m = 100,
        p = 100,
        _ = 100,
        f = 100,
        g = c("Object", "values", !1, n("AppUserPropertyAPIBuiltinField")),
        h = new(n("sdk.Model"))({
            UserID: "",
            Version: ""
        });

    function y(e, t, r) {
        var a = $();
        N(e);
        var i = h.getUserID();
        i !== "" && (r = r || {}, r[o.APP_USER_ID] = i), i = h.getVersion(), i !== "" && (r = r || {}, r[o.APP_VERSION] = i), n("sdk.Runtime").isCanvasEnvironment() ? D(a, e, t, r) : x(a, e, t, r)
    }

    function C(e, n, r) {
        var a = {};
        a[o.CURRENCY] = n, y(t.PURCHASED, e, d.extends({}, r, a))
    }

    function b() {
        y(t.ACTIVATED_APP)
    }

    function v() {
        y(e.PAGE_VIEW)
    }

    function S(e) {
        w(e), h.setUserID(e)
    }

    function R() {
        return h.getUserID()
    }

    function L() {
        h.setUserID("")
    }

    function E(e) {
        M(e), h.setVersion(e)
    }

    function k() {
        return h.getVersion()
    }

    function I() {
        h.setVersion("")
    }

    function T(e, t) {
        var n = $(),
            o = R();
        w(o), Object.keys(e).forEach(function(t) {
            return e[t] == null && delete e[t]
        }), P(e), r("FBAppEvents").updateUserProperties(o, n, e, t)
    }

    function D(e, t, n, o) {
        t = {
            ae: 1,
            ev: t,
            vts: n,
            canvas: 1
        }, o && (t.cd = o), r("sdk.Impressions").impression({
            api_key: e,
            payload: c("JSON", "stringify", !1, t)
        })
    }

    function x(e, t, o, a) {
        var i = n("sdk.Runtime").getAccessToken();
        r("FBAppEvents").logEvent(e, t, a || {}, o, i)
    }

    function $() {
        var e = n("sdk.Runtime").getClientID();
        return n("Assert").isTrue(e !== null && e.length > 0, "You need to call FB.init() with App ID first."), e
    }

    function P(e) {
        n("Assert").isTrue(Object.keys(e).length <= _, "The total number of user properties cannot exceed " + _ + ".");
        for (var t in e) n("Assert").isTrue(s.test(t) || c(g, "includes", !0, t), "Invalid user properties key name: " + t + ". It must be between 1 and " + u + " characters, and must contain only alphanumerics, _, - or spaces, starting with alphanumeric or _. Or, it must be a pre-defined user property"), n("Assert").isTrue(e[t].toString().length <= f, "Invalid user properties value: " + e[t] + ". It must be no longer than " + f + " characters.")
    }

    function N(e) {
        n("Assert").isTrue(a.test(e), "Invalid event name: " + e + ". It must be between 1 and " + l + " characters, and must be contain only alphanumerics, _, - or spaces, starting with alphanumeric or _.")
    }

    function M(e) {
        n("Assert").isTrue(e.length <= p, "Invalid app version: " + e + ". It must be no longer than " + p + " characters.")
    }

    function w(e) {
        n("Assert").isTrue(e.length !== 0, "User ID must be set before updateUserProperties can be called."), n("Assert").isTrue(e.length <= m, "Invalid user ID: " + e + ". It must be no longer than " + m + " characters.")
    }
    C = Object.freeze({
        logEvent: y,
        logPurchase: C,
        activateApp: b,
        logPageView: v,
        setUserID: S,
        getUserID: R,
        clearUserID: L,
        updateUserProperties: T,
        setAppVersion: E,
        getAppVersion: k,
        clearAppVersion: I,
        EventNames: e,
        ParameterNames: o
    }), i.assertGetValidAppID = $, i.assertValidUserProperties = P, i.assertValidEventName = N, i.assertValidAppVersion = M, i.assertValidUserID = w, i.AppEvents = C
}, 98)