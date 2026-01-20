__d("PolarisPostModel", ["PolarisBaseModel", "polarisGetPostFromGraphMediaInterface", "polarisGetPostFromMediaDict", "polarisNormalizeMediaDicts"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = (function(e) {
        function t() {
            return e.apply(this, arguments) || this
        }
        babelHelpers.inheritsLoose(t, e), t.fromNativeResponse = function(n, r) {
            return new t(o("polarisGetPostFromMediaDict").getPostFromMediaDict(n, void 0, r))
        }, t.fromNativeResponseRaw = function(n) {
            var e, r, a = o("polarisNormalizeMediaDicts").normalizeMediaDicts([n]),
                i = a.entities.mediaDicts[(e = (r = n.id) == null ? void 0 : r.split("_")[0]) != null ? e : "0"];
            return new t(o("polarisGetPostFromMediaDict").getPostFromMediaDict(i))
        }, t.fromGraphResponse = function(n) {
            return new t(o("polarisGetPostFromGraphMediaInterface").getPostFromGraphMediaInterface(n))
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