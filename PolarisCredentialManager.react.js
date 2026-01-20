__d("PolarisCredentialManager.react", ["PolarisDismissEntry", "PolarisLoginActionLoginFromCredentialManager", "PolarisLoginLogger", "PolarisReactRedux.react", "Promise", "polarisSupportsCredentialManagement", "react", "vulture"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = (function(t) {
            function a() {
                return t.apply(this, arguments) || this
            }
            babelHelpers.inheritsLoose(a, t);
            var i = a.prototype;
            return i.componentDidMount = function() {
                this.props.enabled && this.$1()
            }, i.componentDidUpdate = function(t) {
                !t.enabled && this.props.enabled && this.$1()
            }, i.$1 = function() {
                var t = this,
                    a = "unavailable";
                !r("polarisSupportsCredentialManagement")() || o("PolarisDismissEntry").isDismissed(o("PolarisDismissEntry").CREDENTIAL_MANAGER_AUTO_LOGIN) || (o("PolarisDismissEntry").setDismissEntry(o("PolarisDismissEntry").CREDENTIAL_MANAGER_AUTO_LOGIN), navigator.credentials.get({
                    federated: {},
                    mediation: this.props.mediation,
                    password: !0
                }).then(function(o) {
                    if (o) switch (o.type) {
                        case "password":
                            return t.props.onLoginFromCredentialManager(o.id, o.password, {
                                canOneTapLogin: t.props.canOneTapLogin,
                                source: t.props.analyticsContext
                            });
                        case "federated":
                        default:
                            return r("vulture")("p_bY5oggfHSAb0QM8Bz9WSGa53k="), a = "unsupported", (e || (e = n("Promise"))).reject(new Error("unsupported login credential type"))
                    }
                    return a = "dismissed", (e || (e = n("Promise"))).reject(new Error("login dialog dismissed"))
                }).then(function(t) {
                    return t && t.isAuthenticated ? (window.location.reload(), (e || (e = n("Promise"))).resolve()) : (a = "password_mismatch", (e || (e = n("Promise"))).reject(new Error("password mismatch")))
                }).catch(function() {
                    o("PolarisLoginLogger").logLoginEvent({
                        event_name: "credential_manager_login_fail",
                        login_error_type: a
                    }), t.props.onFailedLogin && t.props.onFailedLogin()
                }))
            }, i.render = function() {
                return null
            }, a
        })(u.Component);
    c.defaultProps = {
        canOneTapLogin: !1
    };
    var d = {
            onLoginFromCredentialManager: o("PolarisLoginActionLoginFromCredentialManager").loginFromCredentialManager
        },
        m = o("PolarisReactRedux.react").connect(null, d)(c);
    l.default = m
}), 98)