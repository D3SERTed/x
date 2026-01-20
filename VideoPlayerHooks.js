__d("VideoPlayerHooks", ["DOMRectIsEqual", "FBLogger", "VideoPlayerContexts", "VideoPlayerVideoPixelsFitContext", "VideoPlayerViewabilityContexts", "clearTimeout", "emptyObject", "react", "removeFromArray", "setTimeout", "useStable"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = e || (e = o("react")),
        c = u.useContext,
        d = u.useEffect,
        m = u.useRef,
        p = u.useState;

    function _(e) {
        var t = m(e);
        return d(function() {
            t.current = e
        }, [e]), t
    }

    function f() {
        var e = c((s || (s = o("VideoPlayerContexts"))).ControllerContext);
        if (e == null) throw r("FBLogger")("comet_video_player").mustfixThrow("Empty ControllerContext. Are you rendering useController outside of VideoPlayerRelay/VideoPlayerX?");
        return e
    }

    function g() {
        var e = c((s || (s = o("VideoPlayerContexts"))).InstanceKeyContext);
        if (e == null) throw r("FBLogger")("comet_video_player").mustfixThrow("Empty InstanceKeyContext. Are you rendering useInstanceKey outside of VideoPlayerRelay/VideoPlayerX?");
        return e
    }

    function h() {
        var e = de();
        return e === "LIVE"
    }

    function y() {
        var e = de();
        return e === "LIVE" || e === "VOD_READY"
    }

    function C() {
        return c((s || (s = o("VideoPlayerContexts"))).BufferEndContext)
    }

    function b() {
        return c((s || (s = o("VideoPlayerContexts"))).DurationContext)
    }

    function v() {
        return c((s || (s = o("VideoPlayerContexts"))).SeekingContext)
    }

    function S() {
        return c((s || (s = o("VideoPlayerContexts"))).EndedContext)
    }

    function R() {
        return c((s || (s = o("VideoPlayerContexts"))).ErrorContext)
    }

    function L() {
        return c((s || (s = o("VideoPlayerContexts"))).PlayingContext)
    }

    function E() {
        var e = p(0),
            t = e[0],
            n = e[1],
            r = f();
        return d(function() {
            var e = r.subscribe(function() {
                n(r.getPlayheadPosition())
            });
            return n(r.getPlayheadPosition()),
                function() {
                    return e.remove()
                }
        }, [r]), t
    }

    function k(e, t, n) {
        var r = t.current,
            o = r ? r(e.getPlayheadPosition(), e.getCurrentState()) : e.getPlayheadPosition();
        return n.current = o, o
    }

    function I(e, t, n, o, a, i) {
        k(e, t, n), a.current == null && i > 0 ? a.current = r("setTimeout")(function() {
            a.current = null, n.current != null && o(n.current)
        }, i) : a.current != null && i <= 0 && (r("clearTimeout")(a.current), a.current = null)
    }

    function T(e, t) {
        var n = f(),
            o = m(null),
            a = m(null),
            i = m(t),
            l = m(e),
            s = p(function() {
                return k(n, i, a)
            }),
            u = s[0],
            c = s[1];
        return d(function() {
            t !== i.current && (i.current = t, I(n, i, a, c, o, l.current))
        }, [n, t]), d(function() {
            l.current = e
        }, [n, e]), d(function() {
            var e = function() {
                    I(n, i, a, c, o, l.current)
                },
                t = n.subscribe(e);
            return function() {
                t.remove()
            }
        }, [n]), d(function() {
            return function() {
                o.current != null && (r("clearTimeout")(o.current), o.current = null)
            }
        }, []), u
    }

    function D(e) {
        e === void 0 && (e = 200);
        var t = p(0),
            n = t[0],
            o = t[1],
            a = f(),
            i = h(),
            l = m(null),
            s = m(n);
        return d(function() {
            if (i) {
                var t = a.subscribe(function() {
                    l.current == null && (l.current = r("setTimeout")(function() {
                        a.getCurrentState().paused || (s.current += e / 1e3, o(s.current)), l.current = null
                    }, e))
                });
                return o(0),
                    function() {
                        return t.remove()
                    }
            }
        }, [a, e, i]), d(function() {
            return function() {
                l.current !== null && (r("clearTimeout")(l.current), l.current = null)
            }
        }, []), i ? n : null
    }

    function x() {
        var e = f(),
            t = m([]),
            n = m(e.isFrozen()),
            o = r("useStable")(function() {
                return {
                    getCurrentState: function() {
                        return e.isFrozen()
                    },
                    subscribeToChanges: function(n) {
                        var e = t.current;
                        return e.push(n), {
                            remove: function() {
                                return r("removeFromArray")(e, n)
                            }
                        }
                    }
                }
            });
        return d(function() {
            var r = e.subscribe(function() {
                var r = n.current,
                    o = e.isFrozen();
                if (n.current = o, o !== r) {
                    var a = t.current;
                    a.forEach(function(e) {
                        return e(o)
                    })
                }
            });
            return function() {
                r.remove()
            }
        }, [e]), o
    }

    function $() {
        return c((s || (s = o("VideoPlayerContexts"))).WatchTimeContext)
    }

    function P() {
        return c((s || (s = o("VideoPlayerContexts"))).LastPlayedTimeContext)
    }

    function N() {
        return c((s || (s = o("VideoPlayerContexts"))).PausedContext)
    }

    function M() {
        return c((s || (s = o("VideoPlayerContexts"))).StallingContext)
    }

    function w() {
        return c((s || (s = o("VideoPlayerContexts"))).InPlayStallingContext)
    }

    function A() {
        return c((s || (s = o("VideoPlayerContexts"))).LastMuteReasonContext)
    }

    function F() {
        return c((s || (s = o("VideoPlayerContexts"))).LastPauseReasonContext)
    }

    function O() {
        return c((s || (s = o("VideoPlayerContexts"))).LastPlayReasonContext)
    }

    function B() {
        return c((s || (s = o("VideoPlayerContexts"))).AvailableVideoQualitiesContext)
    }

    function W() {
        return c((s || (s = o("VideoPlayerContexts"))).AvailableAudioTracksContext)
    }

    function q() {
        return c((s || (s = o("VideoPlayerContexts"))).AvailableVideoTracksContext)
    }

    function U() {
        return c((s || (s = o("VideoPlayerContexts"))).CaptionsVisibleContext)
    }

    function V() {
        return c((s || (s = o("VideoPlayerContexts"))).CaptionDisplayStyleContext)
    }

    function H() {
        return c((s || (s = o("VideoPlayerContexts"))).ActiveCaptionsContext)
    }

    function G() {
        return c((s || (s = o("VideoPlayerContexts"))).CurrentAudioTrackIDContext)
    }

    function z() {
        return c((s || (s = o("VideoPlayerContexts"))).CurrentVideoQualityContext)
    }

    function j() {
        return c((s || (s = o("VideoPlayerContexts"))).CurrentVideoTrackIDContext)
    }

    function K() {
        return c((s || (s = o("VideoPlayerContexts"))).SelectedVideoQualityContext)
    }

    function Q() {
        return c((s || (s = o("VideoPlayerContexts"))).TargetAudioTrackContext)
    }

    function X() {
        return c((s || (s = o("VideoPlayerContexts"))).MutedContext)
    }

    function Y() {
        return c((s || (s = o("VideoPlayerContexts"))).VolumeContext)
    }

    function J() {
        return c(o("VideoPlayerViewabilityContexts").VideoPlayerDesktopPictureInPictureContext)
    }

    function Z() {
        return c(o("VideoPlayerViewabilityContexts").VideoPlayerFullscreenContext)
    }

    function ee() {
        return c((s || (s = o("VideoPlayerContexts"))).DimensionsContext)
    }

    function te() {
        return c((s || (s = o("VideoPlayerContexts"))).VideoPixelsAspectRatioContext)
    }

    function ne() {
        return c((s || (s = o("VideoPlayerContexts"))).PlayerVersionContext)
    }

    function re() {
        return c((s || (s = o("VideoPlayerContexts"))).CaptionsLoadedContext)
    }

    function oe() {
        return c((s || (s = o("VideoPlayerContexts"))).IsAbrEnabledContext)
    }

    function ae() {
        return c((s || (s = o("VideoPlayerContexts"))).TargetVideoQualityContext)
    }

    function ie() {
        return c((s || (s = o("VideoPlayerContexts"))).VideoPlayerMouseHoverContext)
    }

    function le() {
        return c((s || (s = o("VideoPlayerContexts"))).VideoPlayerMouseIdleContext)
    }

    function se() {
        return c(o("VideoPlayerViewabilityContexts").VideoPlayerPassiveViewabilityInfoContext)
    }

    function ue() {
        return c(o("VideoPlayerViewabilityContexts").VideoPlayerExtendedPassiveViewabilityInfoContext)
    }

    function ce() {
        var e = se(),
            t = p(null),
            n = t[0],
            o = t[1],
            a = m(n);
        return d(function() {
            a.current = n
        }, [n]), d(function() {
            if (e) {
                var t = function() {
                        var t = e.getCurrent();
                        if (t) {
                            var n = t.positionToViewport,
                                i = t.visiblePercentage,
                                l = a.current;
                            (l == null || i !== l.visiblePercentage || !r("DOMRectIsEqual")(n, l.positionToViewport)) && o({
                                positionToViewport: n,
                                visiblePercentage: i
                            })
                        }
                    },
                    n = e.subscribe(function() {
                        t()
                    });
                return function() {
                    return n.remove()
                }
            }
        }, [o, e]), n
    }

    function de() {
        return c((s || (s = o("VideoPlayerContexts"))).BroadcastStatusContext)
    }

    function me() {
        return c((s || (s = o("VideoPlayerContexts"))).CanAutoplayContext)
    }

    function pe() {
        return c((s || (s = o("VideoPlayerContexts"))).VolumeSettingContext)
    }

    function _e() {
        return c((s || (s = o("VideoPlayerContexts"))).AutoplayGatingResultContext)
    }

    function fe() {
        return c((s || (s = o("VideoPlayerContexts"))).VideoFBIDContext)
    }

    function ge() {
        return c((s || (s = o("VideoPlayerContexts"))).AdClientTokenContext)
    }

    function he() {
        return c((s || (s = o("VideoPlayerContexts"))).LoopCurrentContext)
    }

    function ye() {
        return c((s || (s = o("VideoPlayerContexts"))).LoopCountContext)
    }

    function Ce() {
        return c((s || (s = o("VideoPlayerContexts"))).InbandCaptionsAutogeneratedContext)
    }

    function be() {
        return c((s || (s = o("VideoPlayerContexts"))).VideoPlayerCaptionsReservationsContext)
    }

    function ve() {
        return c((s || (s = o("VideoPlayerContexts"))).VideoPlayerCaptionsReservationActionsContext)
    }

    function Se() {
        return c((s || (s = o("VideoPlayerContexts"))).StreamInterruptedContext)
    }

    function Re() {
        return c((s || (s = o("VideoPlayerContexts"))).SeekableRangesContext)
    }

    function Le() {
        return c((s || (s = o("VideoPlayerContexts"))).IsLiveRewindActiveContext)
    }

    function Ee() {
        var e = S(),
            t = he(),
            n = ye(),
            r = e && (n === -1 || n > 0 && t < n);
        return r
    }

    function ke() {
        var e = S(),
            t = Ee();
        return e && !t
    }

    function Ie() {
        return c((s || (s = o("VideoPlayerContexts"))).PlaybackRateContext)
    }

    function Te() {
        return c((s || (s = o("VideoPlayerContexts"))).IsNCSRContext)
    }

    function De() {
        return c((s || (s = o("VideoPlayerContexts"))).IsPremiumMusicVideoContext)
    }

    function xe() {
        var e = ge() != null,
            t = h(),
            n = De(),
            r = Le();
        return e || n ? !1 : t ? r : !0
    }

    function $e() {
        return c((s || (s = o("VideoPlayerContexts"))).InitialTracePolicyContext)
    }

    function Pe() {
        return c((s || (s = o("VideoPlayerContexts"))).LatencyLevelContext)
    }

    function Ne() {
        return c((s || (s = o("VideoPlayerContexts"))).AudioAvailabilityInfoContext)
    }

    function Me() {
        var e = ge() != null,
            t = h(),
            n = De();
        return !(e || n || t)
    }

    function we(e) {
        e === void 0 && (e = !0);
        var t = f();
        d(function() {
            if (e) {
                var n = t.registerEmsgObserver();
                return function() {
                    t.unregisterEmsgObserver(n)
                }
            }
        }, [t, e])
    }

    function Ae() {
        return we(), c((s || (s = o("VideoPlayerContexts"))).ActiveEmsgBoxesContext)
    }

    function Fe() {
        return c(r("VideoPlayerVideoPixelsFitContext"))
    }

    function Oe() {
        var e = p(r("emptyObject")),
            t = e[0],
            n = e[1],
            o = m(r("emptyObject")),
            a = r("useStable")(function() {
                return function(e) {
                    o.current = e != null ? e : r("emptyObject"), n(e != null ? e : r("emptyObject"))
                }
            });
        return [a, t, o]
    }
    l.useLatestValueRef = _, l.useController = f, l.useInstanceKey = g, l.useIsLive = h, l.useIsVideoBroadcast = y, l.useBufferEnd = C, l.useDuration = b, l.useSeeking = v, l.useEnded = S, l.useError = R, l.usePlaying = L, l.useCurrentTime_DO_NOT_USE = E, l.useCurrentTimeThrottled = T, l.useLiveTimeElapsedThrottled = D, l.useIsFrozenPassive = x, l.useWatchTime = $, l.useLastPlayedTime = P, l.usePaused = N, l.useStalling = M, l.useInPlayStalling = w, l.useLastMuteReason = A, l.useLastPauseReason = F, l.useLastPlayReason = O, l.useAvailableVideoQualities = B, l.useAvailableAudioTracks = W, l.useAvailableVideoTracks = q, l.useCaptionsVisible = U, l.useCaptionDisplayStyle = V, l.useActiveCaptions = H, l.useCurrentAudioTrackID = G, l.useCurrentVideoQuality = z, l.useCurrentVideoTrackID = j, l.useSelectedVideoQuality = K, l.useTargetAudioTrack = Q, l.useMuted = X, l.useVolume = Y, l.useIsDesktopPictureInPicture = J, l.useIsFullscreen = Z, l.useDimensions = ee, l.useVideoPixelsAspectRatio = te, l.usePlayerVersion = ne, l.useCaptionsLoaded = re, l.useIsAbrEnabled = oe, l.useTargetVideoQuality = ae, l.useIsHovering = ie, l.useIsMouseIdle = le, l.useVideoPlayerPassiveViewabilityInfo = se, l.useVideoPlayerExtendedPassiveViewabilityInfo = ue, l.useVideoPlayerViewabilityInfo = ce, l.useBroadcastStatus = de, l.useCanAutoplay = me, l.useVolumeSetting = pe, l.useAutoplayGatingResult = _e, l.useVideoFbid = fe, l.useAdClientToken = ge, l.useVideoPlayerCurrentLoop = he, l.useVideoPlayerTotalLoops = ye, l.useInbandCaptionsAutogenerated = Ce, l.useVideoPlayerCaptionsReservations = be, l.useVideoPlayerCaptionsReservationActions = ve, l.useStreamInterrupted = Se, l.useSeekableRanges_DO_NOT_USE = Re, l.useIsLiveRewindActive = Le, l.useIsTransitioningToNextLoop = Ee, l.useVideoPlaybackEnded = ke, l.usePlaybackRate = Ie, l.useIsNCSR = Te, l.useIsPremiumMusicVideo = De, l.useShouldShowPlaybackRateControl = xe, l.useVideoPlayerInitialTracePolicy = $e, l.useLatencyLevel = Pe, l.useAudioAvailabilityInfo = Ne, l.useShouldPersistPlaybackRate = Me, l.useEmsgObserver = we, l.useActiveEmsgBoxes = Ae, l.useVideoPlayerVideoPixelsFit = Fe, l.useVideoPlayerXAPIOutsideVideoPlayerSurface = Oe
}), 98)