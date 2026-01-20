__d("PolarisLoginActionBaseLogin", ["PolarisAPIExtractTwoFactorChallengeIfPresent", "PolarisAPIFetchAccountRecoveryOptions", "PolarisAPILogin", "PolarisAuthStrings", "PolarisLoginActionGetErrorDescription", "PolarisLoginActionGoToTwoFactorLogin", "PolarisLoginLogger", "PolarisLoginQPL", "PolarisOneTapLogin", "PolarisQueryParams", "PolarisToastActions", "PolarisTrustedDevicesUtils", "Promise", "nullthrows", "polarisGetAppPlatform", "polarisLogAction"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = 1;

    function u(t, a, i, l, u, c, d, m, p, _) {
        c === void 0 && (c = !1), d === void 0 && (d = null), m === void 0 && (m = null), p === void 0 && (p = !1), _ === void 0 && (_ = !1);
        var f = l.source,
            g = {
                fb: !1,
                platform: o("polarisGetAppPlatform").getAppPlatform(),
                source: f
            },
            h = i === "fbconnect" || i === "device_based_login" ? "aymh" : "login_manual";
        return function(l, f) {
            var y, C = f(),
                b = C.auth,
                v = b.accountRecovery,
                S = b.login,
                R = b.next,
                L = C.fb.status,
                E = C.caaMWebExperiment.debugGroup,
                k = C.navigation.isLoginDialogOpen;
            l({
                next: R,
                type: "LOGIN_ATTEMPTED"
            }), r("PolarisLoginQPL").addPointLoginFormSubmit(), r("polarisLogAction")("loginAttempt", g), o("PolarisLoginLogger").logLoginEvent({
                event_name: "login_form_submit",
                fbconnect_status: L,
                login_identifier: t,
                login_source: S == null ? void 0 : S.source,
                login_type: i
            });
            var I = v == null ? void 0 : v.targetUsername,
                T = I != null ? I : t,
                D = function() {
                    return o("PolarisAPIFetchAccountRecoveryOptions").fetchAccountRecoveryOptions(T)
                };
            return o("PolarisAPILogin").login(t.replace(/\s+$/, ""), a, o("PolarisOneTapLogin").queryParamStringWithOneTapInfo(o("PolarisQueryParams").parseQueryParams()), u, d, m, (y = S == null ? void 0 : S.submissionCount) != null ? y : 0, E != null ? E : -1, _).then(function(u) {
                var d = c === !1 && u.showAccountRecoveryModal === !0;
                if (u.authenticated) return l({
                    next: R,
                    reactivated: !!u.reactivated,
                    type: "LOGIN_SUCCEEDED"
                }), r("polarisLogAction")("loginSuccess", g), p ? o("PolarisLoginLogger").logLoginEvent({
                    event_category: "login_success",
                    event_flow: "login_manual",
                    event_name: "login_success",
                    event_step: "logged_out_dialog",
                    fbconnect_status: L,
                    ig_userid: u.userId,
                    login_identifier: t,
                    login_source: S == null ? void 0 : S.source,
                    login_type: i
                }) : o("PolarisLoginLogger").logLoginEvent({
                    event_category: "login_success",
                    event_flow: h,
                    event_name: "login_success",
                    fbconnect_status: L,
                    ig_userid: u.userId,
                    login_identifier: t,
                    login_source: S == null ? void 0 : S.source,
                    login_type: i
                }), u.loginNonce != null && u.loginNonce !== "" && (o("PolarisOneTapLogin").updateLoginNonce(r("nullthrows")(u.userId), r("nullthrows")(u.loginNonce)), o("PolarisLoginLogger").logLoginEvent({
                    event_name: "one_tap_login_login_success_updated_nonce",
                    login_type: "device_based_login"
                })), u.trustedDeviceNonce != null && u.trustedDeviceNonce !== "" && o("PolarisTrustedDevicesUtils").updateTrustedDeviceNonce(r("nullthrows")(u.userId), r("nullthrows")(u.trustedDeviceNonce)), r("PolarisLoginQPL").endSuccess(), (e || (e = n("Promise"))).resolve({
                    isAuthenticated: !0,
                    response: u
                });
                var m = null;
                if ((!d || k) && (u.user === !0 ? u.is_boost_user_eligible_for_account_recovery === !0 ? m = o("PolarisAuthStrings").ERROR_LOGIN_PASSWORD_BOOST_ACCOUNT_RECOVERY : u.was_recovery_email_sent_for_boost_user === !0 ? m = o("PolarisAuthStrings").ERROR_LOGIN_PASSWORD_OCL_EMAIL_SENT : m = o("PolarisAuthStrings").ERROR_LOGIN_PASSWORD : u.user === !1 ? u.is_boost_user_eligible_for_account_recovery === !0 ? m = o("PolarisAuthStrings").ERROR_LOGIN_USERNAME_BOOST_ACCOUNT_RECOVERY : u.was_recovery_email_sent_for_boost_user === !0 ? m = o("PolarisAuthStrings").ERROR_LOGIN_USERNAME_OCL_EMAIL_SENT : m = o("PolarisAuthStrings").ERROR_LOGIN_USERNAME : m = o("PolarisAuthStrings").ERROR_LOGIN_UNKNOWN), u.stopDeletionDate != null && u.stopDeletionNonce != null && (m = o("PolarisAuthStrings").ERROR_LOGIN_ACCOUNT_DELETED, l({
                        deletionDate: u.stopDeletionDate,
                        deletionNonce: u.stopDeletionNonce,
                        type: "ACCOUNT_DELETED"
                    })), u.is_boost_user_eligible_for_account_recovery === !0) {
                    var _ = T,
                        f = {
                            event_flow: "account_recovery",
                            login_identifier: _
                        };
                    o("PolarisLoginLogger").logLoginEvent(babelHelpers.extends({}, f, {
                        event_name: "boost_account_recovery_options_fetch"
                    })), D().then(function(e) {
                        o("PolarisLoginLogger").logLoginEvent(babelHelpers.extends({}, f, {
                            event_name: "boost_account_recovery_options_fetch_success"
                        })), l({
                            options: e.options,
                            query: t,
                            type: "ACCOUNT_RECOVERY_OPTIONS_FETCHED_FOR_BOOST"
                        })
                    }).catch(function(e) {
                        o("PolarisLoginLogger").logLoginEvent(babelHelpers.extends({}, f, {
                            event_name: "boost_account_recovery_options_fetch_error",
                            extra_client_data: {
                                error_message: e.message
                            }
                        })), l({
                            type: "FETCH_ACCOUNT_RECOVERY_OPTIONS_FAILED"
                        })
                    })
                }
                l({
                    errorDescription: m,
                    type: "LOGIN_FAILED"
                }), r("polarisLogAction")("loginFailure", g);
                var y;
                if (t.trim() ? u.user === !1 ? y = "user_not_found" : a ? u.user ? y = "password_mismatch" : y = "login_mismatch" : y = "password_required" : y = "login_required", p ? o("PolarisLoginLogger").logLoginEvent({
                        event_category: "login_failure",
                        event_flow: "login_manual",
                        event_name: "login_failure",
                        event_step: "logged_out_dialog",
                        fbconnect_status: L,
                        login_error_type: y,
                        login_identifier: t,
                        login_source: S == null ? void 0 : S.source,
                        login_type: i
                    }) : o("PolarisLoginLogger").logLoginEvent({
                        event_category: "login_failure",
                        event_flow: h,
                        event_name: "login_failure",
                        fbconnect_status: L,
                        login_error_type: y,
                        login_identifier: t,
                        login_source: S == null ? void 0 : S.source,
                        login_type: i
                    }), d)
                    if (y === "user_not_found" && I == null) l(o("PolarisToastActions").showToast({
                        persistOnNavigate: !0,
                        text: o("PolarisAuthStrings").USER_NOT_FOUND_TEXT
                    }));
                    else {
                        var C = (S == null ? void 0 : S.submissionCount) || 0;
                        C >= s && u.is_boost_user_eligible_for_account_recovery !== !0 ? D().then(function(e) {
                            l({
                                options: e.options,
                                query: t,
                                type: "ACCOUNT_RECOVERY_OPTIONS_FETCHED"
                            })
                        }, function() {
                            l({
                                type: "FETCH_ACCOUNT_RECOVERY_OPTIONS_FAILED"
                            })
                        }) : l({
                            query: t,
                            type: "SHOW_ACCOUNT_RECOVERY_MODAL",
                            wasRecoveryEmailSentForBoostUser: u.was_recovery_email_sent_for_boost_user
                        })
                    } return r("PolarisLoginQPL").addPointUserError(y), (e || (e = n("Promise"))).resolve({
                    err: {
                        type: y
                    },
                    isAuthenticated: !1,
                    response: u
                })
            }, function(a) {
                var s = o("PolarisAPIExtractTwoFactorChallengeIfPresent").extractTwoFactorChallengeIfPresent(a);
                return s ? (l(o("PolarisLoginActionGoToTwoFactorLogin").goToTwoFactorLogin(s, g, R)), (e || (e = n("Promise"))).resolve({
                    err: {
                        type: "init_two_fac"
                    },
                    isAuthenticated: !1
                })) : (l({
                    errorDescription: o("PolarisLoginActionGetErrorDescription").getErrorDescription(a),
                    type: "LOGIN_FAILED"
                }), r("polarisLogAction")("loginFailure", g), p ? o("PolarisLoginLogger").logLoginEvent({
                    event_category: "login_failure",
                    event_flow: "login_manual",
                    event_name: "login_failure",
                    event_step: "logged_out_dialog",
                    fbconnect_status: L,
                    login_error_type: a,
                    login_identifier: t,
                    login_source: S == null ? void 0 : S.source,
                    login_type: i
                }) : o("PolarisLoginLogger").logLoginEvent({
                    event_category: "login_failure",
                    event_flow: h,
                    event_name: "login_failure",
                    fbconnect_status: L,
                    login_error_type: a,
                    login_identifier: t,
                    login_source: S == null ? void 0 : S.source,
                    login_type: i
                }), r("PolarisLoginQPL").markError("request_failed", a), (e || (e = n("Promise"))).resolve({
                    err: {
                        type: "ajax_error"
                    },
                    isAuthenticated: !1
                }))
            })
        }
    }
    l.baseLogin = u
}), 98)