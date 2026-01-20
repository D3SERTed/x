__d("PolarisProfilePostsModel", ["PolarisBaseModel", "polarisGetProfilePostsFromGraphQLResponse", "polarisGetProfilePostsFromNativeResponse"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = (function(e) {
        function t() {
            return e.apply(this, arguments) || this
        }
        babelHelpers.inheritsLoose(t, e), t.fromNativeResponse = function(n) {
            return new t(r("polarisGetProfilePostsFromNativeResponse")(n))
        }, t.fromGraphResponse = function(n) {
            return new t(r("polarisGetProfilePostsFromGraphQLResponse")(n))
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