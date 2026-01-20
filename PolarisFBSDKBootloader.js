__d("PolarisFBSDKBootloader", ["requireDeferred", "vulture"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = r("requireDeferred")("PolarisFBSDK").__setRef("PolarisFBSDKBootloader"),
        s = "FB",
        u = ["AppEvents.EventNames", "AppEvents.ParameterNames", "AppEvents.activateApp", "AppEvents.clearAppVersion", "AppEvents.clearUserID", "AppEvents.getAppVersion", "AppEvents.getUserID", "AppEvents.logEvent", "AppEvents.logPageView", "AppEvents.logPurchase", "AppEvents.setAppVersion", "AppEvents.setUserID", "AppEvents.updateUserProperties", "Canvas.Plugin.showPluginElement", "Canvas.Plugin.hidePluginElement", "Canvas.Prefetcher.addStaticResource", "Canvas.Prefetcher.setCollectionMode", "Canvas.getPageInfo", "Canvas.scrollTo", "Canvas.setAutoGrow", "Canvas.setDoneLoading", "Canvas.setSize", "Canvas.setUrlHandler", "Canvas.startTimer", "Canvas.stopTimer", "Event.subscribe", "Event.unsubscribe", "XFBML.parse", "addFriend", "api", "getAccessToken", "getAuthResponse", "getLoginStatus", "getUserID", "init", "login", "logout", "publish", "share", "ui"];

    function c() {
        if (!window[s] && window.JSON) {
            for (var t = window[s] = {
                    __buffer: {
                        replay: function() {
                            for (var e = this, t = function(n) {
                                    r("vulture")("TcycBaMDrBAVWD3GyUq5XjrSwf0=");
                                    var t = window[s];
                                    e.calls[n][0].split(".").forEach(function(e) {
                                        return r("vulture")("3l0OSLHyN3zhXvkgOv2sS_WzoaA="), t = t[e]
                                    }), t.apply(null, e.calls[n][1])
                                }, n = 0; n < this.calls.length; n++) t(n);
                            this.calls = []
                        },
                        calls: [],
                        opts: null
                    },
                    getUserID: function() {
                        return r("vulture")("5KmakjWrjhnDe4uStsXBn0x9Xcg="), ""
                    },
                    getAuthResponse: function() {
                        return r("vulture")("xSSGdg0WpM6dphEh8dShpVE_G50="), null
                    },
                    getAccessToken: function() {
                        return r("vulture")("MFajAVYJ-OLBPgNBkAiMPe21ZzY="), null
                    },
                    init: function(n) {
                        r("vulture")("h2JgBRd8y4WV8Bk4yoyDbZSciHE="), t.__buffer.opts = n
                    }
                }, n = 0; n < u.length; n++) {
                var o = u[n];
                if (!(o in t)) {
                    for (var a = o.split("."), i = a.pop(), l = t, c = 0; c < a.length; c++) l = l[a[c]] || (l[a[c]] = {});
                    l[i] = (function(e) {
                        if (e !== "init") return function() {
                            r("vulture")("RIVhoOpxb1xBPy_E-qvgKQZeM5I="), t.__buffer.calls.push([e, Array.prototype.slice.call(arguments)])
                        }
                    })(o)
                }
            }
            e.onReady(function(e) {
                return e()
            })
        }
    }
    l.default = c
}), 98)