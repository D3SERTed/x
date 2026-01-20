__d("InstagramLoginQPL", ["QPLUserFlow"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = (function() {
        function e(e) {
            this.$2 = !1, this.$1 = e
        }
        var t = e.prototype;
        return t.$3 = function(t, n) {
            r("QPLUserFlow").addPoint(this.$1, t, n)
        }, t.$4 = function(t) {
            r("QPLUserFlow").addAnnotations(this.$1, t)
        }, t.isActive = function() {
            return this.$2
        }, t.start = function(t) {
            t === void 0 && (t = {}), this.$2 = !0, r("QPLUserFlow").start(this.$1, babelHelpers.extends({
                cancelExisting: !0
            }, t))
        }, t.endSuccess = function() {
            r("QPLUserFlow").endSuccess(this.$1), this.$2 = !1
        }, t.endFailure = function(t, n) {
            r("QPLUserFlow").endFailure(this.$1, t, {
                error: n
            }), this.$2 = !1
        }, t.endCancel = function(t, n) {
            t === void 0 && (t = 4), r("QPLUserFlow").endCancel(this.$1, {
                annotations: {
                    string: {
                        cancel_type: n
                    }
                },
                cancelReason: t
            }), this.$2 = !1
        }, t.endCancelNavigateToSignup = function() {
            this.endCancel(615, "navigate_to_signup")
        }, t.endCancelNavigateToForgotPassword = function() {
            this.endCancel(615, "navigate_to_forgot_password")
        }, t.endCancelCloseLoginModal = function() {
            this.endCancel(4, "close_login_modal")
        }, t.setIsModal = function(t) {
            this.$4({
                bool: {
                    is_modal: t
                }
            })
        }, t.addPointUsernameFocus = function() {
            this.$3("username_focus")
        }, t.addPointPasswordFocus = function() {
            this.$3("password_focus")
        }, t.addPointLoginFormSubmit = function() {
            this.$3("login_form_submit")
        }, t.addPointLoginButtonClick = function() {
            this.$3("login_button_click")
        }, t.addPointTwoFactorFormLoad = function(t) {
            this.$3("two_factor_form_load", {
                data: {
                    string: {
                        variant: t
                    }
                }
            })
        }, t.addPointTwoFactorCodeFocus = function() {
            this.$3("two_factor_code_focus")
        }, t.addPointTwoFactorRequestNewSMSCode = function() {
            this.$3("two_factor_request_new_sms_code")
        }, t.addPointTwoFactorSubmitButtonClick = function() {
            this.$3("two_factor_submit_button_click")
        }, t.addPointTwoFactorFormSubmit = function(t) {
            this.$3("two_factor_form_submit", {
                data: {
                    string: {
                        two_factor_verification_method: t
                    }
                }
            })
        }, t.addPointUserError = function(t) {
            this.$3("user_error", {
                data: {
                    string: {
                        error: t
                    }
                }
            })
        }, t.addAnnotationTwoFactorErrorType = function(t) {
            this.$4({
                string: {
                    two_factor_error_type: t
                }
            })
        }, t.markError = function(t, n) {
            r("QPLUserFlow").markError(this.$1, t, {
                error: n
            })
        }, e
    })();
    l.default = e
}), 98)