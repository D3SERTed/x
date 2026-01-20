__d("InstagramSignupQPL", ["QPLUserFlow"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = (function() {
        function e(e) {
            this.$2 = !1, this.$1 = e
        }
        var t = e.prototype;
        return t.$3 = function(t, n) {
            r("QPLUserFlow").addPoint(this.$1, t, n)
        }, t.isActive = function() {
            return this.$2
        }, t.start = function(t) {
            t === void 0 && (t = {}), this.$2 = !0, r("QPLUserFlow").start(this.$1, babelHelpers.extends({
                cancelExisting: !0
            }, t))
        }, t.endSuccess = function() {
            this.$2 && (r("QPLUserFlow").endSuccess(this.$1), this.$2 = !1)
        }, t.endFailure = function(t, n) {
            this.$2 && (r("QPLUserFlow").endFailure(this.$1, t, {
                error: n
            }), this.$2 = !1)
        }, t.endCancel = function(t, n) {
            this.$2 && (r("QPLUserFlow").endCancel(this.$1, {
                annotations: {
                    string: {
                        cancel_type: n
                    }
                },
                cancelReason: t
            }), this.$2 = !1)
        }, t.endCancelSeamlessLogin = function() {
            this.endCancel(4, "valid_credentials_seamless_login")
        }, t.endCancelSmsFallback = function() {
            this.endCancel(4, "sms_fallback")
        }, t.endFailureFormValidationError = function() {
            this.endFailure("form_validation_error")
        }, t.addPointSignupAttempt = function() {
            this.$3("signup_attempt")
        }, e
    })();
    l.default = e
}), 98)