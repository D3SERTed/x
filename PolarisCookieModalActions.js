__d("PolarisCookieModalActions", ["CookieConsent", "DeferredCookie", "FBLogger", "InstagramODS", "InstagramWebCookieConsentFalcoEvent", "PolarisAPIGetCookiesFromServer", "PolarisAPIQueryWWWGraphQL", "PolarisConfig", "PolarisCookieModalEnums", "PolarisCookieMutation", "PolarisUpdatedCookieConsentDialogFalcoEvent"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = "3810865872362889",
        u = function(t, n, r, o) {
            var e = [],
                a = [];
            if (t == null || n == null || r !== !0) return {
                allConsented: o || !1,
                opted_in_categories: [],
                opted_in_controls: []
            };
            if (o === !1) return {
                allConsented: !1,
                opted_in_categories: [],
                opted_in_controls: []
            };
            Object.keys(t).forEach(function(n) {
                t[n].value && e.push(n)
            }), Object.keys(n).forEach(function(e) {
                n[e].value && a.push(e)
            });
            var i = Object.keys(t),
                l = Object.keys(n);
            if (e.length === 0 && a.length === 0) return {
                allConsented: o || !1,
                opted_in_categories: [],
                opted_in_controls: []
            };
            var s = i.length > 0 && l.length > 0 && i.length === e.length && l.length === a.length;
            return {
                allConsented: s,
                opted_in_categories: e,
                opted_in_controls: a
            }
        },
        c = function(t) {
            var e = t.deviceId,
                n = t.dispatch,
                a = t.onSuccess,
                i = t.success;
            i ? (r("InstagramODS").incr("web.logged_out_3p_consent_dialog.accept_write_success"), o("PolarisAPIGetCookiesFromServer").getCookiesFromServer(e).then(function(e) {
                r("InstagramODS").incr("web.logged_out_3p_consent_dialog.accept_success"), o("PolarisConfig").setRawConfig(e), r("InstagramWebCookieConsentFalcoEvent").log(function() {
                    return {
                        cookie_policy_major_version: o("PolarisCookieModalEnums").CookiePolicyMajorVersion.DATED_20210301,
                        cookie_policy_type: o("PolarisCookieModalEnums").COOKIE_CONSENT_VALUES.MODAL,
                        event_name: "logged_out_cookie_consent_accept_success"
                    }
                }), n({
                    height: 0,
                    type: "COOKIE_MODAL_DISMISS"
                }), a && a()
            }).catch(function(e) {
                r("InstagramODS").incr("web.logged_out_3p_consent_dialog.accept_write_fail.dummy_call"), r("FBLogger")("ig_web").catching(e), n({
                    type: "COOKIE_MODAL_SAVE_FAILED"
                })
            })) : (r("InstagramODS").incr("web.logged_out_3p_consent_dialog.accept_write_fail.graphql_mutation_status"), r("FBLogger")("ig_web").mustfix("Browser terminal consent mutation failed"), n({
                type: "COOKIE_MODAL_SAVE_FAILED"
            }))
        },
        d = function(t) {
            var e = t.dispatch,
                n = t.e;
            r("InstagramODS").incr("web.logged_out_3p_consent_dialog.accept_write_fail.graphql_promise_call"), r("FBLogger")("ig_web").catching(n), e({
                type: "COOKIE_MODAL_SAVE_FAILED"
            })
        };

    function m(t, n, a, i, l, m) {
        return function(p, _) {
            var f = o("PolarisConfig").getDeviceId();
            if (p({
                    type: "COOKIE_MODAL_SAVE_PENDING"
                }), l === !0 && m) {
                var g = u(a, i, l, t),
                    h = g.allConsented,
                    y = g.opted_in_categories,
                    C = g.opted_in_controls;
                return t ? (r("InstagramODS").incr("web.logged_out_3p_consent_dialog.accept_attempt.accept_all"), r("InstagramODS").incr("web.logged_out_3p_consent_dialog.accept_attempt.manage_data_settings.3p_opt_in"), h ? o("PolarisUpdatedCookieConsentDialogFalcoEvent").UpdatedCookieConsentFalcoEvent.log("accept_manage_data") : o("PolarisUpdatedCookieConsentDialogFalcoEvent").UpdatedCookieConsentFalcoEvent.log("accept_manage_selected_data", C)) : (r("InstagramODS").incr("web.logged_out_3p_consent_dialog.accept_attempt.manage_data_settings.3p_opt_out"), o("PolarisUpdatedCookieConsentDialogFalcoEvent").UpdatedCookieConsentFalcoEvent.log("accept_essential_manage_data")), (e || (e = r("CookieConsent"))).setConsented(), r("DeferredCookie").flushAllCookiesWithoutRecordingConsentDONOTCALLBEFORECONSENT(), o("PolarisCookieMutation").makeMutation({
                    consent_to_everything: h,
                    first_party_tracking_opt_in: !0,
                    ig_did: f,
                    onCompleted: function(t) {
                        var e, r, o = (e = t == null || (r = t.ig_browser_terminal_consent_mutation) == null ? void 0 : r.success) != null ? e : !1;
                        o ? (p({
                            height: 0,
                            type: "COOKIE_MODAL_DISMISS"
                        }), n != null && n()) : p({
                            type: "COOKIE_MODAL_SAVE_FAILED"
                        })
                    },
                    onError: function(t) {
                        return d({
                            dispatch: p,
                            e: t
                        })
                    },
                    opted_in_categories: y != null ? y : [],
                    opted_in_controls: C != null ? C : [],
                    relayEnvironment: m,
                    third_party_tracking_opt_in: t
                })
            } else t ? (r("InstagramODS").incr("web.logged_out_3p_consent_dialog.accept_attempt.accept_all"), r("InstagramODS").incr("web.logged_out_3p_consent_dialog.accept_attempt.manage_data_settings.3p_opt_in"), o("PolarisUpdatedCookieConsentDialogFalcoEvent").UpdatedCookieConsentFalcoEvent.log("accept_manage_data")) : (r("InstagramODS").incr("web.logged_out_3p_consent_dialog.accept_attempt.manage_data_settings.3p_opt_out"), o("PolarisUpdatedCookieConsentDialogFalcoEvent").UpdatedCookieConsentFalcoEvent.log("accept_essential_manage_data"));
            return o("PolarisAPIQueryWWWGraphQL").queryWWWGraphQL(s, {
                first_party_tracking_opt_in: !0,
                ig_did: f,
                third_party_tracking_opt_in: t
            }, !0).then(function(e) {
                var t, r = e == null || (t = e.data) == null || (t = t.ig_browser_terminal_consent_mutation) == null ? void 0 : t.success;
                c({
                    deviceId: f,
                    dispatch: p,
                    onSuccess: n,
                    success: r
                })
            }).catch(function(e) {
                d({
                    dispatch: p,
                    e: e
                })
            })
        }
    }
    l.browserConsentFromModalWithOptions = m
}), 98)