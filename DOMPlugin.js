__d("DOMPlugin", ["JSSDKShadowCssConfig", "Log", "QueryString", "sdk.DOM", "sdk.Observable", "sdk.PluginUtils", "sdk.Runtime", "sdk.XD", "sdk.feature"], function(e, t, n, r, o, a, i) {
    e = (function(e) {
        d.inheritsLoose(o, e);
        var t = o.prototype;
        t.render = function(e) {};

        function o(t, o, a, i, l, s) {
            var u;
            return u = e.call(this) || this, u.shadowCss = [], u.element = t, u.tag = a.replace(/-/g, "_"), u.ns = o, u.config = (a = s) != null ? a : {}, u.params = {}, r("sdk.PluginUtils").validate(l, t, i, u.params), r("sdk.PluginUtils").validate(r("sdk.PluginUtils").baseParams, t, i, u.params), c("Object", "assign", !1, u.params, {
                app_id: n("sdk.Runtime").getClientID(),
                locale: n("sdk.Runtime").getLocale(),
                sdk: "joey",
                kid_directed_site: n("sdk.Runtime").getKidDirectedSite(),
                channel: r("sdk.XD").handler(function(e) {
                    e != null && u.inform("xd." + e.type, e)
                }, "parent.parent", !0)
            }), u
        }
        return t.process = function() {
            var e = d.extends({}, this.params);
            if (delete e.channel, e = n("QueryString").encode(e), this.element.getAttribute("fb-iframe-plugin-query") === e) {
                r("Log").info("Skipping render: %s:%s %s", this.ns, this.tag, e), this.inform("render");
                return
            }
            this.element.setAttribute("fb-iframe-plugin-query", e), l(this.element, c(this.render, "bind", !0, this), this.shadowCss), this.inform("render")
        }, o
    })(r("sdk.Observable").Observable);

    function l(e, t, o) {
        for (o === void 0 && (o = []); e.firstChild;) e.removeChild(e.firstChild);
        if (typeof e.attachShadow == "function") {
            var a = document.createElement("div");
            e.appendChild(a);
            var i = a.attachShadow({
                mode: n("sdk.feature")("shadow_dom_plugin_mode", "closed")
            });
            o.forEach(function(e) {
                return r("sdk.DOM").addCssRules(n("JSSDKShadowCssConfig")[e], [e], i)
            }), i.appendChild(t(i))
        } else o.forEach(function(e) {
            return r("sdk.DOM").addCssRules(n("JSSDKShadowCssConfig")[e], [e])
        }), e.appendChild(t(document))
    }
    i.DOMPlugin = e, i.maybeCreateShadowRootAndRenderInDOM = l
}, 98)