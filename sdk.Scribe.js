__d("sdk.Scribe", ["QueryString", "UrlMap", "sdk.Runtime"], function(l, t, n, r, o, a, i) {
    var e = {};

    function l(t, o, a) {
        if (a === void 0 && (a = !1), t === "jssdk_error") {
            var i = c("JSON", "stringify", !1, o);
            if (Object.prototype.hasOwnProperty.call(e, i)) return;
            e[i] = !0
        }
        o.extra != null && typeof o.extra == "object" && (i = o.extra, i.revision = n("sdk.Runtime").getRevision()), i = new Image;
        var l = r("UrlMap").resolve("www") + "/platform/scribe_endpoint.php/";
        a || (i.crossOrigin = "anonymous"), i.src = n("QueryString").appendToUrl(l, {
            c: t,
            m: c("JSON", "stringify", !1, d.extends({}, o, {
                isSPIN: n("sdk.Runtime").getIsSPIN()
            }))
        })
    }
    i.log = l
}, 98)