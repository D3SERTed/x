__d("PolarisSettingsActionLogout", ["fbt", "CAAWebLoggingUtils", "CAAmWebQEHelper", "InstagramQueryParamsHelper", "PolarisAPILogout", "PolarisCacheHelpers", "PolarisDismissEntry", "PolarisLoginLogger", "PolarisNavigationUtils", "PolarisOneTapLogin", "PolarisSettingsActionLogoutUtils", "PolarisToastActions", "Promise", "asyncToGeneratorRuntime", "cr:10761", "cr:7056", "cr:7417", "nullthrows", "polarisSendLogoutRequest", "polarisUserSelectors"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u, c, d, m = s._( /*BTDS*/ "There was a problem logging out from your account. Please try again later."),
        p = (e = (u = (c = n("cr:7417")) != null ? c : n("cr:10761")) != null ? u : n("cr:7056")) != null ? e : function(e) {
            return (d || (d = n("Promise"))).resolve()
        };

    function _(e) {
        var t = e.oneTapLogin,
            a = e.redirectRoute,
            i = a === void 0 ? "/" : a,
            l = e.shouldRedirect,
            s = l === void 0 ? !0 : l,
            u = e.source,
            c = e.userId;
        return function(e, a) {
            return e({
                type: "LOGOUT_REQUESTED"
            }), o("polarisSendLogoutRequest").resetCredentialManager(), p(!0).then(function() {
                return o("PolarisAPILogout").logout(c, t).then((function() {
                    var e = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e) {
                        if (o("CAAmWebQEHelper").isCAAMweb() && o("PolarisDismissEntry").removeDismissEntry(o("PolarisDismissEntry").CAA_SPI_DIALOG_TYPE), o("PolarisSettingsActionLogoutUtils").doFetaLogout(c), o("CAAmWebQEHelper").isCAAMweb() && o("CAAWebLoggingUtils").logLoginEvent({
                                event: "logout_success",
                                event_category: "logout_integration",
                                event_flow: "login_logout_integration",
                                event_step: "logout"
                            }, 1), o("PolarisLoginLogger").logLoginEvent({
                                event_name: "logout_success",
                                login_source: u,
                                login_type: t ? "device_based_login" : void 0
                            }), e.login_nonce != null)
                            if (e.login_nonce === "") o("PolarisOneTapLogin").removeLoginNonce(c);
                            else {
                                var n, l = a(),
                                    d = (n = r("nullthrows"))(o("polarisUserSelectors").getViewer__DEPRECATED(l));
                                o("PolarisOneTapLogin").addLoginNonce(c, String(n(e.login_nonce)), n(d.username), n(d.profilePictureUrl))
                            } if (yield o("PolarisCacheHelpers").clearAllCaches(), s) {
                            var m = o("InstagramQueryParamsHelper").appendQueryParams(i, {
                                flo: "true"
                            });
                            o("PolarisNavigationUtils").openURLWithFullPageReload(m)
                        }
                    });
                    return function(t) {
                        return e.apply(this, arguments)
                    }
                })(), function(n) {
                    o("CAAmWebQEHelper").isCAAMweb() && o("CAAWebLoggingUtils").logLoginEvent({
                        event: "logout_failed",
                        event_category: "logout_integration",
                        event_flow: "login_logout_integration",
                        event_step: "logout"
                    }, 1), o("PolarisLoginLogger").logLoginEvent({
                        event_name: "logout_failure",
                        login_source: u,
                        login_type: t ? "device_based_login" : void 0
                    }), e(o("PolarisToastActions").showToast({
                        text: m
                    }))
                })
            })
        }
    }
    l.logout = _
}), 226)