__d("sdk.XD", ["JSSDKXDConfig", "Log", "QueryString", "Queue", "UrlMap", "guid", "isFacebookDotNetURI", "isFacebookURI", "isInstagramURI", "resolveWindow", "sdk.Event", "sdk.RPC", "sdk.Runtime", "sdk.Scribe", "sdk.URI", "sdk.feature"], function(e, t, n, r, o, a, i) {
    var l = new(n("Queue")),
        s = "parent",
        u = null,
        d = /^https:\/\/.*\.(facebook|instagram)\.(com|net)$/;
    e = r("JSSDKXDConfig").useCdn ? "cdn" : "www";
    var m = r("UrlMap").resolve(e) + r("JSSDKXDConfig").XXdUrl;
    t = function() {
        if ("origin" in location) {
            if (location.origin && location.origin != "null") return location.origin;
            if (window !== window.parent) try {
                var e = parent.location.origin;
                if (e && e != "null") return e
            } catch (e) {}
        }
        return location.protocol + "//" + location.host
    };
    var p = n("guid")(),
        _ = t(),
        f = !1,
        g = new(n("Queue"));
    n("sdk.RPC").setInQueue(g);

    function h(e) {
        r("Log").info("Remote XD can talk to facebook.com (%s)", e), n("sdk.Runtime").setEnvironment(e === "canvas" ? n("sdk.Runtime").ENVIRONMENTS.CANVAS : n("sdk.Runtime").ENVIRONMENTS.PAGETAB)
    }

    function y(e, t) {
        if (!t) throw r("Log").error("No senderOrigin"), new Error;
        switch (e.xd_action) {
            case "plugin_ready":
                if (typeof e.name == "string") {
                    var o = e.name;
                    if (r("Log").info("Plugin %s ready from %s", o, t), d.test(t)) {
                        var a = n("Queue").get(o, {});
                        a.start(function(e) {
                            if (e == null) {
                                r("Log").warn("Discarding null message from %s to %s on %s", t, o, _);
                                return
                            }
                            window.frames[o] != null ? window.frames[o].postMessage({
                                xdArbiterHandleMessage: !0,
                                message: e,
                                origin: _
                            }, t) : r("Log").info("Message discarded for plugin at window.frames[%s] which may have been removed by a new XFBML.parse() call.", o)
                        })
                    } else {
                        r("Log").error("Plugin attempted to register from non-Facebook domain %s", t);
                        return
                    }
                } else r("Log").error("plugin_ready message received without a name");
                break
        }
        e.data != null && (typeof e.data == "object" || typeof e.data == "string") && C(e.data, t)
    }

    function C(e, t) {
        var o = new(n("sdk.URI"))(t);
        if (!(t != null && t !== "native" && !n("isFacebookURI")(o) && !n("isFacebookDotNetURI")(o) && !n("isInstagramURI")(o))) {
            if (typeof e == "string") {
                if (/^FB_RPC:/.test(e)) {
                    g.enqueue(e.substring(7));
                    return
                }
                if (e.substring(0, 1) == "{") try {
                    e = c("JSON", "parse", !1, e)
                } catch (t) {
                    r("Log").warn("Failed to decode %s as JSON", e);
                    return
                } else e = n("QueryString").decode(e)
            }
            if (o = e, o.xd_action) {
                y(o, t);
                return
            }
            typeof o.cb == "string" && (e = R._callbacks[o.cb], R._forever[o.cb] || delete R._callbacks[o.cb], e && e(o))
        }
    }

    function b(e, t) {
        e == "facebook" ? (t.relation = s, l.enqueue(t), !n("sdk.Runtime").isCanvasEnvironment() && !l.isStarted() && S(u)) : n("Queue").get(e, {}).enqueue(t)
    }
    n("sdk.RPC").getOutQueue().start(function(e) {
        l.enqueue("FB_RPC:" + e)
    });

    function v(e) {
        f || (f = !0, window.addEventListener("message", function(e) {
            var t = e.data,
                o = e.origin || "native";
            if (!/^(https?:\/\/|native$)/.test(o)) {
                r("Log").debug("Received message from invalid origin type: %s", o);
                return
            }
            if (d.test(o))
                if (typeof t == "string") C(t, o);
                else {
                    if (e.source == parent && e.data.xdArbiterRegisterAck && d.test(o)) {
                        typeof e.data.xdArbiterRegisterAck == "string" && e.data.xdArbiterRegisterAck !== "" && h(e.data.xdArbiterRegisterAck), l.isStarted() || l.start(function(e) {
                            if (e == null) {
                                r("Log").warn("Discarding null message from %s to %s", _, o);
                                return
                            }
                            var t = parent;
                            typeof e == "object" && typeof e.relation == "string" && (t = n("resolveWindow")(e.relation)), ((t = t) != null ? t : parent).postMessage({
                                xdArbiterHandleMessage: !0,
                                message: e,
                                origin: _
                            }, o)
                        });
                        return
                    }
                    return
                }
        }), n("sdk.Runtime").isCanvasEnvironment() && S(e))
    }

    function S(e) {
        var t;
        if (f || v(), window.parent != top) {
            r("Log").warn("cannot deliver messages to facebook unless window.parent is top and facebook.com.");
            return
        }
        var o = (t = n("sdk.feature")("xd_timeout", 6e4)) != null ? t : 6e4;
        t = 200;
        var a = 0,
            i = o / t,
            s = function() {
                return parent.postMessage({
                    xdArbiterRegister: !0,
                    xdProxyName: e,
                    origin: _
                }, "*")
            };
        a = window.setInterval(function() {
            if (!l.isStarted() && i > 0) i--, r("Log").debug("resending xdArbiterRegister"), s();
            else if (window.clearInterval(a), i === 0) {
                r("sdk.Scribe").log("jssdk_error", {
                    appId: n("sdk.Runtime").getClientID(),
                    error: "XD_FB_QUEUE_INITIALIZATION",
                    extra: {
                        message: "Failed to initialize in " + o + "ms"
                    }
                }), r("Log").error("xdAbiterRegisterAck not received");
                return
            }
        }, t)
    }
    var R = {
        rpc: n("sdk.RPC"),
        _callbacks: {},
        _forever: {},
        _channel: p,
        _origin: _,
        onMessage: C,
        init: v,
        sendToFacebook: b,
        inform: function(t, n, r, o) {
            b("facebook", {
                method: t,
                params: c("JSON", "stringify", !1, n || {}),
                behavior: o || "p",
                relation: r
            })
        },
        handler: function(t, r, o, a) {
            return t = "#" + n("QueryString").encode({
                cb: R.registerCallback(t, o, a),
                origin: _ + "/" + p,
                domain: location.hostname,
                relation: r || "opener",
                is_canvas: n("sdk.Runtime").isCanvasEnvironment()
            }), m + t
        },
        registerCallback: function(t, r, o) {
            return o = o || n("guid")(), r && (R._forever[o] = !0), R._callbacks[o] = t, o
        }
    };
    r("sdk.Event").subscribe("init:post", function(e) {
        u = e.xdProxyName, v(e.xdProxyName)
    }), a.exports = R
}, 34)