__d("URIAbstractBase", ["invariant", "FBLogger", "PHPStrictQuerySerializer", "URIRFC3986", "URISchemes", "isSameOrigin", "setHostSubdomain"], (function(t, n, r, o, a, i, l) {
    var e, s, u = new RegExp("[\\x00-\\x2c\\x2f\\x3b-\\x40\\x5c\\x5e\\x60\\x7b-\\x7f\\uFDD0-\\uFDEF\\uFFF0-\\uFFFF\\u2047\\u2048\\uFE56\\uFE5F\\uFF03\\uFF0F\\uFF1F]"),
        c = new RegExp("^(?:[^/]*:|[\\x00-\\x1f]*/[\\x00-\\x1f]*/)"),
        d = [],
        m = (function() {
            "use strict";

            function t(r, o, a, i) {
                a === void 0 && (a = (e || (e = n("URISchemes"))).Options.INCLUDE_DEFAULTS), o || l(0, 2966), this.$9 = o, this.$7 = "", this.$1 = "", this.$6 = "", this.$5 = "", this.$3 = "", this.$4 = !1, this.$8 = {}, this.$2 = !1, this.$12 = a, this.$13 = i, t.parse(this, r, !0, o), this.$11 = !1
            }
            t.parse = function(o, a, i, l) {
                if (!a) return !0;
                if (a instanceof t) return o.setProtocol(a.getProtocol()), o.setDomain(a.getDomain()), o.setPort(a.getPort()), o.setPath(a.getPath()), o.setQueryData(l.deserialize(l.serialize(a.getQueryData()))), o.setFragment(a.getFragment()), o.setIsGeneric(a.getIsGeneric()), o.setForceFragmentSeparator(a.getForceFragmentSeparator()), o.setOriginalRawQuery(a.getOriginalRawQuery()), o.setQueryParamModified(!1), !0;
                a = a.toString().trim();
                var r = (s || (s = n("URIRFC3986"))).parse(a) || {
                    fragment: null,
                    scheme: null,
                    query: null
                };
                if (!i && !(e || (e = n("URISchemes"))).isAllowed(r.scheme, o.$12, o.$13) || (o.setProtocol(r.scheme || ""), !i && u.test(r.host || ""))) return !1;
                if (o.setDomain(r.host || ""), o.setPort(r.port || ""), o.setPath(r.path || ""), i) o.setQueryData(l.deserialize(r.query || "") || {});
                else try {
                    o.setQueryData(l.deserialize(r.query || "") || {})
                } catch (e) {
                    return !1
                }
                if (o.setFragment(r.fragment || ""), r.fragment === "" && o.setForceFragmentSeparator(!0), o.setIsGeneric(r.isGenericURI || !1), o.setOriginalRawQuery(r.query), o.setQueryParamModified(!1), r.userinfo !== null) {
                    if (i) throw new Error("URI.parse: invalid URI (userinfo is not allowed in a URI): " + a);
                    return !1
                }
                if (!o.getDomain() && o.getPath().indexOf("\\") !== -1) {
                    if (i) throw new Error("URI.parse: invalid URI (no domain but multiple back-slashes): " + a);
                    return !1
                }
                if (!o.getProtocol() && c.test(a)) {
                    if (i) throw new Error("URI.parse: invalid URI (unsafe protocol-relative URLs): " + a + "'");
                    return !1
                }
                if (o.getDomain() && o.getPath() && !o.getPath().startsWith("/")) {
                    if (i) throw new Error("URI.parse: invalid URI (domain and path where path lacks leading slash): " + a);
                    return !1
                }
                if (o.getProtocol() && o.getProtocol() !== "file" && !o.getIsGeneric() && !o.getDomain() && o.getPath() !== "" && (n("FBLogger")("uri").warn('URI.parse: invalid URI (protocol "' + o.getProtocol() + '" with no domain)'), o.enforceProtocolRequiresDomain())) {
                    if (i) throw new Error("URI.parse: invalid URI (protocol and path but no domain): " + a);
                    return !1
                }
                return !0
            }, t.tryParse = function(n, r, o, a) {
                var e = new t(null, r, o, a);
                return t.parse(e, n, !1, r) ? e : null
            }, t.isValid = function(n, r, o, a) {
                return !!t.tryParse(n, r, o, a)
            };
            var r = t.prototype;
            return r.setProtocol = function(r) {
                return (e || (e = n("URISchemes"))).isAllowed(r, this.$12, this.$13) || l(0, 11793, r), this.$7 = r, this
            }, r.getProtocol = function() {
                return (this.$7 || "").toLowerCase()
            }, r.setSecure = function(t) {
                return this.setProtocol(t ? "https" : "http")
            }, r.isSecure = function() {
                return this.getProtocol() === "https"
            }, r.setDomain = function(t) {
                if (u.test(t)) throw new Error("URI.setDomain: unsafe domain specified: " + t + " for url " + this.toString());
                return this.$1 = t, this
            }, r.getDomain = function() {
                return this.$1
            }, r.setPort = function(t) {
                return this.$6 = t, this
            }, r.getPort = function() {
                return this.$6
            }, r.setPath = function(t) {
                return this.$5 = t, this
            }, r.getPath = function() {
                return this.$5
            }, r.addQueryData = function(t, n) {
                return Object.prototype.toString.call(t) === "[object Object]" ? Object.assign(this.$8, t) : this.$8[t] = n, this.$11 = !0, this
            }, r.setQueryData = function(t) {
                return this.$8 = t, this.$11 = !0, this
            }, r.getQueryData = function() {
                return this.$8
            }, r.setQueryString = function(t) {
                return this.setQueryData(this.$9.deserialize(t))
            }, r.getQueryString = function(t, n, r) {
                return t === void 0 && (t = !1), n === void 0 && (n = function() {
                    return !1
                }), r === void 0 && (r = null), this.$14(!1, t, n, r)
            }, r.$14 = function(t, n, r, o) {
                if (t === void 0 && (t = !1), n === void 0 && (n = !1), r === void 0 && (r = function() {
                        return !1
                    }), o === void 0 && (o = null), !this.$11 && (n || r(this.getDomain()))) {
                    var e;
                    return (e = this.$10) != null ? e : ""
                }
                return (t && o ? o : this.$9).serialize(this.getQueryData())
            }, r.removeQueryData = function(t) {
                Array.isArray(t) || (t = [t]);
                for (var e = 0, n = t.length; e < n; ++e) delete this.$8[t[e]];
                return this.$11 = !0, this
            }, r.setFragment = function(t) {
                return this.$3 = t, this.setForceFragmentSeparator(!1), this
            }, r.getFragment = function() {
                return this.$3
            }, r.setForceFragmentSeparator = function(t) {
                return this.$2 = t, this
            }, r.getForceFragmentSeparator = function() {
                return this.$2
            }, r.setIsGeneric = function(t) {
                return this.$4 = t, this
            }, r.getIsGeneric = function() {
                return this.$4
            }, r.getOriginalRawQuery = function() {
                return this.$10
            }, r.setOriginalRawQuery = function(t) {
                return this.$10 = t, this
            }, r.setQueryParamModified = function(t) {
                return this.$11 = t, this
            }, r.isEmpty = function() {
                return !(this.getPath() || this.getProtocol() || this.getDomain() || this.getPort() || Object.keys(this.getQueryData()).length > 0 || this.getFragment())
            }, r.toString = function(t, n) {
                return t === void 0 && (t = function() {
                    return !1
                }), n === void 0 && (n = null), this.$15(!1, !1, t, n)
            }, r.toStringRawQuery = function(t, n) {
                return t === void 0 && (t = function() {
                    return !1
                }), n === void 0 && (n = null), this.$15(!0, !1, t, n)
            }, r.toStringPreserveQuery = function(t, n) {
                return t === void 0 && (t = function() {
                    return !1
                }), n === void 0 && (n = null), this.$15(!1, !0, t, n)
            }, r.toStringStrictQueryEncoding = function(t) {
                return t === void 0 && (t = function() {
                    return !1
                }), this.$15(!0, !1, t, n("PHPStrictQuerySerializer"))
            }, r.$15 = function(t, n, r, o) {
                t === void 0 && (t = !1), n === void 0 && (n = !1), r === void 0 && (r = function() {
                    return !1
                }), o === void 0 && (o = null);
                for (var e = this, a = 0; a < d.length; a++) e = d[a](e);
                return e.$16(t, n, r, o)
            }, r.$16 = function(t, n, r, o) {
                t === void 0 && (t = !1), n === void 0 && (n = !1), r === void 0 && (r = function() {
                    return !1
                }), o === void 0 && (o = null);
                var e = "",
                    a = this.getProtocol();
                a && (e += a + ":" + (this.getIsGeneric() ? "" : "//"));
                var i = this.getDomain();
                i && (e += i);
                var l = this.getPort();
                l && (e += ":" + l);
                var s = this.getPath();
                s ? e += s : e && (e += "/");
                var u = this.$14(t, n, r, o);
                u && (e += "?" + u);
                var c = this.getFragment();
                return c ? e += "#" + c : this.getForceFragmentSeparator() && (e += "#"), e
            }, t.registerFilter = function(t) {
                d.push(t)
            }, r.getOrigin = function() {
                var e = this.getPort();
                return this.getProtocol() + "://" + this.getDomain() + (e ? ":" + e : "")
            }, r.isSameOrigin = function(t) {
                return n("isSameOrigin")(this, t)
            }, r.getQualifiedURIBase = function() {
                return new t(this, this.$9).qualify()
            }, r.qualify = function() {
                if (!this.getDomain()) {
                    var e = new t(window.location.href, this.$9);
                    this.setProtocol(e.getProtocol()).setDomain(e.getDomain()).setPort(e.getPort())
                }
                return this
            }, r.setSubdomain = function(t) {
                var e = this.qualify(),
                    r = e.getDomain();
                return this.setDomain(n("setHostSubdomain")(r, t))
            }, r.getSubdomain = function() {
                if (!this.getDomain()) return "";
                var e = this.getDomain().split(".");
                return e.length <= 2 ? "" : e[0]
            }, r.isSubdomainOfDomain = function(n) {
                var e = this.getDomain();
                return t.isDomainSubdomainOfDomain(e, n, this.$9)
            }, t.isDomainSubdomainOfDomain = function(n, r, o) {
                if (r === "" || n === "") return !1;
                if (n.endsWith(r)) {
                    var e = n.length,
                        a = r.length,
                        i = e - a - 1;
                    if (e === a || n[i] === ".") {
                        var l = new t(null, o);
                        return l.setDomain(r), t.isValid(l, o)
                    }
                }
                return !1
            }, r.enforceProtocolRequiresDomain = function() {
                return !0
            }, t
        })();
    a.exports = m
}), null)