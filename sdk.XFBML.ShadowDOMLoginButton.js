__d("sdk.XFBML.ShadowDOMLoginButton", ["DOMPlugin", "UrlMap", "sdk.Auth", "sdk.Event", "sdk.LoggingUtils", "sdk.PluginUtils", "sdk.Runtime", "sdk.SVGLogos", "sdk.SharedStringConstants", "sdk.createIframe", "sdk.ui"], function(e, t, n, r, o, a, i) {
    var l = {
            small: "11px",
            medium: "13px",
            large: "16px"
        },
        s = {
            small: "20px",
            medium: "30px",
            large: "40px"
        },
        u = "{facebook_app_name}";
    e = (function(e) {
        d.inheritsLoose(t, e);

        function t(t, o, a, i, l) {
            return t = e.call(this, t, o, a, i, l) || this, t.stateObservers = [], t.shadowCss = ["css:fb.shadow.css.fb_login_button"], t.container = document.createElement("div"), t.container.classList.add("fb_login_button_container"), t.container.dir = "auto", t.loginButtonText = t.updateLabel(), t.fbLoginButton = document.createElement("button"), t.borderRadius = t.updateRadius(t.params), t.fbLoginButton = t.createSingleButton(t.loginButtonText), t.createFBButton("fb-button-main-element", r("sdk.SharedStringConstants").buttonStringsFBT.logout, r("sdk.SharedStringConstants").buttonStringsFBT.logoutButtonAriaLabel, C, function(e) {
                this.style.display = e.status === "connected" ? "flex" : "none"
            }, c(function(e) {
                n("sdk.Auth").logout(), e && e.detail === 0 && this.fbLoginButton && this.fbLoginButton.style.display !== "none" && this.fbLoginButton.focus()
            }, "bind", !0, d.assertThisInitialized(t))), t
        }
        var o = t.prototype;
        return o.render = function(e) {
            var t = this;
            return this.updateDisplay({
                shouldHideDisambiguation: !0,
                status: n("sdk.Runtime").getLoginStatus()
            }), r("sdk.Event").subscribe("auth.statusChange", function(e) {
                e = {
                    shouldHideDisambiguation: !0,
                    status: e.status,
                    fxApp: e.loginSource
                }, t.updateDisplay(e)
            }), this.container
        }, o.createSingleButton = function(e) {
            return this.createFBButton("fb-button-main-element", e, e, y, function(e) {
                this.style.display = e.status === "connected" ? "none" : "flex"
            }, c(function(e) {
                e.stopPropagation(), r("sdk.LoggingUtils").logLoginEvent(this.params, r("sdk.LoggingUtils").logEventName.buttonClick + "_single_fb"), this.loginTrigger()
            }, "bind", !0, this))
        }, o.loginTrigger = function() {
            var e = "";
            n("sdk.ui")({
                method: "permissions.oauth",
                display: "popup",
                scope: e
            }, this.loginCb())
        }, o.createFBButton = function(e, t, n, r, o, a) {
            var i = document.createElement("button");
            return i.classList.add(e), i.setAttribute("aria-label", n), e = document.createElement("span"), e.classList.add("fb_button_label_element"), e.classList.add("fb_button_label"), this.applyStyles(i, this.params), this.use_continue_as === !0 ? e.append(this.createIframeOverlay(this.container, this.params)) : r(this.params, t, e), i.appendChild(e), i.addEventListener("click", function(e) {
                a(e), i.blur()
            }), i.updateDisplay = c(o, "bind", !0, i), this.stateObservers.push(i), this.container.appendChild(i), i
        }, o.loginCb = function() {
            var e = this;
            return function(t) {
                t.authResponse != null && t.status === "connected" ? r("sdk.LoggingUtils").logLoginEvent(e.params, r("sdk.LoggingUtils").logEventName.loginSuccess + "_single_fb") : r("sdk.LoggingUtils").logLoginEvent(e.params, r("sdk.LoggingUtils").logEventName.loginCancel + "_single_fb")
            }
        }, o.updateDisplay = function(e) {
            this.stateObservers.forEach(function(t) {
                return t.updateDisplay(e)
            })
        }, o.updateLabel = function() {
            var e = this.params["button-type"] === "login_with" ? r("sdk.SharedStringConstants").buttonStringsFBT.facebookText : r("sdk.SharedStringConstants").buttonStringsFBT.fbButtonText,
                t = g(this.params, e);
            return this.params["button-type"] === "login_with" && (e = t ? e : r("sdk.SharedStringConstants").buttonStringsFBT.facebookTextShort), e
        }, o.updateRadius = function(e) {
            var t;
            return t = (t = r("sdk.PluginUtils").getVal(e, "layout")) != null ? t : "default", e = String(r("sdk.PluginUtils").getVal(e, "size")), e = e !== "" ? e : "small", e = e === "large" ? "4px" : "3px", t === "rounded" ? "20px" : e
        }, o.applyStyles = function(e, t) {
            var n = String(r("sdk.PluginUtils").getVal(t, "size"));
            n = n !== "" ? n : "small", e.style.borderRadius = this.borderRadius, t = (t = r("sdk.PluginUtils").getVal(t, "width")) != null ? t : null, e.style.width = m(n, t).toString(), e.style.fontSize = l[n], e.style.height = s[n], e.style.backgroundColor = "rgb(26,119,242)", e.style.color = "#fff", e.style.border = "0", e.style.fontWeight = "bold"
        }, o.createIframeOverlay = function(e, t) {
            var o, a = String(r("sdk.PluginUtils").getVal(t, "size"));
            a = a !== "" ? a : "small";
            var i = n("sdk.Runtime").getClientID(),
                l = String(r("sdk.PluginUtils").getVal(t, "layout"));
            return l = l !== "" ? l : "default", o = (o = r("sdk.PluginUtils").getVal(t, "width")) != null ? o : null, o = m(a, o).toString(), i = r("UrlMap").resolve("www") + ("/plugins/login_button_overlay/" + i + "/" + o + "/" + a + "/" + l + "/"), l = {
                root: e,
                url: i,
                borderRadius: (a = r("sdk.PluginUtils").getVal(t, "layout")) != null ? a : "default",
                width: o
            }, e = n("sdk.createIframe")(l), e.classList.add("fb-iframe-overlay"), e
        }, t
    })(r("DOMPlugin").DOMPlugin);

    function m(e, t) {
        return e = e != null ? e : "small", t === "" || t == null ? _(e) : p(e, t)
    }

    function p(e, t) {
        t = isNaN(t) ? 0 : Number(t);
        var n = _(e),
            r = f(e);
        return t < _(e) ? n : t > f(e) ? r : t
    }

    function _(e) {
        switch (e) {
            case "large":
                return 240;
            case "medium":
                return 200;
            default:
                return 200
        }
    }

    function f(e) {
        switch (e) {
            case "large":
                return 400;
            case "medium":
                return 320;
            default:
                return 300
        }
    }

    function g(e, t) {
        var n;
        return t = t.replace(/\s?{facebook_app_name}\s?/, ""), n = (n = r("sdk.PluginUtils").getVal(e, "width")) != null ? n : null, e = (e = r("sdk.PluginUtils").getVal(e, "size")) != null ? e : "large", e = m(e, n), n = h(t) ? h(t) : 0, n < e
    }

    function h(e) {
        var t = h.canvas || (h.canvas = document.createElement("canvas"));
        return t = t.getContext("2d"), t = t == null ? void 0 : t.measureText(e), t == null ? void 0 : t.width
    }

    function y(e, t, n) {
        var r = document.createElement("span"),
            o = b();
        o.classList.add("single_button_svg_logo"), n.append(o), r.textContent = g(e, t) ? t : "", n.append(r)
    }

    function C(e, t, n) {
        n.textContent = "", e = t.search(u);
        var r = e + u.length,
            o = Math.min(e),
            a = Math.min(r);
        e = Math.max(e), r = Math.max(r);
        var i = b(),
            l = document.createElement("span");
        l.style.whiteSpace = "nowrap", l.append(t.substring(0, o)), o = document.createElement("span"), o.style.whiteSpace = "nowrap", o.append(t.substring(a, e)), a = document.createElement("span"), a.style.whiteSpace = "nowrap", a.append(t.substring(r, t.length)), n.append(i), n.append(l), n.append(o), n.append(a)
    }

    function b() {
        return r("sdk.SVGLogos").facebookWhite({
            class: "fb_button_svg_logo login_fb_logo"
        })
    }
    i.default = e
}, 98)