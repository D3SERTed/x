__d("sdk.URI", ["QueryString", "URIAbstractBase"], function(e, t, n, r, o, a, i) {
    var l = /\.facebook\.com$/,
        s = {
            serialize: function(t) {
                return t ? n("QueryString").encode(t) : ""
            },
            deserialize: function(t) {
                return t ? n("QueryString").decode(t) : {}
            }
        };
    e = (function(e) {
        d.inheritsLoose(t, e);

        function t(t) {
            return e.call(this, t, s) || this
        }
        var r = t.prototype;
        return r.isFacebookURI = function() {
            return l.test(this.getDomain())
        }, r.valueOf = function() {
            return this.toString()
        }, t.isValidURI = function(e) {
            return n("URIAbstractBase").isValid(e, s)
        }, t
    })(n("URIAbstractBase")), i.default = e
}, 98)