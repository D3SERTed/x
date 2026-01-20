__d("sdk.XFBML.Save", ["IframePlugin", "UrlMap", "sdk.Content", "sdk.DOM", "sdk.DialogUtils", "sdk.Event", "sdk.Runtime", "sdk.UA", "sdk.XD", "sdk.createIframe"], function(e, t, n, r, o, a, i) {
    "use strict";
    var l;
    e = n("IframePlugin").extend({
        constructor: function(t, o, a, i) {
            var e = this;
            this.parent(t, o, a, i);
            var s = n("sdk.UA").mobile();
            this.subscribe("xd.savePluginGetBlankIframe", function(t) {
                var n, o = function(t) {
                        t && r("sdk.DOM").removeCss(t, "fb_invisible")
                    },
                    a = function(t) {
                        t && r("sdk.DOM").addCss(t, "fb_invisible")
                    };
                s && (n = r("sdk.DialogUtils").setupNewDarkOverlay(), a(n), r("sdk.Content").append(n), r("sdk.DialogUtils").addDoubleClickAction(n, function() {
                    return u.forEach(a)
                }, 5e3));
                var i = e.setupNewIframeDialog(c("JSON", "parse", !1, t.data), t.fromIframe);
                a(i), r("sdk.Content").append(i);
                var u = [i, n],
                    d = function() {
                        u.forEach(a), r("sdk.DialogUtils").onDialogHideCleanup(s), window.clearInterval(l)
                    },
                    m;
                e.subscribe("xd.savePluginShowIframe", function() {
                    r("sdk.Event").fire("savePlugin:hideDialog"), u.forEach(o), e.positionOnScreen(i, n), !s && !m && (m = r("sdk.DialogUtils").addIdleDesktopAction(i, d, 7e3))
                }), e.subscribe("xd.savePluginHideIframe", function() {
                    return d()
                }), r("sdk.Event").subscribe("savePlugin:hideDialog", function() {
                    return d()
                });
                var p = window.setInterval(function() {
                    var e = document.getElementsByName(t.fromIframe);
                    e.length === 0 && (window.clearInterval(p), d(), u.forEach(function(e) {
                        e && e.parentNode.removeChild(e)
                    }))
                }, 500)
            })
        },
        positionOnScreen: function(t, o) {
            var e = n("sdk.UA").mobile();
            if (e) {
                var a = function(n, o) {
                    o != null && r("sdk.DialogUtils").setDialogPositionToCenter(o, e), r("sdk.DialogUtils").setDialogPositionToCenter(n, e)
                };
                a(t, o), r("sdk.DialogUtils").addMobileOrientationChangeAction(function(e) {
                    a(t, o)
                }), l = window.setInterval(function() {
                    return a(t, o)
                }, 100)
            } else r("sdk.DOM").setStyle(t, "position", "fixed"), r("sdk.DOM").setStyle(t, "top", "20px"), r("sdk.DOM").setStyle(t, "right", "20px")
        },
        getOverlayIFrameURL: function() {
            return r("UrlMap").resolve("www") + (n("sdk.Runtime").getIsVersioned() ? "/" + n("sdk.Runtime").getVersion() : "") + "/plugins/save/overlay?app_id=" + n("sdk.Runtime").getClientID()
        },
        setupNewIframeDialog: function(t, o) {
            var e = this,
                a = r("sdk.DialogUtils").setupNewDialog(),
                i = function() {
                    r("sdk.XD").sendToFacebook(o, {
                        method: "saveOverlayIFrameAck",
                        params: c("JSON", "stringify", !1, {
                            name: "overlay_" + e._iframeOptions.name
                        })
                    })
                };
            return n("sdk.createIframe")({
                url: this.getOverlayIFrameURL(),
                name: "overlay_" + this._iframeOptions.name,
                root: a.contentRoot,
                tabindex: -1,
                onload: c(i, "bind", !0, this)
            }), r("sdk.DOM").addCss(a.contentRoot, "fb_dialog_iframe"), c("Object", "assign", !1, a.dialogElement.style, t.style || {}), r("sdk.DOM").setStyle(a.dialogElement, "width", t.width + "px"), r("sdk.DOM").setStyle(a.dialogElement, "height", t.height + "px"), t.classList.forEach(function(e) {
                return r("sdk.DOM").addCss(a.dialogElement, e)
            }), r("sdk.DOM").removeCss(a.dialogElement, "fb_dialog_advanced"), a.dialogElement
        },
        getParams: function() {
            return {
                uri: "url",
                url_category: "string",
                size: "string"
            }
        }
    }), t = e, i.default = t
}, 98)