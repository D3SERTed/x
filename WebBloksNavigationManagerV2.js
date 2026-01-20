__d("WebBloksNavigationManagerV2", ["WebBloksErrors", "WebBloksSSRUtils", "WebBloksScreen", "WebBloksUtils"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = Date.now().toString(36) + Math.random().toString(36).substring(2),
        s = (function() {
            function t(e, t, n) {
                var r = this;
                this.screenChangeListener = new(o("WebBloksUtils")).EventEmitter, this.screenStacks = [], this.modals = [], this.screensCache = new Map, this.navigationDirection = "forward", this.pendingCloses = [], this.pendingOpen = null, this.currentScreenPointer = {
                    stackIndex: -1,
                    screenIndex: -1,
                    isModal: !1,
                    modalIndex: -1
                }, this.$1 = function(e) {
                    var t = e.state;
                    r.$3(t)
                }, this.$2 = function() {
                    document.visibilityState === "hidden" && r.pendingCloses.length > 0 && r.pendingCloses.map(function() {
                        var e;
                        return (e = r.pendingCloses.pop()) == null ? void 0 : e()
                    })
                }, this.objectSet = e, this.disableHistoryStack = o("WebBloksSSRUtils").canUseDOM ? t : !0, this.enableCometRouter = n, !this.disableHistoryStack && (this.enableCometRouter || (window.addEventListener("popstate", this.$1), window.addEventListener("visibilitychange", this.$2)))
            }
            var n = t.prototype;
            return n.$3 = function(n) {
                var t;
                if (n.isWebBloks) {
                    this.navigationDirection = this.$4(babelHelpers.extends({}, n.screenPointer));
                    var r = (t = this.getCurrentModal()) != null ? t : this.getCurrentScreen();
                    r == null || r.onExit(this.navigationDirection), r == null || r.dismiss();
                    var a = this.screensCache.get(n.screenId);
                    if ((n.sessionId !== e || a == null) && window.location.reload(), (a == null ? void 0 : a.controllerName) != null) {
                        var i;
                        (i = this.objectSet.environment.controllerNavigationLogger) == null || i.setCurrentController(a.controllerName)
                    }
                    if (this.currentScreenPointer = babelHelpers.extends({}, n.screenPointer), this.notifyChanged(), this.pendingCloses.length > 0) {
                        var l = this.pendingCloses.pop();
                        l && l()
                    }
                    if (this.pendingOpen && this.pendingCloses.length === 0) {
                        var s = this.pendingOpen;
                        this.pendingOpen = null, s()
                    }
                    n.pageTitle != null && o("WebBloksSSRUtils").canUseDOM && (document.title = n.pageTitle)
                }
            }, n.open = function(t, n, r) {
                var e = this;
                r === void 0 && (r = !1), this.$5("open", function() {
                    e.$6(t, n, r)
                })
            }, n.$6 = function(t, n, r) {
                var e;
                r === void 0 && (r = !1);
                var o = (e = this.getCurrentModal()) != null ? e : this.getCurrentScreen();
                if (o == null || o.onExit("forward"), this.navigationDirection = "forward", t.options.isModal === !0) {
                    var a = this.currentScreenPointer,
                        i = a.stackIndex,
                        l = a.modalIndex,
                        s = this.$7(t, i);
                    this.modals.splice(l + 1), this.modals.push(s), this.$8({
                        isModal: !0,
                        modalIndex: this.modals.length - 1
                    }), this.$9(t, r), this.notifyChanged();
                    return
                }
                var u = this.getModalCount();
                if (u > 0) {
                    o == null || o.clearDismissCallback(), this.close("close"), this.open(t, n, r);
                    return
                }
                if (n === !0) {
                    var c = this.$10();
                    c != null ? this.$11(t, c) : this.$12(t)
                } else this.$12(t);
                this.$9(t, r), this.notifyChanged()
            }, n.close = function(t, n, r) {
                var e = this;
                this.$5("close", function() {
                    e.$13(t, n, r)
                })
            }, n.$13 = function(t, n, r) {
                var e = this.currentScreenPointer.isModal,
                    a = this.$10();
                if (a == null) throw new(o("WebBloksErrors")).WebBloksError("Tried closing a screen when there are no modals or stacks");
                this.navigationDirection = "back";
                var i = 0;
                switch (t) {
                    case "close":
                        if (e) this.$14("modal"), i = this.getModalCount(), this.$15();
                        else {
                            this.$14("screen");
                            var l = this.currentScreenPointer.screenIndex;
                            i = l + 1, this.$16()
                        }
                        break;
                    case "pop": {
                        e ? (this.$14("modal"), this.$8({
                            modalIndex: this.currentScreenPointer.modalIndex - 1
                        })) : (this.$14("screen"), this.$8({
                            screenIndex: this.currentScreenPointer.screenIndex - 1
                        })), i = 1;
                        break
                    }
                    case "pop_to_screen": {
                        this.$14("screen");
                        for (var s = this.currentScreenPointer.screenIndex, u = !1; !u && s >= 0;) {
                            var c = this.screensCache.get(a[s]),
                                d = c == null ? void 0 : c.screenId;
                            d !== n ? (s--, i++) : (u = !0, r === !0 && (s--, i++))
                        }
                        if (!u) throw new(o("WebBloksErrors")).WebBloksError("Tried popping to a screenId that does not exist in the current stack");
                        this.$8({
                            screenIndex: s
                        });
                        break
                    }
                    case "close_all": {
                        e ? (this.$14("modal"), i = this.getModalCount() + this.getScreenCount()) : (this.$14("screen"), i = this.getScreenCount()), this.$17();
                        break
                    }
                }!e && (t === "pop" || t === "pop_to_screen") && this.currentScreenPointer.screenIndex === -1 && this.$16(), e && t === "pop" && this.currentScreenPointer.modalIndex === -1 && this.$15(), this.$18(i), this.notifyChanged()
            }, n.getVisibleScreens = function() {
                var e = [],
                    t = !1,
                    n = this.getCurrentScreen();
                n != null && (e.push(n), n.getIsOverlay() !== !0 && (t = !0));
                for (var r = this.currentScreenPointer.stackIndex - 1; r > -1 && !t;) {
                    var o = this.screenStacks[r],
                        a = o[o.length - 1],
                        i = this.screensCache.get(a);
                    i != null && (e.push(i), i.getIsOverlay() !== !0 && (t = !0)), r--
                }
                return {
                    screens: e.reverse(),
                    modal: this.getCurrentModal()
                }
            }, n.notifyChanged = function() {
                this.screenChangeListener.emit(this.getVisibleScreens())
            }, n.destroy = function() {
                window.removeEventListener("popstate", this.$1), window.removeEventListener("visibilitychange", this.$2), this.$17(), this.enableCometRouter || (this.screensCache.forEach(function(e) {
                    return e.destroy()
                }), this.screensCache.clear())
            }, n.refresh = function() {
                var e, t = (e = this.screenStacks[this.currentScreenPointer.stackIndex]) == null ? void 0 : e[this.currentScreenPointer.screenIndex],
                    n = this.screensCache.get(t);
                if (n != null) {
                    var r = n.uri,
                        a = n.appId,
                        i = n.params,
                        l = n.options,
                        s = r != null ? o("WebBloksScreen").WebBloksScreen.fromURI(n.objectSet, r, a, i, l) : a != null ? o("WebBloksScreen").WebBloksScreen.fromAppId(n.objectSet, a, i, l) : null;
                    if (s) {
                        this.push(s, !0);
                        return
                    }
                }
            }, n.replaceState = function(t) {
                if (!this.disableHistoryStack) {
                    var e = history.state;
                    e.uri !== t && window.history.replaceState(e, null, t)
                }
            }, n.replacePageTitle = function(t) {
                if (!this.disableHistoryStack) {
                    var e = history.state;
                    e.pageTitle !== t && o("WebBloksSSRUtils").canUseDOM && (document.title = t)
                }
            }, n.attachAndTriggerPopStateHandler = function() {
                this.disableHistoryStack || (window.addEventListener("popstate", this.$1), window.addEventListener("visibilitychange", this.$2), this.$3(window.history.state))
            }, n.push = function(t, n) {
                this.open(t, !0, n)
            }, n.pop = function() {
                this.close("pop")
            }, n.popAllModals = function() {
                this.getModalCount() > 0 && this.close("close")
            }, n.getModalCount = function() {
                return this.currentScreenPointer.isModal ? this.currentScreenPointer.modalIndex + 1 : 0
            }, n.getScreenCount = function(t) {
                t === void 0 && (t = !1);
                var e = this.currentScreenPointer,
                    n = e.stackIndex,
                    r = e.screenIndex;
                if (n < 0) return 0;
                var o = r + 1;
                if (t) return o;
                var a = this.screenStacks.slice(0, n).reduce(function(e, t) {
                    return e + t.length
                }, 0);
                return o + a
            }, n.getCurrentScreen = function() {
                var e = this.currentScreenPointer,
                    t = e.stackIndex,
                    n = e.screenIndex;
                if (t < 0 || n < 0) return null;
                var r = this.screenStacks[t];
                if (r == null) return null;
                var o = r[n];
                return this.screensCache.get(o)
            }, n.getCurrentModal = function() {
                var e = this.currentScreenPointer,
                    t = e.isModal,
                    n = e.modalIndex;
                if (!t || n < 0) return null;
                var r = this.modals[n];
                return this.screensCache.get(r)
            }, n.getNavigationDirection = function() {
                return this.navigationDirection
            }, n.$10 = function() {
                if (this.currentScreenPointer.isModal === !0) return this.modals;
                var e = this.currentScreenPointer.stackIndex;
                return e != null ? this.screenStacks[e] : null
            }, n.$11 = function(t, n) {
                var e = this.currentScreenPointer,
                    r = e.stackIndex,
                    o = e.screenIndex,
                    a = n.splice(o + 1);
                this.$19(a);
                var i = this.screenStacks.splice(r + 1);
                for (var l of i) this.$19(l);
                var s = this.modals.splice(0);
                this.$19(s), n.push(this.$7(t, r)), this.$8({
                    screenIndex: o + 1
                })
            }, n.$12 = function(t) {
                var e = this.currentScreenPointer,
                    n = e.stackIndex,
                    r = e.screenIndex,
                    o = this.screenStacks[n];
                if (o != null) {
                    var a = o.splice(r + 1);
                    this.$19(a)
                }
                var i = this.screenStacks.splice(n + 1);
                for (var l of i) this.$19(l);
                var s = this.modals.splice(0);
                this.$19(s), this.screenStacks.push([this.$7(t, n + 1)]), this.$8({
                    stackIndex: n + 1,
                    screenIndex: 0,
                    isModal: !1
                })
            }, n.$19 = function(t) {
                for (var e of t) {
                    var n = this.screensCache.get(e);
                    n != null && n.destroy(), this.screensCache.delete(e)
                }
            }, n.$14 = function(t) {
                if (this.disableHistoryStack) {
                    var e;
                    if (t === "screen" ? e = this.getCurrentScreen() : e = this.getCurrentModal(), e == null) throw new(o("WebBloksErrors")).WebBloksError("Unexpected null " + t + " while executing onExit callback");
                    e.onExit("back"), e.dismiss()
                }
            }, n.$4 = function(t) {
                var e = this.currentScreenPointer,
                    n = babelHelpers.extends({}, e, t);
                return e.isModal && !n.isModal ? "back" : !e.isModal && n.isModal ? "forward" : e.isModal && n.isModal ? n.modalIndex > e.modalIndex ? "forward" : "back" : n.stackIndex !== e.stackIndex ? n.stackIndex > e.stackIndex ? "forward" : "back" : n.screenIndex > e.screenIndex ? "forward" : "back"
            }, n.$8 = function(t) {
                var e = this.$4(t);
                e === "back" && !this.disableHistoryStack || (this.currentScreenPointer = babelHelpers.extends({}, this.currentScreenPointer, t))
            }, n.$15 = function() {
                this.$8({
                    isModal: !1,
                    modalIndex: -1
                })
            }, n.$16 = function() {
                var e = this.currentScreenPointer.stackIndex;
                e === 0 ? this.$8({
                    stackIndex: -1,
                    screenIndex: -1,
                    isModal: !1,
                    modalIndex: -1
                }) : this.$8({
                    stackIndex: e - 1,
                    screenIndex: this.screenStacks[e - 1].length - 1
                })
            }, n.$17 = function() {
                this.$8({
                    stackIndex: -1,
                    screenIndex: -1,
                    isModal: !1,
                    modalIndex: -1
                })
            }, n.$9 = function(n, r) {
                var t;
                if (!this.disableHistoryStack) {
                    var a = n.uri != null ? n.uri : "#",
                        i = null;
                    o("WebBloksSSRUtils").canUseDOM && (i = document.title);
                    var l = {
                        uri: a,
                        pageTitle: i,
                        screenId: this.$7(n, this.currentScreenPointer.stackIndex),
                        appId: n.appId,
                        isWebBloks: !0,
                        sessionId: e,
                        screenPointer: babelHelpers.extends({}, this.currentScreenPointer),
                        key: (t = window.history.state) == null ? void 0 : t.key
                    };
                    r ? window.history.replaceState(l, null, a) : window.history.pushState(l, null, a)
                }
            }, n.$18 = function(t) {
                this.disableHistoryStack || window.history.go(-t)
            }, n.$7 = function(t, n) {
                var e = t.options.isModal === !0 ? "modal" : "stack_" + n,
                    r = e + ":" + t.screenId;
                return t.screenIdWithStackIndex = r, this.screensCache.has(r) || this.screensCache.set(r, t), r
            }, n.$5 = function(t, n) {
                if (this.disableHistoryStack) {
                    n();
                    return
                }
                if (t === "open") {
                    this.pendingCloses.length ? this.pendingOpen = n : n();
                    return
                }
                if (t === "close") {
                    this.pendingOpen = null, this.pendingCloses.length > 0 ? this.pendingCloses.push(n) : (this.pendingCloses.push(null), n());
                    return
                }
            }, t
        })();
    l.NavigationManagerV2 = s
}), 98)