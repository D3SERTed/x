__d("IframePlugin", ["Log", "ObservableMixin", "QueryString", "Type", "UrlMap", "guid", "sdk.Auth.LoginStatus", "sdk.AuthUtils", "sdk.DOM", "sdk.Event", "sdk.PlatformVersioning", "sdk.PluginUtils", "sdk.Runtime", "sdk.UA", "sdk.URI", "sdk.XD", "sdk.createIframe"], function(e, t, n, r, o, a, i) {
    var l = n("Type").extend({
        constructor: function(t, o, a, i) {
            var e = this;
            this.parent(), a = a.replace(/-/g, "_");
            var l = r("sdk.PluginUtils").getVal(i, "plugin_id");
            this.subscribe("xd.resize", r("sdk.PluginUtils").resizeBubbler(l)), this.subscribe("xd.resize.flow", r("sdk.PluginUtils").resizeBubbler(l)), this.subscribe("xd.resize.flow", function(t) {
                c("Object", "assign", !1, e._iframeOptions.root.style, {
                    verticalAlign: "bottom",
                    overflow: ""
                }), r("sdk.PluginUtils").resize(e._iframeOptions.root, r("sdk.PluginUtils").parse(t.width), r("sdk.PluginUtils").parse(t.height)), e.updateLift(), window.clearTimeout(e._timeoutID)
            }), this.subscribe("xd.resize", function(t) {
                c("Object", "assign", !1, e._iframeOptions.root.style, {
                    verticalAlign: "bottom",
                    overflow: ""
                }), r("sdk.PluginUtils").resize(e._iframeOptions.root, r("sdk.PluginUtils").parse(t.width), r("sdk.PluginUtils").parse(t.height)), r("sdk.PluginUtils").resize(e._iframe, r("sdk.PluginUtils").parse(t.width), r("sdk.PluginUtils").parse(t.height)), e._isIframeResized = !0, e.updateLift(), window.clearTimeout(e._timeoutID)
            }), this.subscribe("xd.resize.iframe", function(t) {
                r("sdk.PluginUtils").resize(e._iframe, r("sdk.PluginUtils").parse(t.width), r("sdk.PluginUtils").parse(t.height)), e._isIframeResized = !0, e.updateLift(), window.clearTimeout(e._timeoutID)
            }), this.subscribe("xd.sdk_event", function(e) {
                var n = c("JSON", "parse", !1, e.data);
                n.pluginID = l, r("sdk.Event").fire(e.event, n, t)
            });
            var s = r("UrlMap").resolve("www") + "/plugins/" + a + ".php?",
                u = {};
            r("sdk.PluginUtils").validate(this.getParams(), t, i, u), r("sdk.PluginUtils").validate(r("sdk.PluginUtils").baseParams, t, i, u), c("Object", "assign", !1, u, {
                app_id: n("sdk.Runtime").getClientID(),
                locale: n("sdk.Runtime").getLocale(),
                sdk: "joey",
                kid_directed_site: n("sdk.Runtime").getKidDirectedSite(),
                channel: r("sdk.XD").handler(function(t) {
                    t != null && e.inform("xd." + t.type, t)
                }, "parent.parent", !0)
            }), this.shouldIgnoreWidth() && (u.width = void 0), u.container_width = t.offsetWidth, r("sdk.DOM").addCss(t, "fb_iframe_widget");
            var d = n("guid")();
            this.subscribe("xd.verify", function(e) {
                r("sdk.XD").sendToFacebook(d, {
                    method: "xd/verify",
                    params: c("JSON", "stringify", !1, e.token)
                })
            }), this.subscribe("xd.refreshLoginStatus", function() {
                r("sdk.AuthUtils").removeLogoutState(), n("sdk.Auth.LoginStatus").getLoginStatus(c(e.inform, "bind", !0, e, "login.status"), !0)
            }), i = document.createElement("span"), c("Object", "assign", !1, i.style, {
                verticalAlign: "top",
                width: u.lazy ? "1px" : "0px",
                height: u.lazy ? "1px" : "0px",
                overflow: "hidden"
            }), this._element = t, this._ns = o, this._tag = a, this._params = u, this._config = this.getConfig(), this._iframeOptions = {
                root: i,
                url: s + n("QueryString").encode(u),
                name: d,
                width: this._config.mobile_fullsize && n("sdk.UA").mobile() ? void 0 : u.width || 1e3,
                height: u.height || 1e3,
                style: {
                    border: "none",
                    visibility: "hidden"
                },
                title: this._ns + ":" + this._tag + " Facebook Social Plugin",
                testid: this._ns + ":" + this._tag + " Facebook Social Plugin",
                onload: function() {
                    return e.inform("render")
                },
                onerror: function() {
                    return r("sdk.PluginUtils").collapseIframe(e._iframe)
                },
                lazy: u.lazy
            }, this.isFluid() && u.width !== "auto" && (r("sdk.DOM").addCss(this._element, "fb_iframe_widget_fluid_desktop"), !u.width && this._config.full_width && (this._element.style.width = "100%", this._iframeOptions.root.style.width = "100%", this._iframeOptions.style.width = "100%", this._params.container_width = this._element.offsetWidth, this._iframeOptions.url = s + n("QueryString").encode(this._params)))
        },
        shouldIgnoreWidth: function() {
            return n("sdk.UA").mobile() && this.getConfig().mobile_fullsize
        },
        useInlineHeightForMobile: function() {
            return !0
        },
        process: function() {
            var e = this;
            if (n("sdk.Runtime").getIsVersioned()) {
                r("sdk.PlatformVersioning").assertVersionIsSet();
                var t = new(n("sdk.URI"))(this._iframeOptions.url);
                this._iframeOptions.url = t.setPath("/" + n("sdk.Runtime").getVersion() + t.getPath()).toString()
            }
            t = d.extends({}, this._params), delete t.channel;
            var o = n("QueryString").encode(t);
            if (this._element.getAttribute("fb-iframe-plugin-query") == o) {
                r("Log").info("Skipping render: %s:%s %s", this._ns, this._tag, o), this.inform("render");
                return
            }
            for (this._element.setAttribute("fb-iframe-plugin-query", o), this.subscribe("render", function() {
                    r("sdk.Event").fire("iframeplugin:onload"), e._iframe.style.visibility = "visible", e._isIframeResized || r("sdk.PluginUtils").collapseIframe(e._iframe)
                }); this._element.firstChild;) this._element.removeChild(this._element.firstChild);
            this._element.appendChild(this._iframeOptions.root);
            var a = n("sdk.UA").mobile() ? 120 : 45;
            this._timeoutID = window.setTimeout(function() {
                r("sdk.PluginUtils").collapseIframe(e._iframe), r("Log").warn("%s:%s failed to resize in %ss", e._ns, e._tag, a)
            }, a * 1e3), this._iframe = n("sdk.createIframe")(this._iframeOptions), r("sdk.Event").fire("iframeplugin:create"), (n("sdk.UA").mobile() || t.width === "auto") && (this.useInlineHeightForMobile() && r("sdk.DOM").addCss(this._element, "fb_iframe_widget_fluid"), this._iframeOptions.width || (c("Object", "assign", !1, this._element.style, {
                display: "block",
                width: "100%",
                height: "auto"
            }), c("Object", "assign", !1, this._iframeOptions.root.style, {
                width: "100%",
                height: "auto"
            }), o = {
                height: "auto",
                position: "static",
                width: "100%"
            }, (n("sdk.UA").iphone() || n("sdk.UA").ipad()) && c("Object", "assign", !1, o, {
                width: "220px",
                "min-width": "100%"
            }), c("Object", "assign", !1, this._iframe.style, o)))
        },
        getConfig: function() {
            return {}
        },
        isFluid: function() {
            var e = this.getConfig();
            return e.fluid
        },
        updateLift: function() {
            var e = this._iframe.style.width === this._iframeOptions.root.style.width && this._iframe.style.height === this._iframeOptions.root.style.height;
            r("sdk.DOM")[e ? "removeCss" : "addCss"](this._iframe, "fb_iframe_widget_lift")
        }
    }, n("ObservableMixin"));
    l.withParams = function(e, t) {
        return l.extend({
            getParams: function() {
                return e
            },
            getConfig: function() {
                return t || {}
            }
        })
    }, e = l, i.default = e
}, 98)