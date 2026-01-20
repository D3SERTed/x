__d("sdk.Impressions", ["Miny", "QueryString", "UrlMap", "getBlankIframeSrc", "guid", "insertIframe", "sdk.Content", "sdk.Runtime"], function(u, t, n, r, o, a, i) {
    function e(e, t) {
        t === void 0 && (t = !1);
        var o = n("sdk.Runtime").getClientID(),
            a = n("sdk.Runtime").isEnvironment(n("sdk.Runtime").ENVIRONMENTS.CANVAS);
        o && (typeof e.api_key != "string" || e.api_key === "") && (e.api_key = o), e.kid_directed_site = n("sdk.Runtime").getKidDirectedSite(), o = r("UrlMap").resolve("www") + "/platform/impression.php/" + n("guid")() + "/", a && (o = r("UrlMap").resolve("www") + "/platform/canvas_impression.php/" + n("guid")() + "/");
        var i = n("QueryString").appendToUrl(o, e);
        if (i.length > 2e3 && e.payload && typeof e.payload == "string") {
            var u = e.payload,
                c = n("Miny").encode(u);
            c && c.length < u.length && (e.payload = c, i = n("QueryString").appendToUrl(o, e))
        }
        window.fetch ? l(o, i, e, t || a) : s(o, i, e, t || a)
    }

    function l(e, t, n, r) {
        r === void 0 && (r = !1);
        var o = {
            mode: "no-cors",
            credentials: "include"
        };
        if (r || (o.credentials = "omit"), t.length <= 2e3) window.fetch(t, o);
        else {
            r = new URLSearchParams;
            for (t in n)
                if (Object.prototype.hasOwnProperty.call(n, t)) {
                    var a = n[t];
                    a != null && r.set(t, a)
                } a = d.extends({
                method: "POST",
                body: r
            }, o), window.fetch(e, a)
        }
    }

    function s(e, t, o, a) {
        if (a === void 0 && (a = !1), t.length <= 2e3) {
            var i = new Image;
            a || (i.crossOrigin = "anonymous"), i.src = t
        } else {
            if (!a) return;
            i = n("guid")();
            var l = r("sdk.Content").appendHidden(document.createElement("div"));
            n("insertIframe")({
                url: n("getBlankIframeSrc")(),
                root: l,
                name: i,
                className: "fb_hidden fb_invisible",
                onload: function() {
                    l.parentNode != null && l.parentNode.removeChild(l)
                }
            }), r("sdk.Content").submitToTarget({
                url: e,
                target: i,
                params: o
            })
        }
    }

    function u(t, n) {
        (typeof n.source != "string" || n.source === "") && (n.source = "jssdk"), e({
            lid: t,
            payload: c("JSON", "stringify", !1, n)
        })
    }
    i.impression = e, i.log = u
}, 98)