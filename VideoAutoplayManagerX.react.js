__d("VideoAutoplayManagerX.react", ["CometThrottle", "CometThrottledDebounce", "CoreVideoPlayerAutoplayClientUtils", "FBLogger", "Locale", "VideoAutoplayLocalScopeProvider.react", "VideoAutoplayManagerUtils", "VideoPlayerAutoplayContexts", "VideoPlayerAutoplayRulesProvider", "WwwCometVideoAutoplayFalcoEvent", "clearTimeout", "react", "setTimeout"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useCallback,
        d = u.useEffect,
        m = u.useId,
        p = u.useMemo,
        _ = u.useRef,
        f = 15,
        g = 9e3,
        h = 750,
        y = 200;

    function C(e) {
        var t = e.children,
            n = m(),
            a = p(function() {
                return "MX::" + n
            }, [n]),
            i = _(a);
        d(function() {
            i.current = a
        }, [a]);
        var l = _(new Map),
            u = _(new Map),
            C = _(new Map),
            b = _(new Map),
            v = _(null),
            S = _(!1),
            R = _(0);
        d(function() {
            var e = S,
                t = v,
                n = l;
            return e.current = !1,
                function() {
                    e.current = !0, r("clearTimeout")(t.current);
                    for (var o = n.current.values(), a = o.next(); a.value != null;) {
                        var i = a.value,
                            l = i.longThrottle,
                            s = i.throttle,
                            u = i.throttledDebounce;
                        s.cancel(), l.cancel(), u.cancel(), a.done || (a = o.next())
                    }
                }
        }, []);
        var L = c(function(e) {
                var t;
                if (!S.current) {
                    var n = e.autoplayScopeID,
                        a = (t = b.current.get(n)) != null ? t : null,
                        l = o("VideoAutoplayManagerUtils").createPlayableArrayFromRegisteredVideosAndUpdateVideoState(n, u.current, C.current),
                        s = {
                            innerHeight: window.innerHeight,
                            innerWidth: window.innerWidth
                        },
                        c = s.innerHeight / 2;
                    l.sort(o("VideoAutoplayManagerUtils").createAutoplayVideosSorter(c, o("Locale").isRTL()));
                    for (var d = 0, m = l[d], p, _ = m == null; !_;) o("VideoAutoplayManagerUtils").shouldSkipBestAutoplayVideo(m, a, l.length) ? (m = l[++d], _ = m == null) : _ = !0;
                    if (p = m ? m.symbol : null, r("clearTimeout")(v.current), v.current = null, e.customAutoplaySelectionFunc && (p = e.customAutoplaySelectionFunc(l, p, a)), p !== a) {
                        if (a) {
                            var f = u.current.get(a);
                            if (f) {
                                var g = f.controller,
                                    h = g.getCurrentState(),
                                    y = h.paused,
                                    R = C.current.get(a),
                                    L = function(t) {
                                        o("CoreVideoPlayerAutoplayClientUtils").log(i.current, "[PAUSE] previously selected autoplay video: " + a), r("WwwCometVideoAutoplayFalcoEvent").log(function() {
                                            return {
                                                autoplay_event_name: "pause",
                                                autoplay_scope_id: n,
                                                event_creation_time: Date.now(),
                                                initiator: i.current,
                                                initiator_type: "autoplay_manager",
                                                selected_autoplay_video_symbol: p,
                                                target: a,
                                                target_current_autoplay_decision: t == null ? void 0 : t.currentAutoplayDecision
                                            }
                                        }), g.pause("autoplay_initiated")
                                    };
                                if (R) {
                                    var E = R.currentAutoplayDecision;
                                    E === "ALLOW" && !y && L(R)
                                } else L()
                            }
                        }
                        if (p) {
                            var k = u.current.get(p);
                            if (k) {
                                var I = k.controller;
                                o("CoreVideoPlayerAutoplayClientUtils").log(i.current, "[PLAY] newly selected autoplay video: " + p);
                                var T = C.current.get(p) || null;
                                r("WwwCometVideoAutoplayFalcoEvent").log(function() {
                                    return {
                                        autoplay_event_name: "play",
                                        autoplay_scope_id: n,
                                        event_creation_time: Date.now(),
                                        initiator: i.current,
                                        initiator_type: "autoplay_manager",
                                        selected_autoplay_video_symbol: p,
                                        target: a,
                                        target_current_autoplay_decision: T == null ? void 0 : T.currentAutoplayDecision
                                    }
                                }), r("setTimeout")(function() {
                                    I.play("autoplay_initiated")
                                }, 0)
                            }
                        }
                        b.current.set(n, p)
                    }
                }
            }, []),
            E = c(function(e) {
                var t = e.autoplayScopeID;
                return {
                    selectedAutoplayVideoSymbol: b.current.get(t)
                }
            }, []),
            k = c(function(e, t, n, a, s, c) {
                o("CoreVideoPlayerAutoplayClientUtils").log(i.current, "[Register] " + e), u.current.set(e, {
                    autoplayLocalScope: n,
                    controller: a,
                    hiddenSubtreePassive: s,
                    instanceKey: t,
                    shouldAutoplayManageVideo: c,
                    symbol: e
                });
                var d = n.autoplayScopeID;
                l.current.has(d) || l.current.set(d, {
                    longThrottle: r("CometThrottle")(L, h),
                    throttle: r("CometThrottle")(L, y),
                    throttledDebounce: r("CometThrottledDebounce")(L, f, g)
                })
            }, []),
            I = c(function(e, t, n) {
                var o = u.current.get(e);
                if (o) {
                    var a = o.autoplayLocalScope,
                        i = a.autoplayScopeID,
                        s = C.current.get(e),
                        c = s ? s.previousAutoplayDecision : null,
                        d = s ? s.previousVideoPlayerViewabilityInfo : null;
                    C.current.set(e, {
                        currentAutoplayDecision: t,
                        previousAutoplayDecision: c,
                        previousVideoPlayerViewabilityInfo: d,
                        symbol: e,
                        videoPlayerViewabilityInfo: n
                    });
                    var m = !0;
                    (t === "IGNORE" || s && s.currentAutoplayDecision === "IGNORE") && (m = !1);
                    var p = b.current.get(i) || null;
                    if (p === e && t !== "ALLOW" && b.current.set(i, null), m) {
                        var _ = l.current.get(i);
                        _ && _.throttledDebounce(a)
                    }
                } else r("FBLogger")("comet_video_player").mustfix("Received an update for an unregisterd video unit: %s", e);
                R.current = Date.now()
            }, []),
            T = c(function(e) {
                if (o("CoreVideoPlayerAutoplayClientUtils").log(i.current, "[Unregister] " + e), u.current.has(e)) {
                    var t = u.current.get(e);
                    if (t) {
                        var n, a = t.autoplayLocalScope,
                            s = a.autoplayScopeID;
                        C.current.delete(e);
                        var c = (n = b.current.get(s)) != null ? n : null;
                        if (c === e) {
                            b.current.set(s, null);
                            var d = l.current.get(s);
                            d ? d.throttledDebounce(a) : r("FBLogger")("comet_video_player").mustfix("No throttles exist for the current scope: %s, this is probably an error.", s)
                        }
                        u.current.delete(e)
                    }
                }
            }, []),
            D = p(function() {
                return {
                    getAutoplayManagerDebugInfo: E,
                    register: k,
                    unregister: T,
                    update: I
                }
            }, [E, k, T, I]),
            x = o("VideoPlayerAutoplayRulesProvider").provideAutoplayRules("basic");
        return s.jsx(o("VideoPlayerAutoplayContexts").AutoplayApiContext.Provider, {
            value: D,
            children: s.jsx(r("VideoAutoplayLocalScopeProvider.react"), {
                autoplayLocalRules: x,
                children: t
            })
        })
    }
    C.displayName = C.name + " [from " + i.id + "]", l.default = C
}), 98)