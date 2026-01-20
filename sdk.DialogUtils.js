__d("sdk.DialogUtils", ["DOMEventListener", "sdk.Content", "sdk.DOM", "sdk.UA"], function(a, l, n, r, s, u, i) {
    "use strict";
    var e = 590,
        t = 240,
        o = 575;

    function a() {
        return window.innerWidth < window.innerHeight
    }

    function l(e, t, n) {
        var o = null;
        return r("DOMEventListener").add(e, "click", function() {
            o !== null && (window.clearTimeout(o), o = null, t()), o = window.setTimeout(function() {
                o = null
            }, n)
        })
    }

    function s(e, t, n) {
        var o, a, i = function() {
            o = window.setTimeout(t, n)
        };
        return i(), r("DOMEventListener").add(e, "mouseenter", function() {
            window.clearTimeout(o), a || (a = r("DOMEventListener").add(e, "mouseleave", function() {
                i()
            }))
        })
    }

    function u(e) {
        if (!n("sdk.UA").mobile()) return null;
        var t = "onorientationchange" in window ? "orientationchange" : "resize",
            o = function(n) {
                return window.setTimeout(function(t) {
                    return e(t)
                }, 50)
            };
        return r("DOMEventListener").add(window, t, o)
    }

    function c(e) {
        if (e != null) {
            var t = r("sdk.DOM").getViewportInfo();
            e.style.minHeight = t.height ? t.height + "px" : "", e.style.top = t.scrollTop ? t.scrollTop + "px" : ""
        }
    }

    function d(a, i, l) {
        var s, u, c, d = function(t) {
                return typeof t == "number" ? t : parseInt(t, 10)
            },
            m = r("sdk.DOM").getViewportInfo(),
            p = d(a.offsetWidth);
        d = d(a.offsetHeight), s = (s = m.scrollLeft) != null ? s : 0 + ((s = m.width) != null ? s : o - p) / 2, p = ((p = m.height) != null ? p : t - d) / 2.5, s < p && (p = s), u = (u = m.height) != null ? u : t - d - p, c = ((c = m.height) != null ? c : t - d) / 2, l && (c = l.scrollTop - l.offsetTop + (l.clientHeight - d) / 2), c < p ? c = p : c > u && (c = u), c += (l = m.scrollTop) != null ? l : 0, n("sdk.UA").mobile() && (p = 100, i ? (p += ((u = m.height) != null ? u : e - d) / 2, r("sdk.DOM").addCss(document.body, "fb_reposition")) : (r("sdk.DOM").addCss(document.body, "fb_hidden"), document.body.style.width = "auto", c = 1e4), l = r("sdk.DOM").getByClass("fb_dialog_padding", a), l.length && (l[0].style.height = p + "px")), a.style.left = (s > 0 ? s : 0) + "px", a.style.top = (c > 0 ? c : 0) + "px"
    }

    function m(t, n, o) {
        d(t, n, o), n = r("sdk.DOM").getViewportInfo(), n = (o = n.scrollTop) != null ? o : 0 + ((o = n.height) != null ? o : e - t.offsetHeight) * .05, r("sdk.DOM").setStyle(t, "top", n + "px")
    }

    function p() {
        var e = document.createElement("div");
        return e.setAttribute("id", "fb_dialog_ipad_overlay"), c(e), e
    }

    function _(e) {
        e = e || {};
        var t = document.createElement("div"),
            o = e;
        if (o = o.onClose, e.closeIcon && o) {
            var a = document.createElement("a");
            a.className = "fb_dialog_close_icon", r("DOMEventListener").add(a, "click", o), t.appendChild(a)
        }
        return o = "fb_dialog", o += " " + (e.classes || ""), o += n("sdk.UA").mobile() ? " fb_dialog_mobile" : " fb_dialog_advanced", t.className = o, e.width && (a = parseInt(e.width, 10), isNaN(a) || (t.style.width = a + "px")), o = document.createElement("div"), e.content && r("sdk.Content").append(e.content, o), o.className = "fb_dialog_content", t.appendChild(o), n("sdk.UA").mobile() && (a = document.createElement("div"), a.className = "fb_dialog_padding", t.appendChild(a)), {
            dialogElement: t,
            contentRoot: o
        }
    }

    function f(e) {
        var t = document.body;
        e ? r("sdk.DOM").removeCss(t, "fb_reposition") : r("sdk.DOM").removeCss(t, "fb_hidden")
    }
    i.isOrientationPotrait = a, i.addDoubleClickAction = l, i.addIdleDesktopAction = s, i.addMobileOrientationChangeAction = u, i.applyScreenDimensions = c, i.setDialogPositionToCenter = d, i.setDialogPositionToTop = m, i.setupNewDarkOverlay = p, i.setupNewDialog = _, i.onDialogHideCleanup = f
}, 98)