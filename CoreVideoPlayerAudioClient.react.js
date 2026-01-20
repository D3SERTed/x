__d("CoreVideoPlayerAudioClient.react", ["CometAudioManagerContexts", "CometAudioManagerHooks", "CometAudioPreferencesStorage", "CometThrottle", "VideoPlayerHooks", "VideoPlayerPortalingPlaceInfoProvider.react", "createVideoStateHook", "gkx", "makeAudioSymbol", "react", "usePrevious"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = e || (e = o("react")),
        c = u.useContext,
        d = u.useEffect,
        m = u.useId,
        p = u.useMemo,
        _ = u.useRef,
        f = u.useState,
        g = o("createVideoStateHook").createVideoStateHook(),
        h = g.stateHook,
        y = .01;

    function C() {
        var e = (s || (s = o("VideoPlayerHooks"))).useController(),
            t = f(function() {
                return e.getCurrentState().volume
            }),
            n = t[0],
            r = t[1];
        return d(function() {
            var t = e.subscribe(function() {
                var t = e.getCurrentState().volume;
                r(function(e) {
                    return t === 0 || t === 1 || Math.abs(e - t) > y ? t : e
                })
            });
            return r(e.getCurrentState().volume),
                function() {
                    t.remove()
                }
        }, [e]), n
    }

    function b() {
        "use no memo";
        var e = h(!1),
            t = e[0],
            n = e[1],
            a = m(),
            i = (s || (s = o("VideoPlayerHooks"))).useInstanceKey(),
            l = r("gkx")("13020"),
            u = p(function() {
                return r("makeAudioSymbol")(a, i)
            }, [a, i]),
            g = o("CometAudioManagerHooks").useAudioApi(),
            y = _(g);
        d(function() {
            y.current = g
        }, [g]);
        var b = s.useController(),
            v = s.useLastPlayReason(),
            S = s.useLastMuteReason(),
            R = s.useMuted(),
            L = C(),
            E = r("usePrevious")(L),
            k = s.usePaused(),
            I = c(o("CometAudioManagerContexts").CometAudioLocalScopeContext),
            T = c(o("CometAudioManagerContexts").CometAudioGroupContext),
            D = o("VideoPlayerPortalingPlaceInfoProvider.react").useVideoPlayerPortalingPlaceInfo(),
            x = s.useVolumeSetting(),
            $ = _(null),
            P = _(null),
            N = _(null);
        d(function() {
            if (l) {
                var e = o("CometAudioPreferencesStorage").getMediaVolumeSettings(),
                    t = e.muted,
                    n = e.volume,
                    r = b.getCurrentState();
                n != null && r.volume !== n && b.setVolume(n), r.muted !== t && b.setMuted(t, "audio_manager_initiated");
                var a = b.getCurrentState();
                $.current = a.volume, P.current = a.muted, N.current = a.paused;
                var i = b.subscribe(function() {
                    var e = b.getCurrentState(),
                        t = P.current,
                        n = $.current,
                        r = N.current,
                        a = e.paused !== r && e.paused === !1,
                        i = e.volume !== n,
                        l = e.muted !== t,
                        s = e.lastMuteReason === "user_initiated" && l,
                        u = l && e.lastMuteReason !== "user_initiated" && e.lastMuteReason != null,
                        c = a,
                        d = !a && (s || i && !u);
                    if (P.current = e.muted, $.current = e.volume, N.current = e.paused, c) {
                        var m = o("CometAudioPreferencesStorage").getMediaVolumeSettings(),
                            p = m.muted,
                            _ = m.volume;
                        _ != null && _ !== e.volume && b.setVolume(_), p !== e.muted && b.setMuted(p, "audio_manager_initiated"), $.current = _ != null ? _ : e.volume, P.current = p
                    } else d && o("CometAudioPreferencesStorage").recordUserInitiatedVolumeChange(e.volume, e.muted, "user_initiated")
                });
                return function() {
                    i.remove()
                }
            }
        }, [l, b]);
        var M = p(function() {
                return (T == null ? void 0 : T.groupID) || o("CometAudioManagerContexts").makeAudioGroupID()
            }, [T == null ? void 0 : T.groupID]),
            w = f(!0),
            A = w[0],
            F = w[1],
            O = _(!0),
            B = _(null),
            W = f(function() {
                if (r("gkx")("13020")) {
                    var e = function(t) {};
                    return e.cancel = function() {}, e
                }
                return r("CometThrottle")(function(e) {
                    y.current && y.current.update(e)
                }, 50, {
                    leading: !0,
                    trailing: !0
                })
            }),
            q = W[0],
            U = p(function() {
                return {
                    audioLocalScope: I,
                    controller: b,
                    groupID: M,
                    instanceKey: i,
                    lastMuteReason: S,
                    lastPlayReason: v,
                    muted: R,
                    paused: k,
                    previousVolume: E,
                    symbol: u,
                    videoPlayerPortalingPlaceInfo: D,
                    volume: L
                }
            }, [I, b, M, i, S, v, R, k, E, u, D, L]);
        d(function() {
            if (!l && x != null && !t) {
                var e = B.current !== x;
                (O.current || e) && (O.current = !1, B.current = x, b.setVolume(x), n(!0))
            }
        }, [l, b, t, n, x]);
        var V = p(function() {
                return T || {
                    allowSound: A,
                    groupID: M,
                    setAllowSound: F
                }
            }, [T, A, M, F]),
            H = _(V),
            G = _(!1);
        return d(function() {
            if (!l) {
                if (g && !G.current) {
                    G.current = !0;
                    try {
                        g.register(U, H.current)
                    } finally {
                        G.current = !1
                    }
                }
                return function() {
                    g && g.unregister(u, M)
                }
            }
        }, [g, U, l, M, u]), d(function() {
            l || g && q(U)
        }, [g, U, l, q]), d(function() {
            if (!l) return function() {
                q && q.cancel && q.cancel()
            }
        }, [l, q]), d(function() {
            var e = b.getCurrentState().muted;
            !A && y.current && !e && b.setMuted(!0, "audio_manager_initiated")
        }, [A, b]), null
    }
    b.displayName = b.name + " [from " + i.id + "]", l.default = b
}), 98)