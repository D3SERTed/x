__d("CORSRequest", ["Log", "QueryString", "RequestConstants", "sdk.Cookie", "sdk.safelyParseResponse", "wrapFunction"], function(p, n, r, o, a, i, l) {
    function t(t, n, o) {
        if (o === void 0 && (o = {
                withCredentials: !1
            }), !e.XMLHttpRequest) return null;
        var a = new XMLHttpRequest,
            i = function() {};
        if ((o = o) != null && o.withCredentials && (a.withCredentials = !0), "withCredentials" in a) a.open(t, n, !0), a.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
        else if (e.XDomainRequest) {
            a = new XDomainRequest;
            try {
                a.open(t, n), a.onprogress = a.ontimeout = i
            } catch (e) {
                return null
            }
        } else return null;
        var l = {
                send: function(t) {
                    a.send(t)
                }
            },
            s = r("wrapFunction")(function() {
                s = i, "onload" in l && l.onload(a)
            }, "entry", "XMLHttpRequest:load"),
            u = r("wrapFunction")(function() {
                u = i, "onerror" in l && l.onerror(a)
            }, "entry", "XMLHttpRequest:error");
        return a.onload = function() {
            s()
        }, a.onerror = function() {
            u()
        }, a.onreadystatechange = function() {
            a.readyState == 4 && (a.status == 200 ? s() : u())
        }, l
    }
    var s = "for (;;);",
        u = s.length;

    function m(e) {
        return e.substring(0, u) == s && (e = e.substring(u)), e
    }

    function p(n, a, i, l, s) {
        if (s === void 0 && (s = {
                withCredentials: !1
            }), c(n, "includes", !0, "/../") || c(n, "includes", !0, "/..\\") || c(n, "includes", !0, "\\../") || c(n, "includes", !0, "\\..\\")) return o("Log").error("CORSRequest.execute(): path traversal is not allowed."), !1;
        try {
            if (e.document) {
                var u = o("sdk.Cookie").getRaw("cppo");
                u && (n = r("QueryString").appendToUrl(n, r("QueryString").encode({
                    __cppo: u
                })))
            }
        } catch (e) {}
        return i.suppress_http_code = 1, u = r("QueryString").encode(i), a != "post" && (n = r("QueryString").appendToUrl(n, u), u = ""), i = t(a, n, s), i ? (i.onload = function(e) {
            l(r("sdk.safelyParseResponse")(m(e.responseText), n, e.status))
        }, i.onerror = function(e) {
            e.responseText ? l(r("sdk.safelyParseResponse")(m(e.responseText), n, e.status)) : l({
                error: d.extends({}, o("RequestConstants").PARSE_ERROR_TEMPLATE, {
                    status: e.status
                })
            })
        }, i.send(u), !0) : !1
    }
    n = {
        execute: p
    }, a = n, l.default = a
}, 98)