__d("sdk.Cookie", ["QueryString", "sdk.Runtime", "sdk.Scribe", "sdk.feature"], function(l, s, n, r, d, m, i) {
    var e = null,
        t = ["fblo_", "fbsr_", "fbm_"];

    function o(o, a, i, l) {
        if (!(!c(t, "includes", !0, o) && (r("sdk.Scribe").log("jssdk_error", {
                appId: n("sdk.Runtime").getClientID(),
                error: "unknown_cookie_prefix." + o
            }), n("sdk.feature")("limit_unknown_cookie_setting", !1)))) {
            o = o + n("sdk.Runtime").getClientID(), l = l ? "; SameSite=None;Secure" : "";
            var s = e !== null && e !== ".";
            s && (document.cookie = o + "=; expires=Wed, 04 Feb 2004 08:00:00 GMT" + l, document.cookie = o + "=; expires=Wed, 04 Feb 2004 08:00:00 GMT;domain=" + location.hostname + l);
            var u = new Date(i).toUTCString();
            document.cookie = o + "=" + a + (a && i === 0 ? "" : "; expires=" + u) + "; path=/" + (s ? "; domain=" + ((o = e) != null ? o : "") : "") + l
        }
    }

    function a(e) {
        return e = e + n("sdk.Runtime").getClientID(), e = new RegExp("\\b" + e + "=([^;]*)\\b"), e = document.cookie.match(e), e == null ? null : e[1]
    }

    function l(t) {
        e = t, t = n("QueryString").encode({
            base_domain: e !== null && e !== "." ? e : ""
        });
        var r = new Date;
        r.setFullYear(r.getFullYear() + 1), o("fbm_", t, r.getTime(), !0)
    }

    function s() {
        return e
    }

    function u() {
        var t = a("fbm_");
        return t != null && e === null ? (t = n("QueryString").decode(t), e = t.base_domain, {
            base_domain: e
        }) : null
    }

    function d() {
        return a("fbsr_")
    }

    function m(e, t) {
        if (e === "") throw new Error("Value passed to Cookie.setSignedRequestCookie was empty.");
        o("fbsr_", e, t, !0)
    }

    function p() {
        u(), o("fbsr_", "", 0, !0)
    }
    i.setRaw = o, i.getRaw = a, i.setDomain = l, i.getDomain = s, i.loadMeta = u, i.loadSignedRequest = d, i.setSignedRequestCookie = m, i.clearSignedRequestCookie = p
}, 98)