__d("IframePluginClass", ["Log", "QueryString", "UrlMap", "guid", "sdk.Auth.LoginStatus", "sdk.AuthUtils", "sdk.DOM", "sdk.Event", "sdk.Observable", "sdk.PlatformVersioning", "sdk.PluginUtils", "sdk.Runtime", "sdk.UA", "sdk.URI", "sdk.XD", "sdk.createIframe"], function(e, t, n, r, o, a, i) {
    e = (function(e) {
        d.inheritsLoose(t, e);

        function t(t, o, a, i, l) {
            var s;
            l === void 0 && (l = null), s = e.call(this) || this, a = a.replace(/-/g, "_"), s.$IframePluginClass2 = !1, s.config = l != null ? l : {
                fluid: !1,
                mobile_fullsize: !1,
                full_width: !1
            };
            var u = r("sdk.PluginUtils").getVal(i, "plugin_id");
            s.subscribe("xd.resize", r("sdk.PluginUtils").resizeBubbler(u)), s.subscribe("xd.resize.flow", r("sdk.PluginUtils").resizeBubbler(u)), s.subscribe("xd.resize.flow", function(e) {
                c("Object", "assign", !1, s.iframeOptions.root.style, {
                    verticalAlign: "bottom",
                    overflow: ""
                }), r("sdk.PluginUtils").resize(s.iframeOptions.root, r("sdk.PluginUtils").parse(e.width), r("sdk.PluginUtils").parse(e.height)), s.updateLift(), window.clearTimeout(s.$IframePluginClass1)
            }), s.subscribe("xd.resize", function(e) {
                c("Object", "assign", !1, s.iframeOptions.root.style, {
                    verticalAlign: "bottom",
                    overflow: ""
                }), r("sdk.PluginUtils").resize(s.iframeOptions.root, r("sdk.PluginUtils").parse(e.width), r("sdk.PluginUtils").parse(e.height)), r("sdk.PluginUtils").resize(s.iframe, r("sdk.PluginUtils").parse(e.width), r("sdk.PluginUtils").parse(e.height)), s.$IframePluginClass2 = !0, s.updateLift(), window.clearTimeout(s.$IframePluginClass1)
            }), s.subscribe("xd.resize.iframe", function(e) {
                r("sdk.PluginUtils").resize(s.iframe, r("sdk.PluginUtils").parse(e.width), r("sdk.PluginUtils").parse(e.height)), s.$IframePluginClass2 = !0, s.updateLift(), window.clearTimeout(s.$IframePluginClass1)
            }), s.subscribe("xd.sdk_event", function(e) {
                var n = c("JSON", "parse", !1, e.data);
                n.pluginID = u, r("sdk.Event").fire(e.event, n, t)
            }), l = i.should_use_new_domain ? r("UrlMap").resolve("social_plugin") + "/" + a + ".php?" : r("UrlMap").resolve("www") + "/plugins/" + a + ".php?";
            var m = {};
            r("sdk.PluginUtils").validate(s.getParams(), t, i, m), r("sdk.PluginUtils").validate(r("sdk.PluginUtils").baseParams, t, i, m), c("Object", "assign", !1, m, {
                app_id: n("sdk.Runtime").getClientID(),
                locale: n("sdk.Runtime").getLocale(),
                sdk: "joey",
                kid_directed_site: n("sdk.Runtime").getKidDirectedSite(),
                channel: r("sdk.XD").handler(function(e) {
                    e != null && s.inform("xd." + e.type, e)
                }, "parent.parent", !0)
            }), s.shouldIgnoreWidth() && (m.width = void 0), m.container_width = t.offsetWidth, r("sdk.DOM").addCss(t, "fb_iframe_widget");
            var p = n("guid")();
            return s.subscribe("xd.verify", function(e) {
                r("sdk.XD").sendToFacebook(p, {
                    method: "xd/verify",
                    params: c("JSON", "stringify", !1, e.token)
                })
            }), s.subscribe("xd.refreshLoginStatus", function() {
                r("sdk.AuthUtils").removeLogoutState(), n("sdk.Auth.LoginStatus").getLoginStatus(c(s.inform, "bind", !0, d.assertThisInitialized(s), "login.status"), !0)
            }), i = document.createElement("span"), c("Object", "assign", !1, i.style, {
                verticalAlign: "top",
                width: m.lazy ? "1px" : "0px",
                height: m.lazy ? "1px" : "0px",
                overflow: "hidden"
            }), s.element = t, s.ns = o, s.tag = a, s.params = m, s.iframeOptions = {
                root: i,
                url: l + n("QueryString").encode(m),
                name: p,
                width: s.config.mobile_fullsize && n("sdk.UA").mobile() ? void 0 : m.width || 1e3,
                height: m.height || 1e3,
                style: {
                    border: "none",
                    visibility: "hidden"
                },
                title: s.ns + ":" + s.tag + " Facebook Social Plugin",
                testid: s.ns + ":" + s.tag + " Facebook Social Plugin",
                onload: function() {
                    return s.inform("render")
                },
                onerror: function() {
                    return r("sdk.PluginUtils").collapseIframe(s.iframe)
                },
                lazy: m.lazy
            }, s.config.fluid && m.width !== "auto" && (r("sdk.DOM").addCss(s.element, "fbiframe_widget_fluid_desktop"), !m.width && s.config.full_width && (s.element.style.width = "100%", s.iframeOptions.root.style.width = "100%", s.iframeOptions.style.width = "100%", s.params.container_width = s.element.offsetWidth, s.iframeOptions.url = l + n("QueryString").encode(s.params))), s
        }
        var o = t.prototype;
        return o.shouldIgnoreWidth = function() {
            return n("sdk.UA").mobile() && this.config.mobile_fullsize
        }, o.useInlineHeightForMobile = function() {
            return !0
        }, o.process = function() {
            var e = this;
            if (n("sdk.Runtime").getIsVersioned()) {
                r("sdk.PlatformVersioning").assertVersionIsSet();
                var t = new(n("sdk.URI"))(this.iframeOptions.url);
                this.iframeOptions.url = t.setPath("/" + n("sdk.Runtime").getVersion() + t.getPath()).toString()
            }
            t = d.extends({}, this.params), delete t.channel;
            var o = n("QueryString").encode(t);
            if (this.element.getAttribute("fb-iframe-plugin-query") == o) {
                r("Log").info("Skipping render: %s:%s %s", this.ns, this.tag, o), this.inform("render");
                return
            }
            for (this.element.setAttribute("fb-iframe-plugin-query", o), this.subscribe("render", function() {
                    r("sdk.Event").fire("iframeplugin:onload"), e.iframe.style.visibility = "visible", e.$IframePluginClass2 || r("sdk.PluginUtils").collapseIframe(e.iframe)
                }); this.element.firstChild;) this.element.removeChild(this.element.firstChild);
            this.element.appendChild(this.iframeOptions.root);
            var a = n("sdk.UA").mobile() ? 120 : 45;
            this.$IframePluginClass1 = window.setTimeout(function() {
                r("sdk.PluginUtils").collapseIframe(e.iframe), r("Log").warn("%s:%s failed to resize in %ss", e.ns, e.tag, a)
            }, a * 1e3), this.iframe = n("sdk.createIframe")(this.iframeOptions), r("sdk.Event").fire("iframeplugin:create"), (n("sdk.UA").mobile() || t.width === "auto") && (this.useInlineHeightForMobile() && r("sdk.DOM").addCss(this.element, "fbiframe_widget_fluid"), this.iframeOptions.width || (c("Object", "assign", !1, this.element.style, {
                display: "block",
                width: "100%",
                height: "auto"
            }), c("Object", "assign", !1, this.iframeOptions.root.style, {
                width: "100%",
                height: "auto"
            }), o = {
                height: "auto",
                position: "static",
                width: "100%"
            }, (n("sdk.UA").iphone() || n("sdk.UA").ipad()) && c("Object", "assign", !1, o, {
                width: "220px",
                minWidth: "100%"
            }), c("Object", "assign", !1, this.iframe.style, o)))
        }, o.getParams = function() {
            return this.params
        }, o.updateLift = function() {
            var e = this.iframe.style.width === this.iframeOptions.root.style.width && this.iframe.style.height === this.iframeOptions.root.style.height;
            (e ? r("sdk.DOM").removeCss : r("sdk.DOM").addCss)(this.iframe, "fbiframe_widget_lift")
        }, t
    })(r("sdk.Observable").Observable), i.default = e
}, 98)