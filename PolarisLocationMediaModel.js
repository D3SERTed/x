__d("PolarisLocationMediaModel", ["PolarisBaseModel", "polarisGetLocationMediaFromGraphLocation", "polarisGetLocationMediaFromNativeLocation"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = (function(e) {
        function t() {
            return e.apply(this, arguments) || this
        }
        babelHelpers.inheritsLoose(t, e), t.fromNativeResponse = function(n) {
            return new t(o("polarisGetLocationMediaFromNativeLocation").getLocationMediaFromNativeLocation(n))
        }, t.fromGraphResponse = function(n) {
            return new t(r("polarisGetLocationMediaFromGraphLocation")(n))
        }, t.fromReduxData = function(n) {
            return new t(babelHelpers.extends({}, n, {
                pinsIds: [].concat(n.pinsIds),
                postIds: [].concat(n.postIds),
                topPostIds: [].concat(n.topPostIds)
            }))
        };
        var n = t.prototype;
        return n.toReduxStore = function() {
            var e, t, n;
            return babelHelpers.extends({}, this.data, {
                pinsIds: (e = this.data.pinsIds) != null ? e : [],
                postIds: (t = this.data.postIds) != null ? t : [],
                topPostIds: (n = this.data.topPostIds) != null ? n : []
            })
        }, t
    })(r("PolarisBaseModel"));
    l.default = e
}), 98)