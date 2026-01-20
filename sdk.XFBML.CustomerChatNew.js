__d("sdk.XFBML.CustomerChatNew", ["ChatPluginSDKPreLoggingUtils", "DOMEventListener", "IframePluginClass", "Log", "MPNExplicitUserInteractions", "MPNLocalState", "QueryString", "UrlMap", "getFacebookOriginForTarget", "performanceAbsoluteNow", "sdk.Content", "sdk.DOM", "sdk.DialogUtils", "sdk.Event", "sdk.UA", "sdk.WebStorage", "sdk.XD", "sdk.XFBML.CustomerChatWrapper", "sdk.cp.Actions", "sdk.cp.Animation", "sdk.cp.Constants", "sdk.cp.Storage", "sdk.createIframe"], function(e, t, n, r, o, a, i) {
    "use strict";
    e = (function(e) {
        d.inheritsLoose(t, e);

        function t(t, n, o, a) {
            var i;
            return i = e.call(this, t, n, o, a) || this, i.$CustomerChat1 = null, i.$CustomerChat2 = null, i.$CustomerChat3 = null, i.$CustomerChat4 = null, i.$CustomerChat5 = null, i.$CustomerChat6 = null, i.$CustomerChat7 = null, i.$CustomerChat8 = null, i.$CustomerChat9 = null, i.$CustomerChat10 = null, i.$CustomerChat11 = null, i.$CustomerChat12 = !1, i.$CustomerChat13 = null, i.$CustomerChat14 = !1, i.$CustomerChat15 = !1, i.show = function(e) {
                e === void 0 && (e = !0), i.$CustomerChat15 = !1, i.$CustomerChat1 != null && r("sdk.DOM").setStyle(i.$CustomerChat1, "display", "inline"), e && i.$CustomerChat30(i.$CustomerChat4), r("sdk.Event").fire("customerchat.show"), i.$CustomerChat34("show")
            }, i.hide = function() {
                i.$CustomerChat15 = !0, i.$CustomerChat1 != null && r("sdk.DOM").setStyle(i.$CustomerChat1, "display", "none"), i.$CustomerChat29(i.$CustomerChat4), r("sdk.Event").fire("customerchat.hide"), i.$CustomerChat34("hide")
            }, i.showDialog = function() {
                i.$CustomerChat1 != null && r("sdk.DOM").setStyle(i.$CustomerChat1, "display", "inline"), i.$CustomerChat30(i.$CustomerChat4), i.$CustomerChat34("showDialog")
            }, i.hideDialog = function() {
                i.$CustomerChat29(i.$CustomerChat4), i.$CustomerChat34("hideDialog")
            }, i.update = function(e) {
                var t;
                r("sdk.XD").sendToFacebook((t = i.$CustomerChat5) != null ? t : "", {
                    method: "updateCustomerChat",
                    params: c("JSON", "stringify", !1, e || {})
                }), i.$CustomerChat34("update")
            }, r("sdk.DOM").addCss(t, "fb_invisible_flow"), r("sdk.DOM").remove(t), r("sdk.Content").append(t), i.$CustomerChat16 = !!a.should_use_new_domain, i.$CustomerChat17(), r("sdk.Event").fire("customerchat.load"), i.$CustomerChat18(), r("ChatPluginSDKPreLoggingUtils").preLogging(i.$CustomerChat16, "chat_plugin_sdk_dialog_iframe_create", i.params, !1), i
        }
        var o = t.prototype;
        return o.$CustomerChat17 = function() {
            var e = r("sdk.WebStorage").getLocalStorage(),
                t = null;
            if (e != null) try {
                t = e.getItem(r("MPNLocalState").LOCAL_STATE_KEY)
            } catch (e) {
                r("Log").warn("Failed to access localStorage")
            }
            if (t != null && c("Object", "assign", !1, this.params, {
                    local_state: t
                }), t != null) try {
                e = c("JSON", "parse", !1, t), r("MPNExplicitUserInteractions").hasUserInteraction(e == null ? void 0 : e.euit) && c("Object", "assign", !1, this.params, {
                    has_explicit_interaction: 1
                })
            } catch (e) {
                r("Log").warn("Invalid local state")
            }
            t = n("performanceAbsoluteNow")(), c("Object", "assign", !1, this.params, {
                request_time: t
            }), e = this.$CustomerChat16 ? r("UrlMap").resolve("social_plugin") + "/" + this.tag + ".php?" : r("UrlMap").resolve("www") + "/plugins/" + this.tag + ".php?", this.iframeOptions.url = e + n("QueryString").encode(this.params), this.iframeOptions.title = ""
        }, o.$CustomerChat18 = function() {
            var e = this;
            this.subscribe("render", function() {
                r("ChatPluginSDKPreLoggingUtils").preLogging(e.$CustomerChat16, "chat_plugin_sdk_dialog_iframe_load", e.params)
            }), this.subscribe("xd.mpn.storeState", function(e) {
                n("sdk.cp.Storage").setState(e.state)
            }), this.subscribe("xd.mpn.getState", function(t) {
                t = n("sdk.cp.Storage").getStateJSON(), t = {
                    name: "mpnDidFetchState",
                    params: t
                }, e.$CustomerChat19(t), e.$CustomerChat20(t)
            }), this.subscribe("xd.mpn.setupIconIframe", function(t) {
                e.$CustomerChat21(t)
            }), this.subscribe("xd.mpn.setupDialogIframe", function(t) {
                e.$CustomerChat22(t)
            }), this.subscribe("xd.mpn.toggleDialogVisibility", function(t) {
                e.$CustomerChat23(t)
            }), this.subscribe("xd.mpn.toggleGreetingDialogVisibility", function(t) {
                e.$CustomerChat24(t)
            }), this.subscribe("xd.mpn.updateGreetingAppearance", function(t) {
                n("sdk.cp.Actions").setDialogAppearance(e.$CustomerChat10, t)
            }), this.subscribe("xd.mpn.updateDialogAppearance", function(t) {
                n("sdk.cp.Actions").setDialogAppearance(e.iframe, t)
            }), this.subscribe("xd.mpn.updateIconAppearance", function(t) {
                n("sdk.cp.Actions").setDialogAppearance(e.$CustomerChat3, t)
            }), this.subscribe("xd.mpn.reload", function(t) {
                n("sdk.cp.Actions").reloadIframe(e.iframe, t.hasExplicitInteraction)
            }), this.subscribe("xd.mpn.updatePageTitle", function(e) {
                n("sdk.cp.Actions").blinkPageTitle(e.title)
            }), this.subscribe("xd.mpn.navigateToWelcomePage", function(t) {
                e.$CustomerChat25(t.isHidden)
            }), r("sdk.XFBML.CustomerChatWrapper").CustomerChatInternalEvent.subscribe(r("sdk.XFBML.CustomerChatWrapper").CustomerChatInternalEventType.SHOW, this.show), r("sdk.XFBML.CustomerChatWrapper").CustomerChatInternalEvent.subscribe(r("sdk.XFBML.CustomerChatWrapper").CustomerChatInternalEventType.HIDE, this.hide), r("sdk.XFBML.CustomerChatWrapper").CustomerChatInternalEvent.subscribe(r("sdk.XFBML.CustomerChatWrapper").CustomerChatInternalEventType.SHOW_DIALOG, this.showDialog), r("sdk.XFBML.CustomerChatWrapper").CustomerChatInternalEvent.subscribe(r("sdk.XFBML.CustomerChatWrapper").CustomerChatInternalEventType.HIDE_DIALOG, this.hideDialog), r("sdk.XFBML.CustomerChatWrapper").CustomerChatInternalEvent.subscribe(r("sdk.XFBML.CustomerChatWrapper").CustomerChatInternalEventType.UPDATE, this.update)
        }, o.$CustomerChat21 = function(e) {
            var t = this;
            this.$CustomerChat1 && r("sdk.DOM").remove(this.$CustomerChat1);
            var o = e.frameName,
                a = e.iconSVG,
                i = r("sdk.DialogUtils").setupNewDialog(),
                l = c("JSON", "parse", !1, e.cssText),
                s = document.createElement("div");
            a != null && (r("sdk.DOM").html(s, a), c("Object", "assign", !1, s.style, l), s.style.boxShadow = "none", r("sdk.Content").append(s, i.contentRoot));
            var u = "blank_" + o;
            this.$CustomerChat1 = i.dialogElement, this.$CustomerChat3 = n("sdk.createIframe")({
                url: this.$CustomerChat16 ? n("sdk.cp.Constants").blankFrameNewDomainURL : n("sdk.cp.Constants").blankFrameURL,
                name: u,
                root: i.contentRoot,
                tabindex: -1,
                width: 60,
                style: l,
                "data-testid": "bubble_iframe",
                onload: function() {
                    r("ChatPluginSDKPreLoggingUtils").preLogging(t.$CustomerChat16, "chat_plugin_sdk_icon_iframe_load", t.params), t.$CustomerChat2 = u, t.$CustomerChat26(), t.$CustomerChat27(), window.setTimeout(function() {
                        r("sdk.DOM").remove(s)
                    }, 100)
                }
            }), this.$CustomerChat1 && this.$CustomerChat1.setAttribute(n("sdk.cp.Constants").attribute.alignment, e.alignment), this.$CustomerChat1 && r("sdk.Content").append(this.$CustomerChat1);
            var d = "availabilityStatus_" + o;
            this.$CustomerChat8 = n("sdk.createIframe")({
                url: this.$CustomerChat16 ? n("sdk.cp.Constants").blankFrameNewDomainURL : n("sdk.cp.Constants").blankFrameURL,
                name: d,
                root: i.contentRoot,
                tabindex: -1,
                style: c("JSON", "parse", !1, e.availabilityStatusCssText),
                "data-testid": "availabilityStatus_iframe",
                onload: function() {
                    t.$CustomerChat9 = d, t.$CustomerChat26(), t.$CustomerChat27()
                }
            }), r("sdk.Content").append(this.$CustomerChat8, i.contentRoot);
            var m = "unread_" + o;
            if (this.$CustomerChat6 = n("sdk.createIframe")({
                    url: this.$CustomerChat16 ? n("sdk.cp.Constants").blankFrameNewDomainURL : n("sdk.cp.Constants").blankFrameURL,
                    name: m,
                    root: i.contentRoot,
                    tabindex: -1,
                    style: c("JSON", "parse", !1, e.unreadCountCssText),
                    "data-testid": "unread_iframe",
                    onload: function() {
                        t.$CustomerChat7 = m, t.$CustomerChat26(), t.$CustomerChat27()
                    }
                }), r("sdk.Content").append(this.$CustomerChat6, i.contentRoot), a = n("sdk.UA").mobile(), !a) {
                var p = "greeting_" + o;
                this.$CustomerChat10 = n("sdk.createIframe")({
                    url: this.$CustomerChat16 ? n("sdk.cp.Constants").blankFrameNewDomainURL : n("sdk.cp.Constants").blankFrameURL,
                    name: p,
                    root: i.contentRoot,
                    tabindex: -1,
                    style: c("JSON", "parse", !1, e.greetingCssText),
                    "data-testid": "greeting_iframe",
                    onload: function() {
                        t.$CustomerChat11 = p, t.$CustomerChat26(), t.$CustomerChat27()
                    }
                }), r("sdk.Content").append(this.$CustomerChat10, i.contentRoot)
            }
        }, o.$CustomerChat27 = function() {
            this.$CustomerChat2 !== null && this.$CustomerChat7 !== null && this.$CustomerChat9 !== null && this.$CustomerChat5 !== null && this.$CustomerChat11 !== null && !this.$CustomerChat12 && (this.$CustomerChat12 = !0, this.inform("iframes_loaded"))
        }, o.$CustomerChat26 = function() {
            var e;
            this.$CustomerChat19({
                name: "bubbleFrameLoaded",
                frameName: this.$CustomerChat2,
                unreadCountFrameName: this.$CustomerChat7,
                availabilityStatusIframeName: this.$CustomerChat9,
                greetingIframeName: this.$CustomerChat11,
                iconSrc: (e = this.$CustomerChat3) == null ? void 0 : e.src,
                unreadSrc: (e = this.$CustomerChat6) == null ? void 0 : e.src,
                request_time: this.params.request_time,
                log_id: this.params.log_id
            })
        }, o.$CustomerChat25 = function(e) {
            this.$CustomerChat19({
                name: "navigateToWelcomePage",
                isHidden: e
            })
        }, o.$CustomerChat22 = function(e) {
            var t = e.cssText,
                o = e.mobilePath,
                a = e.isDialogHidden;
            e = e.desktopBottomSpacing, this.$CustomerChat1 && (o && this.$CustomerChat1.setAttribute(n("sdk.cp.Constants").attribute.mobilePath, o), e && this.$CustomerChat1.setAttribute(n("sdk.cp.Constants").attribute.desktopBottomSpacing, e.toString())), this.$CustomerChat14 = a === "true", this.iframe && (this.iframe.setAttribute("data-testid", "dialog_iframe"), this.iframe.style.cssText = t), this.$CustomerChat4 = this.iframe, this.$CustomerChat5 = this.iframe.name, this.$CustomerChat27(), e = n("sdk.UA").mobile(), e && !this.$CustomerChat14 && (o == n("sdk.cp.Constants").path.landingPage && (a = r("sdk.cp.Animation").iframeBounceInAnimation(this.$CustomerChat1), a != null && r("sdk.DOM").addCss(this.$CustomerChat4, a)), o != n("sdk.cp.Constants").path.landingPage && o != n("sdk.cp.Constants").path.bubble && this.$CustomerChat28()), this.$CustomerChat15 && this.hide()
        }, o.$CustomerChat23 = function(e) {
            e = e.shouldHide, e === "true" ? this.$CustomerChat29(this.iframe) : this.$CustomerChat30(this.iframe)
        }, o.$CustomerChat24 = function(e) {
            e = e.shouldHide, e === "true" ? this.$CustomerChat31(this.$CustomerChat10) : this.$CustomerChat32(this.$CustomerChat10)
        }, o.getParams = function() {
            return {
                allow_guests: "bool",
                attribution: "string",
                greeting_dialog_display: "string",
                greeting_dialog_delay: "string",
                logged_in_greeting: "string",
                logged_out_greeting: "string",
                minimized: "bool",
                page_id: "string",
                theme_color: "string",
                override: "string",
                attribution_version: "string",
                is_loaded_by_facade: "bool",
                current_url: "string",
                log_id: "string",
                request_time: "px"
            }
        }, o.$CustomerChat33 = function(e, t) {
            var r = this,
                o = window.frames[e],
                a = function(n) {
                    o == null || o.postMessage(d.extends({}, t), n)
                };
            this.$CustomerChat13 === null ? n("getFacebookOriginForTarget")(function(e) {
                r.$CustomerChat13 = e, a(r.$CustomerChat13)
            }, o) : a(this.$CustomerChat13)
        }, o.$CustomerChat20 = function(e) {
            var t;
            this.$CustomerChat33((t = this.$CustomerChat2) != null ? t : "", e)
        }, o.$CustomerChat19 = function(e) {
            var t;
            this.$CustomerChat33((t = this.$CustomerChat5) != null ? t : "", e)
        }, o.$CustomerChat34 = function(e) {
            this.$CustomerChat19({
                name: "CustomerChat.SDK.Called",
                event: e
            })
        }, o.$CustomerChat28 = function() {
            var e = "fb_new_ui_mobile_overlay_active";
            r("sdk.DOM").addCss(document.body, e)
        }, o.$CustomerChat30 = function(e) {
            if (e && this.$CustomerChat14) {
                this.$CustomerChat14 = !1;
                var t = r("sdk.cp.Animation").iframeBounceInAnimation(this.$CustomerChat1),
                    o = r("sdk.cp.Animation").iframeBounceOutAnimation(this.$CustomerChat1);
                o != null && r("sdk.DOM").removeCss(e, o), t != null && r("sdk.DOM").addCss(e, t), n("sdk.UA").mobile() ? (r("sdk.DOM").setStyle(e, "maxHeight", "100%"), r("sdk.DOM").setStyle(e, "height", "100%"), r("sdk.DOM").setStyle(e, "width", "100%")) : (o = this.$CustomerChat1 && r("sdk.DOM").getAttr(this.$CustomerChat1, n("sdk.cp.Constants").attribute.desktopBottomSpacing), t = o == null ? "80" : Number(o) + 60, r("sdk.DOM").setStyle(e, "maxHeight", "calc(100% - " + t + "px)"), r("sdk.DOM").setStyle(e, "minHeight", "300px")), this.$CustomerChat19({
                    name: "CustomerChat.isDialogHidden",
                    params: {
                        is_dialog_hidden: !1
                    }
                }), this.$CustomerChat20({
                    name: "CustomerChat.isDialogHidden",
                    params: {
                        is_dialog_hidden: !1
                    }
                }), r("sdk.Event").fire("customerchat.dialogShow")
            }
        }, o.$CustomerChat29 = function(e) {
            var t = this;
            if (e) {
                if (!this.$CustomerChat14) {
                    this.$CustomerChat14 = !0;
                    var o = r("sdk.cp.Animation").iframeBounceInAnimation(this.$CustomerChat1),
                        a = r("sdk.cp.Animation").iframeBounceOutAnimation(this.$CustomerChat1);
                    o != null && r("sdk.DOM").removeCss(e, o), a != null && r("sdk.DOM").addCss(e, a);
                    var i = {};
                    n("sdk.cp.Constants").animationEvents.forEach(function(o) {
                        var a = function(a) {
                            t.$CustomerChat14 && (r("sdk.DOM").setStyle(e, "maxHeight", "0"), r("sdk.DOM").setStyle(e, "minHeight", "0"), n("sdk.cp.Constants").animationEvents.forEach(function(t) {
                                i[t] && (r("DOMEventListener").remove(e, t, i[t]), delete i[t])
                            }))
                        };
                        i[o] = a, r("DOMEventListener").add(e, o, a)
                    }), this.$CustomerChat19({
                        name: "CustomerChat.isDialogHidden",
                        params: {
                            is_dialog_hidden: !0
                        }
                    }), this.$CustomerChat20({
                        name: "CustomerChat.isDialogHidden",
                        params: {
                            is_dialog_hidden: !0
                        }
                    })
                }
                r("sdk.Event").fire("customerchat.dialogHide")
            }
        }, o.$CustomerChat31 = function(e) {
            e && (r("sdk.DOM").setStyle(e, "maxHeight", "0"), r("sdk.DOM").setStyle(e, "minHeight", "0"))
        }, o.$CustomerChat32 = function(e) {
            e && r("sdk.DOM").setStyle(e, "maxHeight", "calc(100% - 80px)")
        }, t
    })(n("IframePluginClass")), i.default = e
}, 98)