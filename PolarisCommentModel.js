__d("PolarisCommentModel", ["PolarisBaseModel", "polarisGetCommentFromCommentDict", "polarisGetCommentFromGraphComment"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = (function(e) {
        function t() {
            return e.apply(this, arguments) || this
        }
        babelHelpers.inheritsLoose(t, e), t.fromNativeResponse = function(n) {
            return new t(o("polarisGetCommentFromCommentDict").getCommentFromCommentDict(n))
        }, t.fromGraphResponse = function(n) {
            return new t(r("polarisGetCommentFromGraphComment")(n))
        }, t.fromReduxData = function(n) {
            return new t(n)
        };
        var n = t.prototype;
        return n.toReduxStore = function() {
            return this.data
        }, t
    })(r("PolarisBaseModel"));
    l.default = e
}), 98)