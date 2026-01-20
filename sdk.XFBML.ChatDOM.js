__d("sdk.XFBML.ChatDOM", ["$InternalEnum", "CORSRequest", "ChatPluginEntryPointIconEnum", "ChatPluginEntryPointLabelEnum", "ChatPluginEntryPointSizeEnum", "ChatPluginSDKPreLoggingUtils", "ChatPluginStyleUtils", "DOMPlugin", "Log", "UrlMap", "getJSEnumSafe", "performanceAbsoluteNow", "sdk.Content", "sdk.DOM", "sdk.IdleCallback", "sdk.XFBML.CustomerChatNew", "sdk.fbt", "sdk.feature", "uuid"], function(e, t, n, r, o, a, i) {
    "use strict";
    var l = t("$InternalEnum").Mirrored(["WAITING", "LOADING", "LOADED"]);
    e = (function(e) {
        d.inheritsLoose(t, e);

        function t(t, o, a, i) {
            var s;
            s = e.call(this, t, o, a, i, {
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
                is_loaded_by_facade: "bool"
            }) || this, o = n("performanceAbsoluteNow")(), a = n("uuid")();
            var u = window.location.href;
            return c("Object", "assign", !1, s.params, {
                current_url: u,
                log_id: a,
                request_time: o,
                is_loaded_by_facade: !0,
                should_use_new_domain: i.should_use_new_domain
            }), r("ChatPluginSDKPreLoggingUtils").preLogging(!!i.should_use_new_domain, "chat_plugin_sdk_facade_create", s.params, !1), r("sdk.DOM").remove(t), r("sdk.Content").append(t), s.$ChatDOMFacade3 = document.createElement("div"), s.$ChatDOMFacade1 = l.WAITING, s.$ChatDOMFacade2 = !1, s.$ChatDOMFacade6 = !1, s.$ChatDOMFacade8 = "standard", s.$ChatDOMFacade9 = "none", s.$ChatDOMFacade10 = "none", s.$ChatDOMFacade11 = "left", s.$ChatDOMFacade12 = 0, s.$ChatDOMFacade13 = 0, s.$ChatDOMFacade14 = !1, s.$ChatDOMFacade15 = !!i.should_use_new_domain, s.shadowCss = ["css:fb.shadow.css.chatdom"], s.$ChatDOMFacade4 = n("performanceAbsoluteNow")(), r("Log").info("facadeperf: Started browser idle loader."), s.$ChatDOMFacade5 = new(n("sdk.IdleCallback"))(n("sdk.feature")("chat_plugin_facade_timeout_ms", 8e3), function() {
                var e = n("performanceAbsoluteNow")();
                r("Log").info("facadeperf: Idle callback starts full load in %sms.", e - s.$ChatDOMFacade4), s.$ChatDOMFacade16(!1, !1)
            }).start(), s
        }
        var o = t.prototype;
        return o.render = function(e) {
            var t = this;
            return this.$ChatDOMFacade3.classList.add("container"), e = this.$ChatDOMFacade15 ? r("UrlMap").resolve("social_plugin") + "/customer_chat/facade/" : r("UrlMap").resolve("www") + "/plugins/customer_chat/facade/", n("CORSRequest").execute(e, "get", this.params, function(e) {
                var o, a = n("performanceAbsoluteNow")();
                r("Log").info("facadeperf: CORS request completed in %sms.", a - t.$ChatDOMFacade4), !e.error && (t.$ChatDOMFacade11 = e.alignment, t.$ChatDOMFacade12 = e.bottom_spacing, t.$ChatDOMFacade13 = e.side_spacing, a = e.theme_color, t.$ChatDOMFacade8 = (o = n("getJSEnumSafe")(n("ChatPluginEntryPointSizeEnum"), (o = e.entry_point_size) == null ? void 0 : o.toUpperCase())) != null ? o : "standard", t.$ChatDOMFacade9 = (o = n("ChatPluginEntryPointLabelEnum").cast(e.entry_point_label)) != null ? o : "none", t.$ChatDOMFacade10 = (o = n("ChatPluginEntryPointIconEnum").cast(e.entry_point_icon_enum)) != null ? o : "none", t.$ChatDOMFacade14 = e.away_hours_enabled && !e.is_page_away, t.$ChatDOMFacade9 === "none" ? (o = document.createElement("div"), r("sdk.DOM").html(o, e.entry_point_icon_svg), o = o == null ? void 0 : o.outerHTML, r("sdk.DOM").html(t.$ChatDOMFacade3, o)) : (o = e.entry_point_icon_svg, r("sdk.DOM").html(t.$ChatDOMFacade3, t.$ChatDOMFacade17(o))), o = r("ChatPluginStyleUtils").getEntryPointStyle(e.alignment, e.bottom_spacing, e.side_spacing, !1, !0, e.entry_point_label, t.$ChatDOMFacade8), c("Object", "assign", !1, t.$ChatDOMFacade3.style, o), t.$ChatDOMFacade3.style.backgroundColor = a, t.$ChatDOMFacade14 && (o = r("ChatPluginStyleUtils").getAvailabilityStatusStyleText(e.alignment, e.bottom_spacing, e.side_spacing, e.entry_point_label, e.entry_point_icon_enum, t.$ChatDOMFacade8, !1, !0), a = document.createElement("div"), c("Object", "assign", !1, a.style, o), t.$ChatDOMFacade3.append(a)), r("ChatPluginSDKPreLoggingUtils").preLogging(t.$ChatDOMFacade15, "chat_plugin_sdk_facade_load", t.params))
            }), this.$ChatDOMFacade3.addEventListener("click", function(e) {
                t.$ChatDOMFacade16(!0, !0)
            }), this.$ChatDOMFacade3
        }, o.$ChatDOMFacade18 = function(e) {
            switch (e) {
                case "chat":
                    return n("sdk.fbt")._("Chat");
                case "help":
                    return n("sdk.fbt")._("Help");
                case "ask_us":
                    return n("sdk.fbt")._("Ask us");
                case "none":
                    return ""
            }
        }, o.$ChatDOMFacade19 = function() {
            var e;
            (e = this.element.parentNode) == null || e.removeChild(this.element)
        }, o.$ChatDOMFacade20 = function() {
            if (!(this.$ChatDOMFacade2 || this.$ChatDOMFacade1 === l.LOADED)) {
                if (this.$ChatDOMFacade9 === "none") {
                    var e = this.$ChatDOMFacade8 === "compact" ? 24 : 36;
                    e = this.$ChatDOMFacade21(e), r("sdk.DOM").html(this.$ChatDOMFacade3, '\n          <div class="centered-container">\n            ' + e + "\n          </div>\n        ")
                } else if (e = this.$ChatDOMFacade8 === "compact" ? 20 : 24, e = this.$ChatDOMFacade21(e), this.$ChatDOMFacade10 === "none") {
                    var t = this.$ChatDOMFacade8 === "compact" ? r("ChatPluginStyleUtils").LABELED_ENTRY_POINT_COMPACT_ICON_MARGIN_RIGHT : r("ChatPluginStyleUtils").LABELED_ENTRY_POINT_STANDARD_ICON_MARGIN_RIGHT;
                    if (r("sdk.DOM").html(this.$ChatDOMFacade3.children[0], this.$ChatDOMFacade22(t, e) + this.$ChatDOMFacade3.children[0].innerHTML), this.$ChatDOMFacade14) {
                        t = r("ChatPluginStyleUtils").getAvailabilityStatusStyleText(this.$ChatDOMFacade11, this.$ChatDOMFacade12, this.$ChatDOMFacade13, this.$ChatDOMFacade9, "chat_round_icon", this.$ChatDOMFacade8, !1, !1);
                        var n = document.createElement("div");
                        c("Object", "assign", !1, n.style, t), r("sdk.DOM").remove(this.$ChatDOMFacade3.children[1]), this.$ChatDOMFacade3.append(n)
                    }
                } else r("sdk.DOM").html(this.$ChatDOMFacade3.children[0].children[0], e);
                this.$ChatDOMFacade2 = !0
            }
        }, o.$ChatDOMFacade17 = function(e) {
            var t = this.$ChatDOMFacade8 === "compact" ? r("ChatPluginStyleUtils").LABELED_ENTRY_POINT_COMPACT_HEIGHT : r("ChatPluginStyleUtils").LABELED_ENTRY_POINT_STANDARD_HEIGHT,
                n = this.$ChatDOMFacade8 === "compact" ? r("ChatPluginStyleUtils").LABELED_ENTRY_POINT_COMPACT_FONT_SIZE : r("ChatPluginStyleUtils").LABELED_ENTRY_POINT_STANDARD_FONT_SIZE,
                o = this.$ChatDOMFacade8 === "compact" ? r("ChatPluginStyleUtils").LABELED_ENTRY_POINT_COMPACT_LINE_HEIGHT : r("ChatPluginStyleUtils").LABELED_ENTRY_POINT_STANDARD_LINE_HEIGHT,
                a = this.$ChatDOMFacade8 === "compact" ? r("ChatPluginStyleUtils").LABELED_ENTRY_POINT_COMPACT_ICON_MARGIN_RIGHT : r("ChatPluginStyleUtils").LABELED_ENTRY_POINT_STANDARD_ICON_MARGIN_RIGHT,
                i = this.$ChatDOMFacade8 === "compact" ? r("ChatPluginStyleUtils").LABELED_ENTRY_POINT_COMPACT_PADDING_HORIZONTAL : r("ChatPluginStyleUtils").LABELED_ENTRY_POINT_STANDARD_PADDING_HORIZONTAL;
            return '\n      <div class="label-container" style="\n        height: ' + t + "px;\n        padding: 0 " + i + 'px\n      ">\n        ' + (e && '\n            <div class="label-container-icon" style="\n              margin-right: ' + a + 'px;\n            ">\n              ' + e + "\n            </div>\n          ") + '\n        <div\n          class="label-container-label"\n          style="\n            font-size: ' + n + "px;\n            line-height: " + o + 'px;\n        ">' + this.$ChatDOMFacade18(this.$ChatDOMFacade9).toString() + "</div>\n      </div>\n    "
        }, o.$ChatDOMFacade22 = function(e, t) {
            return '\n      <div class="label-container-icon" style="\n        margin-right: ' + e + 'px;\n      ">\n        ' + t + "\n      </div>\n    "
        }, o.$ChatDOMFacade21 = function(e) {
            return '\n      <svg class="spinning" x="0" y="0" width="' + e + '" height="' + e + '" viewbox="0 0 60 60">\n        <circle class="path" cx="30" cy="30" r="24" fill="none" stroke-width="6"></circle>\n      </svg>\n    '
        }, o.$ChatDOMFacade23 = function(e) {
            if (e && this.$ChatDOMFacade7 && !this.$ChatDOMFacade6) {
                this.$ChatDOMFacade6 = !0;
                var t = this.$ChatDOMFacade7;
                t.subscribe("iframes_loaded", function(e) {
                    t.showDialog()
                })
            }
        }, o.$ChatDOMFacade16 = function(e, t) {
            var o = this;
            t && this.$ChatDOMFacade20(), this.$ChatDOMFacade23(e), this.$ChatDOMFacade1 === l.WAITING && (this.$ChatDOMFacade1 = l.LOADING, t = document.createElement("div"), r("sdk.Content").append(t, this.element), t = new(n("sdk.XFBML.CustomerChatNew"))(t, "fb", "customerchat", this.params), this.$ChatDOMFacade7 = t, t.subscribe("xd.mpn.setupIconIframe", function(e) {
                o.$ChatDOMFacade1 = l.LOADED, o.$ChatDOMFacade19()
            }), this.$ChatDOMFacade23(e), t.process())
        }, t
    })(r("DOMPlugin").DOMPlugin), i.default = e
}, 98)