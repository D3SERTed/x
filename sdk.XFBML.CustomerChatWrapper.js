__d("sdk.XFBML.CustomerChatWrapper", ["$InternalEnum", "CORSRequest", "UrlMap", "sdk.Observable", "sdk.XFBML.ChatDOM"], function(e, t, n, r, o, a, i) {
    e = t("$InternalEnum")({
        SHOW: "SHOW",
        HIDE: "HIDE",
        SHOW_DIALOG: "SHOW_DIALOG",
        HIDE_DIALOG: "HIDE_DIALOG",
        UPDATE: "UDPATE"
    }), o = new(r("sdk.Observable")).Observable, a = function(t, n, r, o) {
        return new l(t, n, r, o)
    };
    var l = (function(e) {
        d.inheritsLoose(t, e);

        function t(t, n, r, o) {
            var a;
            return a = e.call(this) || this, a.$CustomerChatWrapper2 = t, a.$CustomerChatWrapper3 = n, a.$CustomerChatWrapper4 = r, a.$CustomerChatWrapper5 = o, a
        }
        var o = t.prototype;
        return o.process = function() {
            var e = this,
                t = r("UrlMap").resolve("social_plugin") + "/new_domain_gating/";
            n("CORSRequest").execute(t, "get", {
                page_id: this.$CustomerChatWrapper5.page_id,
                endpoint: this.$CustomerChatWrapper4
            }, function(t) {
                e.$CustomerChatWrapper5.should_use_new_domain = t.should_use_new_domain, e.$CustomerChatWrapper1 = new(n("sdk.XFBML.ChatDOM"))(e.$CustomerChatWrapper2, e.$CustomerChatWrapper3, e.$CustomerChatWrapper4, e.$CustomerChatWrapper5), e.$CustomerChatWrapper1.subscribe("render", function() {
                    e.inform("render")
                }), e.$CustomerChatWrapper1.process()
            })
        }, t
    })(r("sdk.Observable").Observable);
    i.CustomerChatInternalEventType = e, i.CustomerChatInternalEvent = o, i.CustomerChatWrapperPlugin = a
}, 98)