__d("sdk.Dialog", ["DOMEventListener", "ObservableMixin", "Type", "sdk.Canvas.Environment", "sdk.Content", "sdk.DOM", "sdk.DialogUtils", "sdk.Runtime", "sdk.UA", "sdk.fbt"], function(e, t, n, r, o, a, i) {
    var l = 30,
        s = 590,
        u = 500,
        d = 240,
        m = 575;

    function p() {
        var e = r("sdk.DOM").getViewportInfo(),
            t = e.height;
        return e = e.width, t != null && e != null ? {
            width: Math.min(e, u),
            height: Math.min(t, s)
        } : null
    }
    var _ = n("Type").extend({
            constructor: function(t, n) {
                this.parent(), this.id = t, this.display = n, this._e2e = {}, f._dialogs || (f._dialogs = {}, f._addOrientationHandler()), f._dialogs[t] = this, this.trackEvent("init")
            },
            trackEvent: function(t, n) {
                return this._e2e[t] ? this : (this._e2e[t] = n || Date.now(), t == "close" && this.inform("e2e:end", this._e2e), this)
            },
            trackEvents: function(t) {
                typeof t == "string" && (t = c("JSON", "parse", !1, t));
                for (var e in t) Object.prototype.hasOwnProperty.call(t, e) && this.trackEvent(e, t[e]);
                return this
            }
        }, n("ObservableMixin")),
        f = {
            newInstance: function(t, n) {
                return new _(t, n)
            },
            _dialogs: null,
            _lastYOffset: 0,
            _availScreenWidth: null,
            _overlayListeners: [],
            _loaderEl: null,
            _overlayEl: null,
            _stack: [],
            _active: null,
            get: function(t) {
                return f._dialogs[t]
            },
            _findRoot: function(t) {
                for (t = t; t;) {
                    if (r("sdk.DOM").containsCss(t, "fb_dialog")) return t;
                    t.parentElement instanceof HTMLElement && (t = t.parentElement)
                }
            },
            _createWWWLoader: function(t) {
                t = t || "460";
                var e = document.createElement("div");
                return e.innerHTML = '<div class="dialog_title">  <a id="fb_dialog_loader_close">    <div class="fb_dialog_close_icon"></div>  </a>  <span>Facebook</span>  <div style="clear:both;"></div></div><div class="dialog_content"></div><div class="dialog_footer"></div>', f.create({
                    content: e,
                    width: t
                })
            },
            _createMobileLoader: function() {
                var e = document.createElement("div");
                return n("sdk.UA").nativeApp() ? e.innerHTML = '<div class="dialog_header"></div>' : f.isTabletStyle() ? e.innerHTML = '<div class="overlayLoader"><div id="fb_dialog_loader_spinner"></div><a id="fb_dialog_loader_close" href="#">' + n("sdk.fbt")._("Cancel") + "</a></div>" : e.innerHTML = '<div class="dialog_header"><table>  <tbody>    <tr>      <td class="header_left">        <label class="touchable_button">          <input type="submit" value="' + n("sdk.fbt")._("Cancel") + '"            id="fb_dialog_loader_close"/>        </label>      </td>      <td class="header_center">        <div>         ' + n("sdk.fbt")._("Loading...") + '        </div>      </td>      <td class="header_right">      </td>    </tr>  </tbody></table></div>', f.create({
                    classes: "loading" + (f.isTabletStyle() ? " centered" : ""),
                    content: e
                })
            },
            _setDialogOverlayStyle: function() {
                f._overlayEl != null && r("sdk.DialogUtils").applyScreenDimensions(f._overlayEl)
            },
            _showTabletOverlay: function(t) {
                f.isTabletStyle() && (f._overlayEl == null ? (t = r("sdk.DialogUtils").setupNewDarkOverlay(), t.className = "", f._overlayEl = t, r("sdk.Content").append(f._overlayEl, null)) : f._overlayEl.className = "")
            },
            _hideTabletOverlay: function() {
                f.isTabletStyle() && (f._overlayEl != null && (f._overlayEl.className = "hidden"), f._overlayListeners.forEach(function(e) {
                    return e.remove()
                }), f._overlayListeners = [])
            },
            showLoader: function(t, o) {
                t || (t = function() {});
                var e = function() {
                    f._hideLoader(), r("sdk.DialogUtils").onDialogHideCleanup(f.isTabletStyle()), f._hideTabletOverlay(), t != null && t()
                };
                f._showTabletOverlay(e), f._loaderEl || (f._loaderEl = f._findRoot(n("sdk.UA").mobile() ? f._createMobileLoader() : f._createWWWLoader(o))), o = document.getElementById("fb_dialog_loader_close"), o && (r("sdk.DOM").removeCss(o, "fb_hidden"), o = r("DOMEventListener").add(o, "click", e), f._overlayListeners.push(o)), f._loaderEl != null && f._makeActive(f._loaderEl)
            },
            _hideLoader: function() {
                f._loaderEl && f._loaderEl == f._active && (f._loaderEl.style.top = "-10000px")
            },
            _makeActive: function(t) {
                f._setDialogSizes(), f._lowerActive(), f._active = t, n("sdk.Runtime").isEnvironment(n("sdk.Runtime").ENVIRONMENTS.CANVAS) && n("sdk.Canvas.Environment").getPageInfo(function(e) {
                    f._centerActive(e)
                }), f._centerActive()
            },
            _lowerActive: function() {
                f._active && (f._active.style.top = "-10000px", f._active = null)
            },
            _removeStacked: function(t) {
                f._stack = f._stack.filter(function(e) {
                    return e != t
                })
            },
            _centerActive: function(t) {
                var e = f._active;
                e && r("sdk.DialogUtils").setDialogPositionToCenter(e, f.isTabletStyle(), t)
            },
            _setDialogSizes: function(t) {
                if (t === void 0 && (t = !1), !!n("sdk.UA").mobile()) {
                    for (var e in f._dialogs)
                        if (Object.prototype.hasOwnProperty.call(f._dialogs, e)) {
                            var r = document.getElementById(e);
                            r && (r.style.width = f.getDefaultSize().width + "px", t || (r.style.height = f.getDefaultSize().height + "px"))
                        }
                }
            },
            getDefaultSize: function() {
                if (n("sdk.UA").mobile()) {
                    var e = p();
                    if (e) {
                        var t;
                        return ((t = (t = r("sdk.DOM").getViewportInfo()) == null ? void 0 : t.width) != null ? t : u <= e.width) && (e.width = (t = (t = r("sdk.DOM").getViewportInfo()) == null ? void 0 : t.width) != null ? t : u - l), ((t = (t = r("sdk.DOM").getViewportInfo()) == null ? void 0 : t.height) != null ? t : s <= e.height) && (e.height = (t = (t = r("sdk.DOM").getViewportInfo()) == null ? void 0 : t.height) != null ? t : s - l), e
                    }
                    if (n("sdk.UA").ipad()) return {
                        width: u,
                        height: s
                    };
                    if (n("sdk.UA").android()) return {
                        width: screen.availWidth,
                        height: screen.availHeight
                    };
                    t = window.innerWidth, e = window.innerHeight;
                    var o = t / e > 1.2;
                    return {
                        width: t,
                        height: Math.max(e, o ? screen.width : screen.height)
                    }
                }
                return {
                    width: m,
                    height: d
                }
            },
            _handleOrientationChange: function() {
                var e;
                if (f._availScreenWidth = (e = (e = r("sdk.DOM").getViewportInfo()) == null ? void 0 : e.width) != null ? e : u, f.isTabletStyle()) f._setDialogSizes(!0), f._centerActive(), f._setDialogOverlayStyle();
                else {
                    e = f.getDefaultSize().width;
                    for (var t in f._dialogs)
                        if (Object.prototype.hasOwnProperty.call(f._dialogs, t)) {
                            var n = document.getElementById(t);
                            n && (n.style.width = e + "px")
                        }
                }
            },
            _addOrientationHandler: function() {
                var e;
                n("sdk.UA").mobile() && (f._availScreenWidth = (e = (e = r("sdk.DOM").getViewportInfo()) == null ? void 0 : e.width) != null ? e : u, r("sdk.DialogUtils").addMobileOrientationChangeAction(f._handleOrientationChange))
            },
            create: function(t) {
                var e = r("sdk.DialogUtils").setupNewDialog(t);
                return r("sdk.Content").append(e.dialogElement), t.visible && f.show(e.dialogElement), typeof t.styles == "object" && c("Object", "assign", !1, e.dialogElement.style, t.styles), e.contentRoot
            },
            show: function(t) {
                var e = f._findRoot(t);
                e != null && (f._removeStacked(e), f._hideLoader(), f._makeActive(e), f._stack.push(e), "fbCallID" in t && f.get(t.fbCallID).inform("iframe_show").trackEvent("show"))
            },
            hide: function(t) {
                var e = f._findRoot(t);
                f._hideLoader(), e == f._active && (f._lowerActive(), r("sdk.DialogUtils").onDialogHideCleanup(f.isTabletStyle()), f._hideTabletOverlay(), "fbCallID" in t && f.get(t.fbCallID).inform("iframe_hide").trackEvent("hide"))
            },
            remove: function(t) {
                var e = f._findRoot(t);
                e && (t = f._active == e, f._removeStacked(e), t ? (f._hideLoader(), f._stack.length > 0 ? f.show(f._stack.pop()) : (f._lowerActive(), r("sdk.DialogUtils").onDialogHideCleanup(f.isTabletStyle()), f._hideTabletOverlay())) : f._active === null && f._stack.length > 0 && f.show(f._stack.pop()), window.setTimeout(function() {
                    var t;
                    (t = e.parentNode) == null || t.removeChild(e)
                }, 3e3))
            },
            isActive: function(t) {
                return t = f._findRoot(t), t != null && t === f._active
            },
            isTabletStyle: function() {
                if (!n("sdk.UA").mobile()) return !1;
                var e = p();
                return e != null && (e.height >= s || e.width >= u)
            }
        };
    e = f, i.default = e
}, 98)