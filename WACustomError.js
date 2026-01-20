__d("WACustomError", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = Object.create(Error.prototype, {
        constructor: {
            value: void 0,
            writable: !0,
            configurable: !0
        }
    });

    function l(t, n, r) {
        n === void 0 && (n = !0);

        function o(e) {
            var r = Error.call(this, e);
            this.message = e, r.name = t, this.name = t, n && (this.stack = r.stack)
        }
        return o.prototype = Object.create(r ? r.prototype : e), o.prototype.constructor = o, o
    }

    function s(e) {
        return e.length === 0 ? "No errors" : e.length === 1 ? e[0].message : e.map(function(e) {
            return "- " + e.message
        }).join("\n")
    }
    var u = (function(e) {
            function t(t, n) {
                var r, o = n != null && n.length > 0 ? n : s(t);
                return r = e.call(this, o) || this, r.errors = t, r
            }
            return babelHelpers.inheritsLoose(t, e), t
        })(l("AggregateError", !0)),
        c = (function(e) {
            function t() {
                return e.apply(this, arguments) || this
            }
            return babelHelpers.inheritsLoose(t, e), t
        })(l("TimeoutError", !1)),
        d = (function(e) {
            function t(t, n) {
                var r;
                return r = e.call(this, t) || this, r.code = n, r
            }
            return babelHelpers.inheritsLoose(t, e), t
        })(l("HttpError", !1)),
        m = (function(e) {
            function t() {
                return e.apply(this, arguments) || this
            }
            return babelHelpers.inheritsLoose(t, e), t
        })(l("UnimplementedMethod")),
        p = !1;

    function _(e) {
        if (e == null || e.name !== "QuotaExceededError") throw e;
        p = !0
    }

    function f() {
        return p
    }

    function g(e) {
        return JSON.stringify(e, Object.getOwnPropertyNames(e))
    }
    var h = (function(e) {
        function t(t, n) {
            var r;
            return r = e.call(this, t) || this, r.inner = n, r
        }
        return babelHelpers.inheritsLoose(t, e), t
    })(babelHelpers.wrapNativeSuper(Error));
    i.customError = l, i.AggregateError = u, i.TimeoutError = c, i.HttpError = d, i.UnimplementedMethod = m, i.supressQuotaExceededError = _, i.hasSupressedQuotaExceededError = f, i.obtainErrorSummary = g, i.WrappedError = h
}), 66)