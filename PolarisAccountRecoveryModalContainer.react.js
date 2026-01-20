__d("PolarisAccountRecoveryModalContainer.react", ["FBLogger", "IGCoreDialog.react", "PolarisAccountRecoveryActions", "PolarisAccountRecoveryOptionsConfig", "PolarisAuthActionConstants", "PolarisAuthActions", "PolarisAuthTestIDs", "PolarisFBConnectHelpers", "PolarisLoginLogger", "PolarisReactRedux.react", "emptyFunction", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useEffect,
        c = (function(e) {
            function t() {
                for (var t, n = arguments.length, r = new Array(n), a = 0; a < n; a++) r[a] = arguments[a];
                return t = e.call.apply(e, [this].concat(r)) || this, t.$2 = function() {
                    if (o("PolarisLoginLogger").logLoginEvent({
                            event_name: "recovery_facebook"
                        }), t.props.isFBLoggedIn === !0) {
                        t.props.onUseFBC();
                        return
                    }
                    o("PolarisFBConnectHelpers").redirectToFBOAuth("/", "loginPage")
                }, t.$3 = function() {
                    t.props.onSendEmail(), o("PolarisLoginLogger").logLoginEvent({
                        event_name: "recovery_email"
                    })
                }, t.$4 = function() {
                    t.props.onSendPhone(), o("PolarisLoginLogger").logLoginEvent({
                        event_name: "recovery_sms"
                    })
                }, babelHelpers.assertThisInitialized(t) || babelHelpers.assertThisInitialized(t)
            }
            babelHelpers.inheritsLoose(t, e);
            var n = t.prototype;
            return n.$1 = function(t) {
                switch (t) {
                    case o("PolarisAccountRecoveryOptionsConfig").Option.TRY_AGAIN:
                        return this.props.onTryAgain;
                    case o("PolarisAccountRecoveryOptionsConfig").Option.USE_FBC:
                        return this.$2;
                    case o("PolarisAccountRecoveryOptionsConfig").Option.SEND_EMAIL:
                        return this.$3;
                    case o("PolarisAccountRecoveryOptionsConfig").Option.SEND_PHONE:
                        return this.$4;
                    default:
                        r("FBLogger")("ig_web").mustfix("AccountRecoveryModal: missing handler for %s option", t)
                }
                return r("emptyFunction")
            }, n.render = function() {
                var e = this,
                    t = this.props.options,
                    n = t.description,
                    r = t.optionsList,
                    a = t.title;
                return s.jsx(o("IGCoreDialog.react").IGCoreDialog, {
                    body: n,
                    "data-testid": void 0,
                    onModalClose: this.props.onTryAgain,
                    title: a,
                    children: r.map(function(t) {
                        return s.jsx(o("IGCoreDialog.react").IGCoreDialogItem, {
                            color: t === o("PolarisAccountRecoveryOptionsConfig").Option.TRY_AGAIN && r.length !== 1 ? "ig-secondary-button" : "ig-primary-button",
                            onClick: e.$1(t),
                            children: o("PolarisAccountRecoveryOptionsConfig").ACCOUNT_RECOVERY_OPTIONS[t].text
                        }, t)
                    })
                })
            }, t
        })(s.Component);

    function d(e) {
        var t = e.auth,
            n = t.accountRecovery,
            r = t.login,
            a = n == null ? void 0 : n.options,
            i = n == null ? void 0 : n.query,
            l = r ? r.submissionCount : 0,
            s = o("PolarisAccountRecoveryOptionsConfig").getOptions(a, i, n == null ? void 0 : n.wasRecoveryEmailSentForBoostUser, n == null ? void 0 : n.targetUsername);
        return {
            options: s,
            showAccountRecoveryModal: !!(n != null && n.showAccountRecoveryModal),
            submissionCount: l
        }
    }

    function m(e, t) {
        return {
            onSendEmail: function() {
                e(o("PolarisAccountRecoveryActions").sendAccontRecoveryEmail())
            },
            onSendPhone: function() {
                e(o("PolarisAccountRecoveryActions").sendAccountRecoverySms())
            },
            onTryAgain: function() {
                e(o("PolarisAccountRecoveryActions").closeAccountRecoveryModal()), o("PolarisLoginLogger").logLoginEvent({
                    event_name: "try_again_click"
                }), t.isBoostUserEligibleForAccountRecovery === !0 && o("PolarisLoginLogger").logLoginEvent({
                    event_flow: "account_recovery",
                    event_name: "boost_account_recovery_error_dialog_try_again_click"
                })
            },
            onUseFBC: function() {
                e(o("PolarisAuthActions").switchAuthType(o("PolarisAuthActionConstants").AUTH.fbLogin))
            }
        }
    }
    var p = o("PolarisReactRedux.react").connect(d, m)(c);

    function _(e) {
        var t, n = o("react-compiler-runtime").c(6),
            r = e.isFBLoggedIn,
            a = o("PolarisReactRedux.react").useSelector(f),
            i = a == null || (t = a.accountRecovery) == null || (t = t.options) == null ? void 0 : t.is_boost_user_eligible_for_account_recovery,
            l, c;
        n[0] !== i ? (l = function() {
            i === !0 && o("PolarisLoginLogger").logLoginEvent({
                event_flow: "account_recovery",
                event_name: "boost_account_recovery_error_dialog_view"
            })
        }, c = [i], n[0] = i, n[1] = l, n[2] = c) : (l = n[1], c = n[2]), u(l, c);
        var d;
        return n[3] !== i || n[4] !== r ? (d = s.jsx(p, {
            isBoostUserEligibleForAccountRecovery: i,
            isFBLoggedIn: r
        }), n[3] = i, n[4] = r, n[5] = d) : d = n[5], d
    }

    function f(e) {
        return e.auth
    }
    l.default = _
}), 98)