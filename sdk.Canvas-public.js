__d("sdk.Canvas-public", ["Assert", "FB", "Log", "sdk.Canvas.Environment", "sdk.Canvas.IframeHandling", "sdk.Canvas.Navigation", "sdk.Canvas.Plugin", "sdk.Canvas.Prefetcher", "sdk.Canvas.Tti", "sdk.Event", "sdk.RPC", "sdk.Runtime"], function(e, o, n, r, a, l, i) {
    function e() {
        n("FB").provide("Canvas", {
            setSize: function(t) {
                return n("Assert").maybeObject(t, "Invalid argument"), n("sdk.Canvas.IframeHandling").setSize.apply(null, arguments)
            },
            setAutoGrow: function() {
                return n("sdk.Canvas.IframeHandling").setAutoGrow.apply(null, arguments)
            },
            getPageInfo: function(t) {
                return n("Assert").isFunction(t, "Invalid argument"), n("sdk.Canvas.Environment").getPageInfo.apply(null, arguments)
            },
            scrollTo: function(t, r) {
                return n("Assert").maybeNumber(t, "Invalid argument"), n("Assert").maybeNumber(r, "Invalid argument"), n("sdk.Canvas.Environment").scrollTo.apply(null, arguments)
            },
            setDoneLoading: function(t) {
                return n("Assert").maybeFunction(t, "Invalid argument"), n("sdk.Canvas.Tti").setDoneLoading.apply(null, arguments)
            },
            startTimer: function() {
                return n("sdk.Canvas.Tti").startTimer.apply(null, arguments)
            },
            stopTimer: function(t) {
                return n("Assert").maybeFunction(t, "Invalid argument"), n("sdk.Canvas.Tti").stopTimer.apply(null, arguments)
            },
            setUrlHandler: function(t) {
                return n("Assert").isFunction(t, "Invalid argument"), n("sdk.Canvas.Navigation").setUrlHandler.apply(null, arguments)
            }
        }), n("sdk.RPC").local.fireEvent = c(r("sdk.Event").fire, "bind", !0, r("sdk.Event")), r("sdk.Event").subscribe("init:post", function(e) {
            n("sdk.Runtime").isEnvironment(n("sdk.Runtime").ENVIRONMENTS.CANVAS) && (n("Assert").isTrue(!e.hideFlashCallback || !e.hidePluginCallback, "cannot specify deprecated hideFlashCallback and new hidePluginCallback"), n("sdk.Canvas.Plugin")._setHidePluginCallback(e.hidePluginCallback || e.hideFlashCallback))
        })
    }

    function t() {
        n("sdk.RPC").local.hidePluginObjects = function() {
            r("Log").info("hidePluginObjects called"), n("sdk.Canvas.Plugin").hidePluginCallback({
                state: "opened"
            })
        }, n("sdk.RPC").local.showPluginObjects = function() {
            r("Log").info("showPluginObjects called"), n("sdk.Canvas.Plugin").hidePluginCallback({
                state: "closed"
            })
        }, n("sdk.RPC").local.showFlashObjects = n("sdk.RPC").local.showPluginObjects, n("sdk.RPC").local.hideFlashObjects = n("sdk.RPC").local.hidePluginObjects
    }

    function o() {
        t(), n("FB").provide("Canvas.Plugin", n("sdk.Canvas.Plugin"))
    }

    function a() {
        n("FB").provide("Canvas.Prefetcher", n("sdk.Canvas.Prefetcher")), r("sdk.Event").subscribe("init:post", function(e) {
            n("sdk.Runtime").isEnvironment(n("sdk.Runtime").ENVIRONMENTS.CANVAS) && n("sdk.Canvas.Prefetcher")._maybeSample()
        })
    }

    function l() {
        r("sdk.Event").subscribe(r("sdk.Event").SUBSCRIBE, e), r("sdk.Event").subscribe(r("sdk.Event").UNSUBSCRIBE, t), n("sdk.RPC").stub("useFriendsOnline");

        function e(e, t) {
            e == "canvas.friendsOnlineUpdated" && t.length === 1 && n("sdk.RPC").remote.useFriendsOnline(!0)
        }

        function t(e, t) {
            e == "canvas.friendsOnlineUpdated" && t.length === 0 && n("sdk.RPC").remote.useFriendsOnline(!1)
        }
    }
    e = {
        init: e,
        initCanvasPlugin: o,
        initCanvasPrefetcher: a,
        initCanvasPresence: l,
        initRPC: t
    }, o = e, i.default = o
}, 98)