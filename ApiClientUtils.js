__d("ApiClientUtils", ["ArgumentError", "Assert", "Log", "flattenObject", "sdk.URI", "sprintf"], function(l, t, n, r, o, a, i) {
    var e = {
        get: !0,
        post: !0,
        delete: !0,
        put: !0
    };

    function l(t) {
        var o = t.shift();
        n("Assert").isString(o, "Invalid path"), !/^https?/.test(o) && o.charAt(0) !== "/" && (o = "/" + o);
        var a, i = {};
        try {
            a = new(n("sdk.URI"))(o)
        } catch (e) {
            throw new(n("ArgumentError"))(e.message, e)
        }
        t.forEach(function(e) {
            return i[typeof e] = e
        }), o = (i.string || "get").toLowerCase(), n("Assert").isTrue(Object.prototype.hasOwnProperty.call(e, o), n("sprintf")("Invalid method passed to ApiClient: %s", o)), t = i.function, t || r("Log").warn("No callback passed to the ApiClient"), i.object && a.addQueryData(n("flattenObject")(i.object));
        var l = a.getQueryData();
        return l.method = o, {
            uri: a,
            callback: t,
            params: l
        }
    }
    i.parseCallDataFromArgs = l
}, 98)