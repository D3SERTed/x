__d("sdk.XFBML.Comments", ["IframePlugin", "QueryString", "UrlMap", "sdk.DOM", "sdk.Event", "sdk.PluginUtils", "sdk.Runtime", "sdk.UA", "sdk.URI"], function(e, t, n, r, o, a, i) {
    var l = 320,
        s = d.extends({
            numposts: "string",
            href: "url",
            permalink: "bool",
            order_by: "string",
            mobile: "bool",
            version: "string",
            hide_post_profile: "bool",
            limit: "string",
            offset: "string",
            view: "string",
            fb_comment_id: "string",
            from_mod_tool: "bool",
            migrated: "string",
            xid: "string",
            title: "string",
            url: "string",
            quiet: "string",
            reverse: "string",
            simple: "string",
            css: "string",
            notify: "string",
            count: "bool",
            skin: "string",
            font: "string",
            width: "string",
            height: "px",
            ref: "string",
            lazy: "bool",
            color_scheme: "string"
        }, r("sdk.PluginUtils").baseParams);

    function u(e, t) {
        if (Object.keys(s).forEach(function(n) {
                var o = r("sdk.DOM").getAttr(e, n);
                o !== null && (t[n] = o)
            }), Object.keys(t).forEach(function(e) {
                c(e, "startsWith", !0, "data-") && delete t[e]
            }), n("sdk.UA").mobile() && t.mobile !== !1 && (t.mobile = !0), t.skin || (t.skin = t.colorscheme), t.href) o = t.fb_comment_id, o || (o = n("QueryString").decode(document.URL.substring(document.URL.indexOf("?") + 1)).fb_comment_id, o && o.indexOf("#") > 0 && (o = o.substring(0, o.indexOf("#")))), o && (t.fb_comment_id = o);
        else {
            if (t.title = t.title || document.title, t.url = t.url || document.URL, !t.xid) {
                var o = document.URL.indexOf("#");
                o > 0 ? t.xid = encodeURIComponent(document.URL.substring(0, o)) : t.xid = encodeURIComponent(document.URL)
            }
            t.migrated && (t.href = r("UrlMap").resolve("www") + "/plugins/comments_v1.php?app_id=" + n("sdk.Runtime").getClientID() + "&xid=" + encodeURIComponent(t.xid) + "&url=" + encodeURIComponent(t.url))
        }
        return t.version || (t.version = n("sdk.Runtime").getVersion()), t.permalink || (t.width = t.mobile || t.width === "auto" || t.width === "100%" ? "" : t.width ? Math.max(t.width, l) : 550, t.height = 100), t.href != null && (o = new(n("sdk.URI"))(t.href), o.getProtocol() || (t.href = o.setProtocol("http").toString())), t
    }
    e = n("IframePlugin").extend({
        constructor: function(t, n, o, a) {
            a = u(t, a), this.parent(t, n, o, a), this.subscribe("xd.sdk_event", function(e) {
                r("sdk.Event").fire(e.event, c("JSON", "parse", !1, e.data))
            })
        },
        getConfig: function() {
            return {
                fluid: !0,
                full_width: !0
            }
        },
        getParams: function() {
            return s
        }
    }), t = e, i.default = t
}, 98)