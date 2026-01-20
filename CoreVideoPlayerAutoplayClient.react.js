__d("CoreVideoPlayerAutoplayClient.react", ["CoreVideoPlayerAutoplayClientUtils", "HiddenSubtreePassiveContext", "VideoPlayerAutoplayHooks", "VideoPlayerDebugAutoplayAPI", "VideoPlayerHooks", "VideoPlayerViewabilityConstants", "WwwCometVideoAutoplayFalcoEvent", "evaluateVideoAutoplayDefaultAllowRule", "evaluateVideoAutoplayDefaultIgnoreRule", "makeSelectedAutoplayVideoSymbol", "react", "useAutoplayRulesEngine", "useConcurrentAutoplayManagementAPI", "useVideoAutoplayState"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = e || (e = o("react")),
        c = u.useCallback,
        d = u.useContext,
        m = u.useEffect,
        p = u.useId,
        _ = u.useMemo,
        f = u.useRef,
        g = u.useState;

    function h() {
        var e = p(),
            t = (s || (s = o("VideoPlayerHooks"))).useCanAutoplay(),
            n = s.useInstanceKey(),
            a = _(function() {
                return r("makeSelectedAutoplayVideoSymbol")(e, n)
            }, [e, n]),
            i = f(a);
        m(function() {
            i.current = a
        }, [a]);
        var l = d(r("HiddenSubtreePassiveContext")),
            u = s.useController(),
            h = f(!1),
            y = o("useConcurrentAutoplayManagementAPI").useAutoplayControlID();
        m(function() {
            o("CoreVideoPlayerAutoplayClientUtils").log(i.current, "[ASSUME CONTROL] " + y), u.registerControllingComponent(y)
        }, [u, y]);
        var C = s.useVideoPlayerPassiveViewabilityInfo(),
            b = s.usePaused(),
            v = f(b),
            S = o("VideoPlayerAutoplayHooks").useVideoAutoplayLocalScope(),
            R = f(S);
        m(function() {
            R.current = S
        }, [S]);
        var L = c(function() {
                var e = u.getCurrentState(),
                    t = e.lastPlayReason,
                    n = e.paused,
                    o = v.current;
                v.current = n;
                var a = C == null ? void 0 : C.getCurrent();
                if (a) {
                    var i = a.visiblePercentage,
                        l = !n && n !== o,
                        s = i < r("VideoPlayerViewabilityConstants").DEFAULT_VIEWABILITY_PERCENTAGE_FOR_PAUSE && i > 0;
                    R.current.disableScrollBeforePlayWhenOffscreen !== !0 && l && t === "user_initiated" && s && (h.current = !0)
                }
            }, [u, C]),
            E = f(L);
        m(function() {
            E.current = L
        }, [L]), m(function() {
            var e = u.subscribe(function() {
                L()
            });
            return function() {
                e.remove()
            }
        }, [u, L]);
        var k = r("useVideoAutoplayState")({
                noPauseOnBlurOrFocus: S.noPauseOnBlurOrFocus
            }),
            I = r("useAutoplayRulesEngine")(S.autoplayLocalRules),
            T = r(t === "allow" ? "evaluateVideoAutoplayDefaultAllowRule" : "evaluateVideoAutoplayDefaultIgnoreRule"),
            D = g(function() {
                return T
            }),
            x = D[0],
            $ = D[1],
            P = g(null),
            N = P[0],
            M = P[1],
            w = g(function() {
                return I.evaluateAutoplay(k, T)
            }),
            A = w[0],
            F = w[1],
            O = g(null),
            B = O[0],
            W = O[1],
            q = f(A),
            U = o("VideoPlayerAutoplayHooks").useAutoplayApi(),
            V = f(U);
        m(function() {
            V.current = U
        }, [U]);
        var H = t !== "dangerously_disable_autoplay_management";
        return m(function() {
            return U.register(a, n, S, u, l, H), r("WwwCometVideoAutoplayFalcoEvent").log(function() {
                    return {
                        autoplay_event_name: "register",
                        autoplay_scope_id: R.current.autoplayScopeID,
                        event_creation_time: Date.now(),
                        initiator: i.current,
                        initiator_type: "autoplay_component",
                        selected_autoplay_video_symbol: U.getAutoplayManagerDebugInfo(R.current).selectedAutoplayVideoSymbol,
                        target: i.current,
                        target_current_autoplay_decision: q.current
                    }
                }),
                function() {
                    U.unregister(a), r("WwwCometVideoAutoplayFalcoEvent").log(function() {
                        return {
                            autoplay_event_name: "unregister",
                            autoplay_scope_id: R.current.autoplayScopeID,
                            event_creation_time: Date.now(),
                            initiator: i.current,
                            initiator_type: "autoplay_component",
                            selected_autoplay_video_symbol: U.getAutoplayManagerDebugInfo(R.current).selectedAutoplayVideoSymbol,
                            target: i.current,
                            target_current_autoplay_decision: q.current
                        }
                    })
                }
        }, [U, S, u, l, n, H, a]), m(function() {
            var e = function() {
                    var e = I.evaluateAutoplay(k, T);
                    q.current = e;
                    var t = I.getRules(),
                        n = I.getIndexOfLastWinningRule(),
                        l = n >= 0 ? t[n] : T,
                        s = C && C.getCurrent(),
                        c = u.getCurrentState(),
                        d = c.paused;
                    if ((B === null || B !== e) && (F(e), W(e)), e === "PAUSE" && !d && u.isControllingComponent(y)) {
                        var m = !0;
                        if (E.current(), h.current) {
                            h.current = !1;
                            var p = s == null ? void 0 : s.positionToViewport;
                            p && u.scrollIntoView(p.top < 0), m = !1
                        }
                        if (m) {
                            var _ = "[PAUSE] via short-circuit on " + (l.displayName || l.name) + ".";
                            o("CoreVideoPlayerAutoplayClientUtils").log(i.current, _), u.pause("autoplay_initiated"), r("WwwCometVideoAutoplayFalcoEvent").log(function() {
                                return {
                                    autoplay_event_name: "pause",
                                    autoplay_scope_id: R.current.autoplayScopeID,
                                    event_creation_time: Date.now(),
                                    initiator: i.current,
                                    initiator_type: "autoplay_component",
                                    selected_autoplay_video_symbol: U.getAutoplayManagerDebugInfo(R.current).selectedAutoplayVideoSymbol,
                                    target: i.current,
                                    target_current_autoplay_decision: e
                                }
                            })
                        }
                    }(N === null || N !== l) && ($(function() {
                        return l
                    }), M(function() {
                        return l
                    }), r("WwwCometVideoAutoplayFalcoEvent").log(function() {
                        return {
                            autoplay_event_name: "rule_changed",
                            autoplay_scope_id: R.current.autoplayScopeID,
                            event_creation_time: Date.now(),
                            initiator: i.current,
                            initiator_type: "autoplay_component",
                            selected_autoplay_video_symbol: U.getAutoplayManagerDebugInfo(R.current).selectedAutoplayVideoSymbol,
                            target: i.current,
                            target_current_autoplay_decision: e
                        }
                    })), o("CoreVideoPlayerAutoplayClientUtils").log(i.current, "[DECISION: " + e + "] from " + (l.displayName || l.name)), s && U.update(a, e, s)
                },
                t = l.subscribeToChanges(function(e) {
                    l.getCurrentState().hidden || l.getCurrentState().backgrounded ? u.isControllingComponent(y) || u.unregisterControllingComponent(y) : u.registerControllingComponent(y)
                }),
                n = C ? C.subscribe(function() {
                    l.getCurrentState().hidden || l.getCurrentState().backgrounded ? u.isControllingComponent(y) || u.unregisterControllingComponent(y) : u.registerControllingComponent(y), e()
                }) : null;
            return e(),
                function() {
                    t.remove(), n && n.remove()
                }
        }, [U, y, I, u, T, l, N, B, $, F, M, W, a, k, C]), m(function() {
            var e = u.isControllingComponent(y),
                t = u.getCurrentState(),
                n = t.paused;
            o("CoreVideoPlayerAutoplayClientUtils").componentShouldPause(A, q.current, n, e) && (o("CoreVideoPlayerAutoplayClientUtils").log(i.current, "[PAUSE] the video for " + A), u.pause("autoplay_initiated"), r("WwwCometVideoAutoplayFalcoEvent").log(function() {
                return {
                    autoplay_event_name: "pause",
                    autoplay_scope_id: R.current.autoplayScopeID,
                    event_creation_time: Date.now(),
                    initiator: i.current,
                    initiator_type: "autoplay_component",
                    selected_autoplay_video_symbol: V.current.getAutoplayManagerDebugInfo(R.current).selectedAutoplayVideoSymbol,
                    target: i.current,
                    target_current_autoplay_decision: A
                }
            }))
        }, [A, u, y]), m(function() {
            return function() {
                o("CoreVideoPlayerAutoplayClientUtils").log(i.current, "[RELEASE CONTROL] " + y), u.unregisterControllingComponent(y)
            }
        }, [u, y]), r("VideoPlayerDebugAutoplayAPI").useVideoPlayerDebugAPIDefinition({
            applicableRule: x,
            autoplayApiRef: V,
            autoplayDecision: A,
            autoplayLocalScope: S,
            symbol: a
        }), null
    }
    l.default = h
}), 98)