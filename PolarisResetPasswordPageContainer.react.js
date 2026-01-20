__d("PolarisResetPasswordPageContainer.react", ["IGRouter_DO_NOT_USE.react", "PolarisIsLoggedIn", "PolarisReactRedux.react", "PolarisResetPasswordPage.react", "PolarisRoutes", "PolarisSettingsActionCommitResetPassword", "isStringNullOrEmpty", "polarisSettingsReducer", "polarisUserSelectors", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e, t) {
        var n, a, i, l = t.history,
            s = o("polarisUserSelectors").getViewer__DEPRECATED(e),
            u = e == null || (n = e.auth) == null || (n = n.accountRecovery) == null ? void 0 : n.query,
            c = (a = l.location.state) == null || (a = a.previousLocation) == null ? void 0 : a.pathname;

        function d() {
            return r("isStringNullOrEmpty")(u) ? o("PolarisIsLoggedIn").isLoggedIn() ? c === o("PolarisRoutes").PASSWORD_CHANGE_PATH ? s == null ? void 0 : s.username : null : s == null ? void 0 : s.username : u
        }
        return {
            apiStatus: o("polarisSettingsReducer").getPasswordResetStatus(e),
            isResetProcessing: o("polarisSettingsReducer").isResetProcessing(e),
            modal: e == null || (i = e.settings) == null ? void 0 : i.passwordResetModal,
            query: d()
        }
    }

    function c(e) {
        return {
            onSubmitPasswordReset: function(n, r, a, i) {
                e(o("PolarisSettingsActionCommitResetPassword").commitResetPassword(n, r, a, i))
            }
        }
    }
    var d = o("IGRouter_DO_NOT_USE.react").withIGRouter(o("PolarisReactRedux.react").connect(u, c)(r("PolarisResetPasswordPage.react")));
    l.default = d
}), 98)