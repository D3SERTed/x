__d("VideoPlayerImplementationEngineAPI", ["CometEventListener", "CometVideoPictureInPictureManagerContext", "CometVisualCompletion", "CurrentUser", "ErrorMetadata", "FBLogger", "MediaPlaybackCompoundEventStateMachineLogger", "MediaPlaybackLogFlusher", "PlaybackSpeedExperiments", "RunComet", "SubscriptionsHandler", "VideoLiveTrace", "VideoPlayerBanzaiLogFlusher", "VideoPlayerCaptionsController", "VideoPlayerImplementationEngineVideoElementAPI", "VideoPlayerImplementationReactVideoElement.react", "VideoPlayerImplementationStateMachine", "VideoPlayerImplementationStateMachineHostCallQueue", "VideoPlayerImplementationStateMachineLogger", "VideoPlayerImplementationStateMachineState", "VideoPlayerImplementationStateMachineStateUncontrolledState", "VideoPlayerVideoPixelsFitContext", "clearTimeout", "cr:2336", "cr:355", "cr:4596", "cr:506", "deepEquals", "emptyFunction", "err", "getErrorSafe", "gkx", "performanceNow", "react", "removeFromArray", "setTimeout", "useConcurrentAutoplayManagementAPI", "useSEOLoggedOutWebCrawler", "useStable"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = s,
        d = c.useEffect,
        m = c.useRef,
        p = c.useState,
        _ = (function() {
            function e(e) {
                var t = e.pauseRequestCallbacks,
                    n = e.playRequestCallbacks,
                    r = e.scrubBeginRequestCallbacks,
                    o = e.scrubEndRequestCallbacks;
                this.$1 = n, this.$2 = t, this.$3 = r, this.$4 = o
            }
            var t = e.prototype;
            return t.playRequest = function(t) {
                var e = this;
                return this.$1.push(t),
                    function() {
                        r("removeFromArray")(e.$1, t)
                    }
            }, t.pauseRequest = function(t) {
                var e = this;
                return this.$2.push(t),
                    function() {
                        r("removeFromArray")(e.$2, t)
                    }
            }, t.scrubBeginRequest = function(t) {
                var e = this;
                return this.$3.push(t),
                    function() {
                        r("removeFromArray")(e.$3, t)
                    }
            }, t.scrubEndRequest = function(t) {
                var e = this;
                return this.$4.push(t),
                    function() {
                        r("removeFromArray")(e.$4, t)
                    }
            }, e
        })();

    function f(e) {
        var t = e.concurrentAutoplayManagementAPI,
            n = e.debugAPI,
            o = e.exitPictureInPictureImpl,
            a = e.fullscreenControllerRef,
            i = e.getCurrentExposedState,
            l = e.getCurrentIsDesktopPictureInPicture,
            s = e.getCurrentIsFullscreen,
            u = e.getCurrentLiveRewindPlayheadPosition,
            c = e.getCurrentPlayheadPosition,
            d = e.internal_getCurrentStateMachineState,
            m = e.internal_injectFatalError,
            p = e.loggerAPI,
            f = e.pauseImpl,
            g = e.playImpl,
            h = e.registerEmsgObserverImpl,
            y = e.requestPictureInPictureImpl,
            C = e.scrubBeginImpl,
            b = e.scrubEndImpl,
            v = e.seekImpl,
            S = e.selectVideoQualityImpl,
            R = e.selectVideoVariantImpl,
            L = e.setCaptionsDisplayStyleImpl,
            E = e.setCaptionsUrlImpl,
            k = e.setCaptionsVisibleImpl,
            I = e.setIsLiveRewindActiveImpl,
            T = e.setLatencyLevelImpl,
            D = e.setMutedImpl,
            x = e.setPictureInPictureStateImpl,
            $ = e.setPlaybackRateImpl,
            P = e.setVolumeImpl,
            N = e.subscribers,
            M = e.unregisterEmsgObserverImpl,
            w = e.videoElementAPIRef,
            A = e.videoPlayerPassiveViewabilityInfo,
            F = new Set,
            O = !1,
            B = null,
            W = [],
            q = [],
            U = [],
            V = [],
            H = new _({
                pauseRequestCallbacks: q,
                playRequestCallbacks: W,
                scrubBeginRequestCallbacks: U,
                scrubEndRequestCallbacks: V
            }),
            G = {
                freeze: function() {
                    if (!i().paused) throw r("FBLogger")("comet_video_player").mustfixThrow("Video player must be paused before the controller freeze");
                    var e = {};
                    try {
                        var t = !1;
                        F.size === 0 && (t = !0, B = {
                            exposedState: i(),
                            isFullscreen: s(),
                            liveRewindPlayheadPosition: u(),
                            playheadPosition: c(),
                            stateMachineState: d()
                        }), F.add(e), t && (O = !0, N.forEach(function(e) {
                            e()
                        }))
                    } finally {
                        O = !1
                    }
                    return e
                },
                isFrozen: function() {
                    return B != null
                },
                unfreeze: function(t) {
                    if (!F.has(t)) throw r("FBLogger")("comet_video_player").mustfixThrow("Video player controller unfreeze token not found");
                    F.delete(t), F.size === 0 && (B = null, N.forEach(function(e) {
                        e()
                    }))
                }
            },
            z = function() {
                return B != null ? B.exposedState : i()
            },
            j = babelHelpers.extends({}, t, G, p, {
                debugAPI: n,
                exitPictureInPicture: function() {
                    G.isFrozen() || o()
                },
                getCurrentState: z,
                getIsDesktopPictureInPicture: function() {
                    return B != null ? B.isFullscreen : l()
                },
                getIsFullscreen: function() {
                    return B != null ? B.isFullscreen : s()
                },
                getLiveRewindPlayheadPosition: function() {
                    return B != null ? B.liveRewindPlayheadPosition : u()
                },
                getPlayheadPosition: function() {
                    return B != null ? B.playheadPosition : c()
                },
                internal_getCoreVideoStates: function() {
                    return {
                        implementationController: j,
                        implementationExposedState: z(),
                        videoPlayerPassiveViewabilityInfo: A
                    }
                },
                internal_getStateMachineState: function() {
                    return B != null ? B.stateMachineState : d()
                },
                internal_getVideoElement: function() {
                    var e = w.current;
                    if (e != null) {
                        var t = e.getUnderlyingVideoElement();
                        return t
                    }
                    return null
                },
                internal_getVideoPixelsDecodedDimensions: function() {
                    var e, t = w.current;
                    return (e = t == null ? void 0 : t.getVideoPixelsDecodedDimensions()) != null ? e : null
                },
                internal_getVideoPixelsPaintedDimensions: function() {
                    var e, t = w.current;
                    return (e = t == null ? void 0 : t.getVideoPixelsPaintedDimensions()) != null ? e : null
                },
                internal_injectFatalError: m,
                observeOn: function() {
                    return H
                },
                pause: function(t) {
                    G.isFrozen() || (q.forEach(function(e) {
                        return e(t)
                    }), f(t))
                },
                play: function(t) {
                    G.isFrozen() || (W.forEach(function(e) {
                        return e(t)
                    }), g(t))
                },
                registerEmsgObserver: function() {
                    var e = {};
                    return h(e), e
                },
                requestPictureInPicture: function() {
                    G.isFrozen() || y()
                },
                requestSetIsFullscreen: function(t) {
                    if (!G.isFrozen()) {
                        var e = a.current;
                        if (e) {
                            var n = j.internal_getVideoElement();
                            e.requestSetIsFullscreen(t, n)
                        }
                    }
                },
                scrollIntoView: function(t) {
                    var e = j.internal_getVideoElement();
                    e && e.scrollIntoView(t)
                },
                scrubBegin: function() {
                    G.isFrozen() || (U.forEach(function(e) {
                        return e()
                    }), C())
                },
                scrubEnd: function(t) {
                    G.isFrozen() || (V.forEach(function(e) {
                        return e(t)
                    }), b(t))
                },
                seek: function(t) {
                    G.isFrozen() || v(t)
                },
                selectVideoQuality: function(t) {
                    G.isFrozen() || S(t)
                },
                selectVideoVariant: function(t) {
                    G.isFrozen() || R(t)
                },
                setCaptionsDisplayStyle: function(t) {
                    G.isFrozen() || L(t)
                },
                setCaptionsUrl: function(t) {
                    G.isFrozen() || E(t)
                },
                setCaptionsVisible: function(t) {
                    G.isFrozen() || k(t)
                },
                setIsLiveRewindActive: function(t) {
                    G.isFrozen() || I(t)
                },
                setLatencyLevel: function(t) {
                    G.isFrozen() || T(t)
                },
                setMuted: function(t, n) {
                    G.isFrozen() || D(t, n)
                },
                setPictureInPictureState: function(t) {
                    G.isFrozen() || x(t)
                },
                setPlaybackRate: function(t) {
                    G.isFrozen() || $(t)
                },
                setVolume: function(t) {
                    G.isFrozen() || P(t)
                },
                subscribe: function(t) {
                    var e = function() {
                            G.isFrozen() && !O || t()
                        },
                        n = a.current,
                        o = n ? n.subscribe(e) : null;
                    return N.push(e), {
                        remove: function() {
                            o && o.remove(), r("removeFromArray")(N, e)
                        }
                    }
                },
                unregisterEmsgObserver: function(t) {
                    M(t)
                },
                videoElementAPIRef: w
            });
        return j
    }

    function g(e) {
        var t = e.concurrentAutoplayManagementAPI,
            n = e.createExposedState,
            r = e.debugAPI,
            o = e.fullscreenControllerRef,
            a = e.loggerToSNAPL,
            i = e.loggerToVPL,
            l = e.machine,
            s = e.subscribers,
            u = e.videoElementAPIRef,
            c = e.videoPlayerPassiveViewabilityInfo,
            d = {
                logVPLEvent_DO_NOT_USE: function(t, n) {
                    i.logVPLEvent({
                        eventType: t,
                        logDataOverrides: n,
                        state: l.getCurrentState()
                    })
                },
                setLoggingToSNAPLAdditionalData: function(t) {
                    a == null || a.setLoggingToSNAPLAdditionalData(t)
                },
                setLoggingToVPLAdditionalData: function(t, n) {
                    i.setLoggingToVPLAdditionalData(t, n)
                }
            };
        return f({
            concurrentAutoplayManagementAPI: t,
            debugAPI: r,
            exitPictureInPictureImpl: function() {
                l.dispatch({
                    type: "controller_picture_in_picture_exit_requested"
                })
            },
            fullscreenControllerRef: o,
            getCurrentExposedState: function() {
                return n(l.getCurrentState())
            },
            getCurrentIsDesktopPictureInPicture: function() {
                var e;
                return (e = l.getCurrentState().controlledState.isDesktopPictureInPicture) != null ? e : !1
            },
            getCurrentIsFullscreen: function() {
                var e = o.current;
                return e ? e.getIsFullscreen() : !1
            },
            getCurrentLiveRewindPlayheadPosition: function() {
                var e, t = l.getCurrentState(),
                    n = t.controlledState,
                    r = n.isLiveRewindActive,
                    o = n.seekableRanges,
                    a = n.seekTargetPosition;
                if (!r || a == null) return null;
                var i = (e = o == null ? void 0 : o.end(0)) != null ? e : 0;
                return a - i
            },
            getCurrentPlayheadPosition: function() {
                var e, t, n, r = 0;
                return (e = (t = (n = u.current) == null ? void 0 : n.getPlayheadPosition()) != null ? t : l.getCurrentState().uncontrolledState.videoElementPlayheadPosition) != null ? e : r
            },
            internal_getCurrentStateMachineState: function() {
                return l.getCurrentState()
            },
            internal_injectFatalError: function(t) {
                l.dispatch({
                    payload: {
                        fatalError: t
                    },
                    type: "controller_inject_fatal_error"
                })
            },
            loggerAPI: d,
            pauseImpl: function(t) {
                l.dispatch({
                    payload: {
                        reason: t
                    },
                    type: "controller_pause_requested"
                })
            },
            playImpl: function(t) {
                l.dispatch({
                    payload: {
                        reason: t
                    },
                    type: "controller_play_requested"
                })
            },
            registerEmsgObserverImpl: function(t) {
                l.dispatch({
                    payload: {
                        token: t
                    },
                    type: "register_emsg_observer"
                })
            },
            requestPictureInPictureImpl: function() {
                l.dispatch({
                    type: "controller_picture_in_picture_requested"
                })
            },
            scrubBeginImpl: function() {
                l.dispatch({
                    type: "controller_scrub_begin_requested"
                })
            },
            scrubEndImpl: function(t) {
                l.dispatch({
                    payload: {
                        seekTargetPosition: t
                    },
                    type: "controller_scrub_end_requested"
                })
            },
            seekImpl: function(t) {
                l.dispatch({
                    payload: {
                        seekTargetPosition: t
                    },
                    type: "controller_seek_requested"
                })
            },
            selectVideoQualityImpl: function(t) {
                l.dispatch({
                    payload: {
                        selectedVideoQuality: t
                    },
                    type: "controller_quality_requested"
                })
            },
            selectVideoVariantImpl: function(t) {
                l.dispatch({
                    payload: {
                        selectedVideoVariant: t
                    },
                    type: "controller_video_variant_requested"
                })
            },
            setCaptionsDisplayStyleImpl: function(t) {
                l.dispatch({
                    payload: {
                        captionDisplayStyle: t
                    },
                    type: "controller_set_caption_display_style_requested"
                })
            },
            setCaptionsUrlImpl: function(t) {
                l.dispatch({
                    payload: {
                        captionsUrl: t
                    },
                    type: "controller_set_captions_url_requested"
                })
            },
            setCaptionsVisibleImpl: function(t) {
                l.dispatch({
                    payload: {
                        captionsVisible: t
                    },
                    type: "controller_set_captions_visible_requested"
                })
            },
            setIsLiveRewindActiveImpl: function(t) {
                l.dispatch({
                    payload: {
                        isLiveRewindActive: t
                    },
                    type: "controller_set_is_live_rewind_active_requested"
                })
            },
            setLatencyLevelImpl: function(t) {
                l.dispatch({
                    payload: {
                        latencyLevel: t
                    },
                    type: "controller_set_latency_level_requested"
                })
            },
            setMutedImpl: function(t, n) {
                l.dispatch({
                    payload: {
                        muted: t,
                        reason: n
                    },
                    type: "controller_muted_requested"
                })
            },
            setPictureInPictureStateImpl: function(t) {
                l.dispatch({
                    payload: {
                        isInPictureInPictureMode: t
                    },
                    type: "controller_set_picture_in_picture_state_requested"
                })
            },
            setPlaybackRateImpl: function(t) {
                l.dispatch({
                    payload: {
                        playbackRate: t
                    },
                    type: "controller_set_playback_rate"
                })
            },
            setVolumeImpl: function(t) {
                l.dispatch({
                    payload: {
                        volume: t
                    },
                    type: "controller_volume_requested"
                })
            },
            subscribers: s,
            unregisterEmsgObserverImpl: function(t) {
                l.dispatch({
                    payload: {
                        token: t
                    },
                    type: "unregister_emsg_observer"
                })
            },
            videoElementAPIRef: u,
            videoPlayerPassiveViewabilityInfo: c
        })
    }

    function h(e) {
        var t = e.current;
        if (t == null) throw r("FBLogger")("comet_video_player").mustfixThrow("Attempted to access VideoElementAPI while it is not available.");
        return t
    }

    function y(e) {
        var t = e.alwaysShowCaptions,
            n = e.areCaptionsAutogenerated,
            a = e.captionDisplayStyle,
            i = e.captionsControllerRef,
            l = e.debugLogId,
            s = e.dimensions,
            u = e.engineExtrasAPI,
            c = e.engineMetadata,
            d = e.fullscreenControllerRef,
            m = e.handleFatalError,
            p = e.handleStateMachine,
            _ = e.videoElementAPIRef,
            f = e.videoLiveTraceRef,
            g = e.videoPlayerPassiveViewabilityInfo;

        function y(e) {
            o("VideoPlayerImplementationStateMachineHostCallQueue").applyOrQueueHostCall({
                engineExtrasAPI: u,
                hostCall: e,
                machine: S,
                videoElementAPI: _.current
            })
        }
        var b = null,
            v = [function(e, t, n) {
                return n.type === "implementation_host_call_applied" && n.payload.hostCall.type === "host_call_play" && t.controlledState.lastPlayReason === "autoplay_initiated" ? r("CometVisualCompletion").addFirstMarkerPoint("firstVideoAutoplayStalling") : t.controlledState.playbackState !== e.controlledState.playbackState && t.controlledState.playbackState === "playing" && t.controlledState.lastPlayReason === "autoplay_initiated" && r("CometVisualCompletion").addFirstMarkerPoint("firstVideoAutoplayPlaying"), !0
            }, function(e, t, n) {
                return p(e, t, n), !0
            }, function(e, t, n) {
                return !0
            }, function(e, t, n) {
                if (e.controlledState.bufferingDetected === !1 && t.controlledState.bufferingDetected === !0 || e.controlledState.bufferingDetected === !0 && t.controlledState.bufferingDetected === !1)
                    if (t.controlledState.bufferingDetected) {
                        var r, o = (r = t.controlledState.lastBufferingType) != null ? r : "in_play",
                            a = u.getPerfLoggerProvider();
                        b = a ? a.getOperationLogger("buffering").setState("buffering").setType(o).start() : null
                    } else !t.controlledState.bufferingDetected && b != null && (b.log(), b = null);
                return !0
            }, function(e, t, n) {
                return n.type !== "implementation_engine_destroy_requested"
            }, function(e, t, n) {
                if (n.type !== "implementation_engine_initialized") return !0;
                var r = h(_),
                    a = n.type;
                return o("VideoPlayerImplementationStateMachineHostCallQueue").flushHostCallQueue({
                    engineExtrasAPI: u,
                    machine: S,
                    reason: a,
                    state: t,
                    videoElementAPI: r
                }), !1
            }, function(e, t, n) {
                if (n.type !== "dom_event_ended") return !0;
                var r = t.controlledState;
                return (r.loopCount > 0 && r.loopCurrent < r.loopCount || r.loopCount === -1) && S.dispatch({
                    payload: {
                        reason: "loop_initiated"
                    },
                    type: "controller_play_requested"
                }), !1
            }, function(e, t, n) {
                if (n.type !== "controller_pause_requested") return !0;
                var r = t.controlledState.playbackState;
                return r !== "paused" || y({
                    payload: {
                        hostCallID: o("VideoPlayerImplementationStateMachineHostCallQueue").makeHostCallID(),
                        reason: n.type
                    },
                    type: "host_call_pause"
                }), !1
            }, function(e, t, n) {
                if (n.type !== "controller_play_requested") return !0;
                var r = t.controlledState.playbackState;
                return r !== "stalling" || y({
                    payload: {
                        hostCallID: o("VideoPlayerImplementationStateMachineHostCallQueue").makeHostCallID(),
                        reason: n.type
                    },
                    type: "host_call_play"
                }), !1
            }, function(e, t, n) {
                if (n.type !== "controller_seek_requested") return !0;
                var r = t.controlledState,
                    a = r.seeking,
                    i = r.seekTargetPosition;
                return a && i != null && y({
                    payload: {
                        currentTime: i,
                        hostCallID: o("VideoPlayerImplementationStateMachineHostCallQueue").makeHostCallID(),
                        reason: n.type
                    },
                    type: "host_call_set_current_time"
                }), !1
            }, function(e, t, n) {
                if (n.type !== "controller_muted_requested") return !0;
                var r = t.controlledState.muted;
                return r !== n.payload.muted || y({
                    payload: {
                        hostCallID: o("VideoPlayerImplementationStateMachineHostCallQueue").makeHostCallID(),
                        muted: r,
                        reason: n.type
                    },
                    type: "host_call_set_muted"
                }), !1
            }, function(e, t, n) {
                return n.type !== "controller_scrub_begin_requested" ? !0 : (y({
                    payload: {
                        hostCallID: o("VideoPlayerImplementationStateMachineHostCallQueue").makeHostCallID(),
                        playbackRate: 0,
                        reason: n.type
                    },
                    type: "host_call_set_playback_rate"
                }), !1)
            }, function(e, t, n) {
                if (n.type !== "controller_scrub_end_requested") return !0;
                var r = t.controlledState,
                    a = r.seeking,
                    i = r.seekTargetPosition,
                    l = r.targetPlaybackRate;
                return a && i != null ? (y({
                    payload: {
                        hostCallID: o("VideoPlayerImplementationStateMachineHostCallQueue").makeHostCallID(),
                        playbackRate: l,
                        reason: n.type + ":seek"
                    },
                    type: "host_call_set_playback_rate"
                }), y({
                    payload: {
                        currentTime: i,
                        hostCallID: o("VideoPlayerImplementationStateMachineHostCallQueue").makeHostCallID(),
                        reason: n.type + ":seek"
                    },
                    type: "host_call_set_current_time"
                })) : y({
                    payload: {
                        hostCallID: o("VideoPlayerImplementationStateMachineHostCallQueue").makeHostCallID(),
                        playbackRate: l,
                        reason: n.type + ":cancel"
                    },
                    type: "host_call_set_playback_rate"
                }), !1
            }, function(e, t, n) {
                return n.type !== "buffering_begin_requested" ? !0 : (n.payload.disableZeroPlaybackRate === !0 || y({
                    payload: {
                        hostCallID: o("VideoPlayerImplementationStateMachineHostCallQueue").makeHostCallID(),
                        playbackRate: 0,
                        reason: n.type
                    },
                    type: "host_call_set_playback_rate"
                }), !1)
            }, function(e, t, n) {
                return n.type !== "controller_set_playback_rate" ? !0 : (y({
                    payload: {
                        hostCallID: o("VideoPlayerImplementationStateMachineHostCallQueue").makeHostCallID(),
                        playbackRate: n.payload.playbackRate,
                        reason: n.type
                    },
                    type: "host_call_set_playback_rate"
                }), !1)
            }, function(e, t, n) {
                return n.type !== "buffering_end_requested" ? !0 : (y({
                    payload: {
                        hostCallID: o("VideoPlayerImplementationStateMachineHostCallQueue").makeHostCallID(),
                        playbackRate: t.controlledState.targetPlaybackRate,
                        reason: n.type
                    },
                    type: "host_call_set_playback_rate"
                }), !1)
            }, function(e, t, n) {
                return n.type !== "controller_volume_requested" ? !0 : (y({
                    payload: {
                        hostCallID: o("VideoPlayerImplementationStateMachineHostCallQueue").makeHostCallID(),
                        reason: n.type,
                        volume: t.controlledState.volume
                    },
                    type: "host_call_set_volume"
                }), !1)
            }, function(e, t, n) {
                return n.type !== "controller_video_variant_requested" ? !0 : (y({
                    payload: {
                        hostCallID: o("VideoPlayerImplementationStateMachineHostCallQueue").makeHostCallID(),
                        reason: n.type,
                        selectedVideoVariant: t.controlledState.selectedVideoVariant
                    },
                    type: "host_call_set_video_variant"
                }), !1)
            }, function(e, t, n) {
                return n.type !== "controller_quality_requested" ? !0 : (y({
                    payload: {
                        hostCallID: o("VideoPlayerImplementationStateMachineHostCallQueue").makeHostCallID(),
                        reason: n.type,
                        selectedVideoQuality: t.controlledState.selectedVideoQuality
                    },
                    type: "host_call_set_video_quality"
                }), !1)
            }, function(e, t, n) {
                return n.type === "controller_set_latency_level_requested" || n.type === "implementation_set_latency_level_requested" ? (y({
                    payload: {
                        hostCallID: o("VideoPlayerImplementationStateMachineHostCallQueue").makeHostCallID(),
                        latencyLevel: n.payload.latencyLevel,
                        reason: n.type
                    },
                    type: "host_call_set_latency_level"
                }), !1) : !0
            }, function(e, t, n) {
                if (!(n.type === "dom_event_timeupdate" || n.type === "captions_loaded")) return !0;
                var r = i.current,
                    a = t.controlledState.captionsVisible,
                    l = _.current,
                    s = l ? l.getPlayheadPosition() : 0;
                if (o("PlaybackSpeedExperiments").enableCometPlaybackSpeedControl() && t.controlledState.isLiveRewindActive) {
                    var c, d = t.controlledState.seekableRanges,
                        m = d != null && (c = d.end(d.length() - 1)) != null ? c : 0;
                    s >= m && S.dispatch({
                        payload: {
                            isLiveRewindActive: !1
                        },
                        type: "controller_set_is_live_rewind_active_requested"
                    })
                }
                if (!u.getRepresentationCaptionsExpectedFromManifest() && r && a && t.controlledState.captionsLoaded) {
                    var p = r.handleTimeUpdate(s),
                        g = r.getCaptionFormat(),
                        h = e.controlledState.activeCaptions,
                        y = e.controlledState.captionFormat;
                    g !== y && S.dispatch({
                        payload: {
                            captionFormat: g
                        },
                        type: "controller_set_caption_format_requested"
                    }), C(h, p) && S.dispatch({
                        payload: {
                            activeCaptions: p,
                            captionsLocale: null
                        },
                        type: "controller_set_active_captions_requested"
                    })
                }
                var b = f.current;
                return b != null && b.onUpdateStatus({
                    position: s
                }), !1
            }, function(e, t, n) {
                if (n.type !== "cea608_bytes_received") return !0;
                var r = i.current;
                if (r) {
                    var o = n.payload,
                        a = o.timescale,
                        l = o.videoBytes;
                    r.handleCea608BytesReceived({
                        timescale: a,
                        videoBytes: l
                    })
                }
                return !1
            }, function(e, t, n) {
                if (n.type !== "controller_set_captions_url_requested") return !0;
                var r = i.current;
                if (r) {
                    var o = n.payload.captionsUrl;
                    r.updateCaptionsUrl(o)
                }
                return !1
            }, function(e, t, n) {
                return n.type !== "controller_set_is_live_rewind_active_requested" ? !0 : (u.setEnableLiveheadCatchup(!n.payload.isLiveRewindActive), o("PlaybackSpeedExperiments").enableCometPlaybackSpeedControl() && !n.payload.isLiveRewindActive && S.dispatch({
                    payload: {
                        playbackRate: 1
                    },
                    type: "controller_set_playback_rate"
                }), !1)
            }, function(e, t, n) {
                return n.type !== "controller_picture_in_picture_requested" ? !0 : (y({
                    payload: {
                        hostCallID: o("VideoPlayerImplementationStateMachineHostCallQueue").makeHostCallID(),
                        reason: n.type
                    },
                    type: "host_call_picture_in_picture"
                }), !1)
            }, function(e, t, n) {
                return n.type !== "controller_picture_in_picture_exit_requested" ? !0 : (y({
                    payload: {
                        hostCallID: o("VideoPlayerImplementationStateMachineHostCallQueue").makeHostCallID(),
                        reason: n.type
                    },
                    type: "host_call_exit_picture_in_picture"
                }), !1)
            }],
            S = o("VideoPlayerImplementationStateMachine").createVideoPlayerImplementationStateMachineWithStateTransitionHandlers({
                collectUncontrolledState: function() {
                    var e = _.current;
                    return o("VideoPlayerImplementationStateMachineStateUncontrolledState").createVideoPlayerImplementationStateMachineStateUncontrolledState({
                        engineExtrasAPI: u,
                        fullscreenControllerRef: d,
                        videoElementAPI: e,
                        videoLiveTraceRef: f,
                        videoPlayerPassiveViewabilityInfo: g
                    })
                },
                debugLogId: l,
                initialState: o("VideoPlayerImplementationStateMachineState").createVideoPlayerImplementationStateMachineInitialState({
                    alwaysShowCaptions: t,
                    areCaptionsAutogenerated: n,
                    captionDisplayStyle: a,
                    dimensions: s,
                    isAbrEnabled: c.isAbrEnabled,
                    playerVersion: c.playerVersion,
                    streamingFormat: c.streamingFormat,
                    videoPlayerPassiveViewabilityInfo: g
                }),
                onFatalError: m,
                stateTransitionHandlers: v
            });
        return S
    }

    function C(e, t) {
        var n, r;
        if (e === null && t === null) return !1;
        if (e === null || t === null) return !0;
        var o = (n = t.rows) != null ? n : [],
            a = (r = e.rows) != null ? r : [];
        return a.length !== o.length || a.some(function(e, t) {
            return e !== o[t]
        })
    }

    function b(e, t, n, r) {
        e !== t.current && (n.current && (n.current.remove(), n.current = null), t.current = e), t.current && !n.current && (n.current = t.current.subscribe(function() {
            r.dispatch({
                type: "notify_fullscreen_changed"
            })
        }))
    }

    function v(e, t, n) {
        t.current && (t.current.remove(), t.current = null), e != null && (t.current = e.subscribe(function() {
            n.dispatch({
                type: "notify_viewability_changed"
            })
        }))
    }

    function S(e) {
        var t = e.coreVideoPlayerMetaData,
            n = e.engineMetadata,
            r = e.state,
            o = r.controlledState,
            a = o.activeCaptions,
            i = o.activeEmsgBoxes,
            l = o.captionDisplayStyle,
            s = o.captionsLoaded,
            u = o.captionsVisible,
            c = o.dimensions,
            d = o.domEventsLatestPerfMs,
            m = o.error,
            p = o.hasPlayEverBeenRequested,
            _ = o.implementationSeekSourcePosition,
            f = o.inbandCaptionsAutogenerated,
            g = o.isDesktopPictureInPicture,
            h = o.isLiveRewindActive,
            y = o.lastMuteReason,
            C = o.lastPauseReason,
            b = o.lastPlayedTimeMs,
            v = o.lastPlayReason,
            S = o.latencyLevel,
            R = o.loopCount,
            L = o.loopCurrent,
            E = o.muted,
            k = o.playbackState,
            I = o.scrubbing,
            T = o.seekableRanges,
            D = o.seeking,
            x = o.seekTargetPosition,
            $ = o.selectedVideoQuality,
            P = o.streamingFormat,
            N = o.streamInterrupted,
            M = o.targetPlaybackRate,
            w = o.ullIneligibilityReason,
            A = o.volume,
            F = o.watchTimeMs,
            O = r.uncontrolledState,
            B = O.availableAudioTracks,
            W = O.availableQualities,
            q = O.availableVideoTracks,
            U = O.currentPlayingAudioTrackID,
            V = O.currentPlayingVideoQuality,
            H = O.currentPlayingVideoTrackID,
            G = O.isDRM,
            z = O.isFullscreen,
            j = O.isLiveRewindAvailable,
            K = O.targetAudioTrack,
            Q = O.targetVideoQuality,
            X = O.videoElementDuration,
            Y = O.videoElementLastBufferEndPosition,
            J = O.videoProjection,
            Z = O.videoRepresentationID,
            ee = k === "ended",
            te = k === "paused" || ee,
            ne = k === "playing",
            re = k === "inPlayStalling",
            oe = k === "stalling" || re,
            ae = {
                activeCaptions: a,
                activeEmsgBoxes: i,
                availableAudioTracks: B,
                availableVideoQualities: W,
                availableVideoTracks: q,
                bufferEnd: Y != null ? Y : 0,
                captionDisplayStyle: l,
                captionsLoaded: s,
                captionsVisible: u,
                currentAudioTrackID: U != null ? U : null,
                currentVideoQuality: V != null ? V : "",
                currentVideoTrackID: H != null ? H : null,
                domEventsLatestPerfMs: d,
                duration: X != null ? X : 0,
                ended: ee,
                error: m,
                hasPlayEverBeenRequested: p,
                inbandCaptionsAutogenerated: f,
                inPlayStalling: re,
                internal_coreVideoPlayerMetaData: t,
                isAbrEnabled: n.isAbrEnabled,
                isDesktopPictureInPicture: g != null ? g : !1,
                isDRM: G != null ? G : null,
                isFullscreen: z != null ? z : !1,
                isLiveRewindActive: h,
                isLiveRewindAvailable: j != null ? j : !1,
                lastMuteReason: y,
                lastPauseReason: C,
                lastPlayedTimeMs: b,
                lastPlayReason: v,
                latencyLevel: S,
                loopCount: R,
                loopCurrent: L,
                muted: E,
                paused: te,
                playerInstanceKey: n.playerInstanceKey,
                playerVersion: r.playerVersion,
                playerViewportDimensions: c,
                playing: ne,
                scrubbing: I,
                seekableRanges: T,
                seeking: D,
                seekSourcePosition: _,
                seekTargetPosition: x,
                selectedVideoQuality: $,
                stalling: oe,
                streamingFormat: P,
                streamInterrupted: N,
                targetAudioTrack: K,
                targetPlaybackRate: M,
                targetVideoQuality: Q,
                ullIneligibilityReason: w,
                videoFBID: t.videoFBID,
                videoPixelsAspectRatio: t.videoPixelsAspectRatio,
                videoProjection: J,
                videoRepresentationID: Z,
                volume: A,
                watchTimeMs: F
            };
        return ae
    }
    var R = r("emptyFunction"),
        L = !1;
    r("gkx")("13250") && (L = !0, R = function(t, n) {
        var e = t.debugLogId,
            r = t.engineMetadata;
        try {
            for (var o, a = arguments.length, i = new Array(a > 2 ? a - 2 : 0), l = 2; l < a; l++) i[l - 2] = arguments[l];
            (o = window.console).info.apply(o, ["[" + e + "][VideoPlayerEngine:" + r.playerVersion + "]" + n].concat(i))
        } catch (e) {}
    });

    function E(t) {
        var a, i, l = t.createDebugAPI,
            s = t.createVideoPlayerError,
            u = t.destroyEngineParts,
            c = t.engineCreateArgs,
            d = t.engineExtrasAPI,
            m = t.engineMetadata,
            p = t.handleVideoElementChanged,
            _ = t.handleVideoInfoChange,
            f = c.checkInDOM,
            h = c.handleFatalError,
            C = c.initialProps,
            E = c.setExposedStateInReact,
            k = C.loggingMetaData.instanceKey,
            I = "#" + ((e || (e = r("performanceNow")))() * 1e3).toFixed(0),
            T = k + ";vid=" + C.coreVideoPlayerMetaData.videoFBID + ";" + I,
            D = r("emptyFunction");
        if (L) {
            var x = {
                debugLogId: T,
                engineMetadata: m
            };
            D = function(t) {
                for (var e = arguments.length, n = new Array(e > 1 ? e - 1 : 0), r = 1; r < e; r++) n[r - 1] = arguments[r];
                return R.apply(void 0, [x, t].concat(n))
            }, D("[creating]", C)
        }
        var $ = C.coreVideoPlayerMetaData,
            P = $.broadcastId,
            N = $.isLiveStreaming,
            M = $.isLiveTraceEnabled,
            w = {
                current: N && M && P != null ? new(r("VideoLiveTrace"))(P, k, r("CurrentUser").getAccountID()) : null
            },
            A = C.coreVideoPlayerMetaData.loggingConfig,
            F = A.loggingToVPLEnabled == null ? !0 : A.loggingToVPLEnabled,
            O = o("VideoPlayerImplementationStateMachineLogger").createVideoPlayerImplementationStateMachineLogger({
                debugLogId: T,
                initialCoreVideoPlayerMetaData: C.coreVideoPlayerMetaData,
                initialLoggingMetaData: C.loggingMetaData,
                videoLiveTraceRef: w
            }),
            B = new(r("VideoPlayerBanzaiLogFlusher"))(T, O),
            W = A.loggingToSNAPLEnabled == null ? r("gkx")("8610") : A.loggingToSNAPLEnabled,
            q = A.loggingToSNAPLCreateMetadataProvider,
            U = W ? o("MediaPlaybackCompoundEventStateMachineLogger").createMediaPlaybackCompoundEventStateMachineLogger({
                debugLogId: T,
                initialCoreVideoPlayerMetaData: C.coreVideoPlayerMetaData,
                initialLoggingMetaData: C.loggingMetaData,
                metadataProvider: q == null ? void 0 : q()
            }) : null,
            V = U != null ? new(r("MediaPlaybackLogFlusher"))(T, U) : null,
            H = {
                current: C.coreVideoPlayerMetaData
            },
            G = {
                current: (a = C.fullscreenController) != null ? a : null
            },
            z = {
                current: null
            },
            j = o("useConcurrentAutoplayManagementAPI").createConcurrentAutoplayManagementAPI(),
            K = [],
            Q = function() {
                K.forEach(function(e) {
                    e()
                }), !F || A.disableLogging === !0 ? B.discardLogsWithoutFlushing() : B.flushLogs(), !W || A.disableLogging === !0 ? V == null || V.discardLogsWithoutFlushing() : V == null || V.flushLogs()
            },
            X = {
                current: C.onExposedStateChanged
            },
            Y = {
                current: null
            },
            J = null,
            Z = {
                current: {
                    inbandCaptionsAutogeneratedFromManifest: !1,
                    inbandCaptionsExpectedFromManifest: !1,
                    inbandCaptionsExpectedFromProps: C.coreVideoPlayerMetaData.inbandCaptionsExpected,
                    representationCaptionsExpectedFromManifest: !1,
                    sideLoadCaptionsExpectedFromProps: C.coreVideoPlayerMetaData.sideLoadCaptionsExpected,
                    sideLoadCaptionsUrlFromProps: (i = C.coreVideoPlayerMetaData.sideLoadCaptionsUrl) != null ? i : null
                }
            },
            ee = {
                current: null
            },
            te = {
                current: null
            },
            ne = new(r("SubscriptionsHandler")),
            re = new(r("SubscriptionsHandler")),
            oe = "before_mounted";

        function ae(e) {
            return r("gkx")("24349") ? e.controlledState.mountState === "mounted_onscreen" || e.controlledState.mountState === "mounted_offscreen" : oe === "mounted"
        }
        var ie = {
                current: null
            },
            le = function(t) {
                var e = S({
                    coreVideoPlayerMetaData: H.current,
                    engineMetadata: m,
                    state: t
                });
                return e
            },
            se = {
                current: null
            },
            ue = {
                current: null
            },
            ce = function(t) {
                if (ae(t)) {
                    if (t === se.current) return;
                    var e = le(t);
                    if (ue.current != null && r("deepEquals")(ue.current, e)) return;
                    se.current = t, ue.current = e, E(e);
                    var n = X.current;
                    n && n({
                        implementationController: Pe,
                        implementationExposedState: e
                    })
                }
            },
            de = function(t, n, r) {
                O.handleStateMachine(t, n, r), U == null || U.handleStateMachine(t, n, r), ce(n), Q()
            },
            me = function(t, n) {},
            pe = function(t) {
                me(t, "state_machine_fatal_error")
            },
            _e = y({
                alwaysShowCaptions: !!C.coreVideoPlayerMetaData.alwaysShowCaptions,
                areCaptionsAutogenerated: !!C.coreVideoPlayerMetaData.areCaptionsAutogenerated,
                captionDisplayStyle: C.coreVideoPlayerMetaData.captionDisplayStyle,
                captionsControllerRef: z,
                debugLogId: T,
                dimensions: C.dimensions,
                engineExtrasAPI: d,
                engineMetadata: m,
                fullscreenControllerRef: G,
                handleFatalError: pe,
                handleStateMachine: de,
                videoElementAPIRef: ie,
                videoLiveTraceRef: w,
                videoPlayerPassiveViewabilityInfo: C.videoPlayerPassiveViewabilityInfo
            }),
            fe = !1,
            ge = function(t) {
                var e = Y.current != null,
                    n = ie.current != null;
                ne.release(), r("gkx")("18183") && ne.engage(), _e.dispatch({
                    payload: {
                        reason: t,
                        videoElementAPIExisted: n,
                        videoElementExisted: e
                    },
                    type: "implementation_engine_destroy_requested"
                });
                var o = ["destroyEngine(" + t + ")"];
                try {
                    if (fe) L && D("[destroyEngineParts] skip callChain:" + o.join(":"));
                    else {
                        fe = !0, L && D("[destroyEngineParts] begin callChain:" + o.join(":"));
                        try {
                            u(o)
                        } finally {
                            L && D("[destroyEngineParts] end callChain:" + o.join(":"))
                        }
                    }
                } catch (o) {
                    var a = r("getErrorSafe")(o);
                    try {
                        var i = r("FBLogger")("comet_video_player").catching(a),
                            l = C.coreVideoPlayerMetaData.videoFBID;
                        l != null && (i = i.addMetadata("COMET_VIDEO", "VIDEO_ID", l)), i = i.addMetadata("COMET_VIDEO", "VIDEO_IMPLEMENTATION_DEBUG_DATA", JSON.stringify({
                            destroy_reason: t,
                            player_instance_key: k,
                            player_version: m.playerVersion,
                            video_element_api_existed: n,
                            video_element_existed: e
                        })), i.warn("Error thrown by destroyEngineParts: %s", a.message)
                    } catch (e) {}
                }
                var s = z.current;
                s != null && (_e.getCurrentState().controlledState.captionsLoaded && _e.dispatch({
                    type: "captions_unloaded"
                }), z.current = null, s.destroy()), b(null, G, ee, _e), v(null, te, _e), _e.dispatch({
                    payload: {
                        reason: t,
                        videoElementAPIExisted: n,
                        videoElementExisted: e
                    },
                    type: "implementation_engine_destroyed"
                }), e && (r("gkx")("17338") || r("gkx")("18183")) && Le(null, ["destroy", t])
            };
        me = function(t, n) {
            var e = s(t, n);
            _e.dispatch({
                payload: {
                    fatalError: e
                },
                type: "implementation_fatal_error"
            }), ge("implementation_fatal_error"), h(e)
        };

        function he(e) {
            return e.sideLoadCaptionsExpectedFromProps || e.sideLoadCaptionsUrlFromProps != null
        }

        function ye(e) {
            var t;
            return e.inbandCaptionsExpectedFromProps && ((t = e.inbandCaptionsExpectedFromManifest) != null ? t : !1)
        }

        function Ce(e) {
            var t;
            return (t = e.inbandCaptionsAutogeneratedFromManifest) != null ? t : !1
        }
        var be = function(t) {
                var e = he(t),
                    n = ye(t),
                    r = Ce(t),
                    a = z.current;
                r !== Ce(Z.current) && _e.dispatch({
                    payload: {
                        inbandCaptionsAutogenerated: r
                    },
                    type: "inband_captions_autogenerated_changed"
                }), a != null ? n !== ye(Z.current) && (a.updateInbandCaptionsExpected(n), !n && _e.getCurrentState().controlledState.captionsLoaded && _e.dispatch({
                    type: "captions_unloaded"
                })) : (e || n) && a == null && (z.current = o("VideoPlayerCaptionsController").createCaptionsController({
                    captionsUrl: e ? t.sideLoadCaptionsUrlFromProps : null,
                    inbandCaptionsExpected: n,
                    onCaptionsLoaded: function() {
                        _e.dispatch({
                            type: "captions_loaded"
                        })
                    }
                })), Z.current = t
            },
            ve = function(t) {
                d != null && t && t.width > 0 && t.height > 0 && (d.setDimensions(t), _e.dispatch({
                    payload: {
                        dimensions: {
                            height: t.height,
                            width: t.width
                        }
                    },
                    type: "player_dimensions_changed"
                }))
            },
            Se = function(t) {
                t !== _e.getCurrentState().controlledState.loopCount && _e.dispatch({
                    payload: {
                        loopCount: t
                    },
                    type: "loop_count_change_requested"
                })
            },
            Re = function(t) {
                L && D("[cleanupVideoElement]"), "srcObject" in t && (t.srcObject = null), t.removeAttribute("src"), re.release(), re.engage()
            },
            Le = function(t, a) {
                if (Y.current !== t) {
                    L && D("[handleVideoElement] callChain:" + a.join(":"), {
                        videoElementMaybe: t
                    }), t != null && Y.current != null && Y.current !== t && r("FBLogger")("comet_video_player").mustfix("The video element was recreated"), J != null && J();
                    var e = Y.current;
                    if (e && Re(e), Y.current = t, r("gkx")("18183") && (t ? (ie.current == null || t !== ie.current.getUnderlyingVideoElement()) && (ie.current = o("VideoPlayerImplementationEngineVideoElementAPI").createVideoPlayerImplementationEngineVideoElementAPI(t)) : ie.current = null), n("cr:506") != null && t != null && (J = n("cr:506")(t, T)), t != null) {
                        re.addSubscriptions(r("CometEventListener").listen(t, "enterpictureinpicture", function() {
                            var e = o("CometVideoPictureInPictureManagerContext").isInPictureInPictureExp();
                            e && _e.dispatch({
                                payload: {
                                    isInPictureInPictureMode: !0
                                },
                                type: "controller_set_picture_in_picture_state_requested"
                            })
                        }), r("CometEventListener").listen(t, "leavepictureinpicture", function() {
                            var e = o("CometVideoPictureInPictureManagerContext").isInPictureInPictureExp();
                            e && _e.dispatch({
                                payload: {
                                    isInPictureInPictureMode: !1
                                },
                                type: "controller_set_picture_in_picture_state_requested"
                            })
                        })), _e.dispatch({
                            type: "implementation_video_node_mounted"
                        });
                        var i = [].concat(a, ["handleVideoElement(non-null)"]);
                        try {
                            L && D("[handleVideoElementChanged(non-null)] begin callChain:" + i.join(":"), {
                                videoElementMaybe: t
                            }), p(t, i)
                        } finally {
                            L && D("[handleVideoElementChanged(non-null)] end callChain:" + i.join(":"), {
                                videoElementMaybe: t
                            })
                        }
                    } else {
                        _e.dispatch({
                            type: "implementation_video_node_unmounted"
                        });
                        var l = [].concat(a, ["handleVideoElement(null)"]);
                        try {
                            L && D("[handleVideoElementChanged(null)] begin callChain:" + l.join(":"), {
                                videoElementMaybe: t
                            }), p(null, l)
                        } finally {
                            L && D("[handleVideoElementChanged(null)] end callChain:" + l.join(":"), {
                                videoElementMaybe: t
                            })
                        }
                    }
                }
            },
            Ee = C.loggingMetaData.instanceKey,
            ke = function(t) {
                var e, n;
                if (X.current = t.onExposedStateChanged, H.current = t.coreVideoPlayerMetaData, !!ae(_e.getCurrentState())) {
                    if (L && (t.loggingMetaData.instanceKey !== Ee && (D("[handleReactPropsChanged][WARNING] instanceKey changed from " + Ee + " to " + t.loggingMetaData.instanceKey), Ee = t.loggingMetaData.instanceKey), D("[handleReactPropsChanged]", t)), b((e = t.fullscreenController) != null ? e : null, G, ee, _e), v((n = t.videoPlayerPassiveViewabilityInfo) != null ? n : null, te, _e), !_(t)) {
                        var r, o, a = {
                            inbandCaptionsAutogeneratedFromManifest: Z.current.inbandCaptionsAutogeneratedFromManifest,
                            inbandCaptionsExpectedFromManifest: Z.current.inbandCaptionsExpectedFromManifest,
                            inbandCaptionsExpectedFromProps: t.coreVideoPlayerMetaData.inbandCaptionsExpected,
                            representationCaptionsExpectedFromManifest: Z.current.representationCaptionsExpectedFromManifest,
                            sideLoadCaptionsExpectedFromProps: t.coreVideoPlayerMetaData.sideLoadCaptionsExpected,
                            sideLoadCaptionsUrlFromProps: (r = t.coreVideoPlayerMetaData.sideLoadCaptionsUrl) != null ? r : null
                        };
                        be(a), ve(t.dimensions), Se((o = t.coreVideoPlayerMetaData.loopCount) != null ? o : 0)
                    }
                    _e.dispatch({
                        payload: {
                            coreVideoPlayerMetaData: t.coreVideoPlayerMetaData,
                            loggingMetaData: t.loggingMetaData
                        },
                        type: "notify_logging_metadata_change"
                    })
                }
            },
            Ie = null,
            Te = function() {
                var e = _e.getCurrentState().controlledState.mountState;
                switch (e) {
                    case "before_mounted": {
                        ne.addSubscriptions(o("RunComet").onUnload(function() {
                            ge("page_unload")
                        })), _e.dispatch({
                            type: "implementation_mounted"
                        }), p(Y.current, ["handleReactEffectInit(before_mounted)"]);
                        break
                    }
                    case "mounted_onscreen":
                        break;
                    case "mounted_offscreen": {
                        r("clearTimeout")(Ie), Ie = null, _e.dispatch({
                            type: "implementation_onscreen"
                        });
                        break
                    }
                    case "unmounted":
                        break;
                    default:
                }
            },
            De = function() {
                var e = function() {
                        if (r("clearTimeout")(Ie), Ie = null, _e.getCurrentState().controlledState.mountState !== "unmounted") {
                            var t = f();
                            t ? Ie = r("setTimeout")(e, 1e3) : (_e.dispatch({
                                payload: {
                                    reason: "react_effect_cleanup"
                                },
                                type: "implementation_unmounted"
                            }), ge("implementation_unmounted:react_effect_cleanup"))
                        }
                    },
                    t = _e.getCurrentState().controlledState.mountState;
                switch (t) {
                    case "before_mounted":
                        break;
                    case "mounted_onscreen": {
                        _e.dispatch({
                            type: "implementation_offscreen"
                        }), e();
                        break
                    }
                    case "mounted_offscreen": {
                        e();
                        break
                    }
                    case "unmounted":
                        break
                }
            },
            xe = function() {
                ae(_e.getCurrentState()) || (oe = "mounted", ne.addSubscriptions(o("RunComet").onUnload(function() {
                    ge("page_unload")
                })), _e.dispatch({
                    type: "implementation_mounted"
                }), p(Y.current, ["handleReactMount"]))
            },
            $e = function() {
                ae(_e.getCurrentState()) && (oe = "unmounted", _e.dispatch({
                    payload: {
                        reason: "react_effect_cleanup"
                    },
                    type: "implementation_unmounted"
                }), ge("implementation_unmounted:react_effect_cleanup"))
            },
            Pe = g({
                concurrentAutoplayManagementAPI: j,
                createExposedState: le,
                debugAPI: l({
                    getVideoElementAPI: function() {
                        return ie.current
                    },
                    loggerToVPL: O
                }),
                fullscreenControllerRef: G,
                loggerToSNAPL: U,
                loggerToVPL: O,
                machine: _e,
                subscribers: K,
                videoElementAPIRef: ie,
                videoPlayerPassiveViewabilityInfo: C.videoPlayerPassiveViewabilityInfo
            }),
            Ne = o("VideoPlayerImplementationStateMachine").createReactVideoElementCallbacksForStateMachine(_e, Le),
            Me = le(_e.getInitialState()),
            we = L ? function(e, t) {
                return function() {
                    D("[" + t + "] begin");
                    try {
                        e()
                    } finally {
                        D("[" + t + "] end")
                    }
                }
            } : function(e, t) {
                return e
            },
            Ae = {
                handleOnBeforeUnload: function() {
                    C.coreVideoPlayerMetaData.loggingConfig.enablePauseAndFlushOnBeforeUnload === !0 && (U == null || U.logPausedOnBeforeUnload(_e.getCurrentState()), V == null || V.flushLogs(!0))
                },
                handleReactEffectCleanup: r("gkx")("24349") ? we(De, "handleReactEffectCleanup") : we($e, "handleReactEffectCleanup->handleReactUnmount"),
                handleReactEffectInit: r("gkx")("24349") ? we(Te, "handleReactEffectInit") : we(xe, "handleReactEffectInit->handleReactMount"),
                handleReactPropsChanged: ke,
                implementationController: Pe,
                initialExposedState: Me,
                logFlusherToVPL: B,
                machine: _e,
                notifySubscribers: Q,
                videoElementCallbacks: Ne,
                videoElementRefCallback: function(t) {
                    t == null && r("gkx")("17338") || Le(t, ["videoElementRefCallback"])
                }
            };
        return L && D("[created]", {
            engine: Ae,
            machine: _e,
            videoElementRef: Y
        }), {
            debugLog: D,
            engine: Ae,
            getCaptionsInfo: function() {
                return Z.current
            },
            getVideoElement: function() {
                return Y.current
            },
            getVideoLiveTrace: function() {
                return w.current
            },
            handleCaptionsInfoChange: be,
            handleFatalImplementationError: me,
            loggerToVPL: O,
            machine: _e,
            videoElementAPIRef: ie
        }
    }

    function k(e, t) {
        var n, o, a = r("err").apply(void 0, [e.errorName + ": " + e.errorMessageFormat].concat(e.errorMessageParams));
        a.name = e.errorName, a.errorName = e.errorName, a.type = "error", e.stack != null && e.stack !== "" && (a.stack = e.stack);
        var i = new(r("ErrorMetadata"));
        i.addEntries(["COMET_VIDEO", "ERROR_LOCATION", e.errorLocation], ["COMET_VIDEO", "ERROR_CODE", (n = e.errorCode) != null ? n : ""], ["COMET_VIDEO", "ERROR_URL", (o = e.url) != null ? o : ""]), t != null && i.addEntry("COMET_VIDEO", "VIDEO_ID", t);
        var l = e.originalError;
        return l != null && (typeof l == "string" ? i.addEntry("COMET_VIDEO", "ORIGINAL_ERROR", l) : l instanceof Error && l.message != null && i.addEntry("COMET_VIDEO", "ORIGINAL_ERROR", l.message)), a.metadata = i, a
    }

    function I(e, t) {
        var a, i = p(null),
            l = i[0],
            s = i[1],
            c = p(null),
            _ = c[0],
            f = c[1],
            g = e.coreVideoPlayerMetaData.wrapVideoPixels_EXPERIMENTAL,
            h = m(e),
            y = m(t),
            C = m(null),
            b = r("useStable")(function() {
                return y.current({
                    checkInDOM: function() {
                        var e = document.body,
                            t = C.current;
                        return e != null && t != null && e.contains(t)
                    },
                    handleFatalError: function(t) {},
                    initialProps: h.current,
                    setExposedStateInReact: s
                })
            }),
            v = l != null ? l : b.initialExposedState,
            S = (a = v.error) != null ? a : _;
        if (S != null) {
            var R = e.coreVideoPlayerMetaData.VideoPlayerShakaPerformanceLoggerClass;
            throw R && R.flushQueuedLogs(), k(S, h.current.coreVideoPlayerMetaData.videoFBID)
        }
        d(function() {
            return b.handleReactEffectInit(),
                function() {
                    b.handleReactEffectCleanup()
                }
        }, [b]), d(function() {
            var e = o("RunComet").onBeforeUnload(function() {
                b.handleOnBeforeUnload()
            });
            return function() {
                e.remove()
            }
        }, [b]);
        var L = m(null);
        d(function() {
            e !== L.current && b.handleReactPropsChanged(e), L.current = e
        }, void 0);
        var E = r("useSEOLoggedOutWebCrawler")(),
            I = e.coreVideoPlayerMetaData.renderVideoPixelsFit,
            T = I ? I(v) : null,
            D = E ? u.jsx(r("VideoPlayerImplementationReactVideoElement.react"), {
                alt: e.coreVideoPlayerMetaData.alt,
                audioOnly: e.coreVideoPlayerMetaData.audioOnly,
                poster: e.coreVideoPlayerMetaData.poster,
                seoSrc: e.coreVideoPlayerMetaData.seoWebCrawlerLookasideUrl,
                seoWebCrawlerVideoTracks: e.coreVideoPlayerMetaData.seoWebCrawlerVideoTracks,
                videoElementCallbacks: null,
                videoElementHDRPatchEnabled_EXPERIMENTAL: e.coreVideoPlayerMetaData.videoElementHDRPatchEnabled_EXPERIMENTAL,
                videoElementPreloadDisabled: e.coreVideoPlayerMetaData.preloadForProgressiveDisabled,
                videoElementRefCallback: null,
                videoPixelsFit: T
            }) : u.jsx(r("VideoPlayerImplementationReactVideoElement.react"), {
                alt: e.coreVideoPlayerMetaData.alt,
                audioOnly: e.coreVideoPlayerMetaData.audioOnly,
                isSpatial: e.coreVideoPlayerMetaData.isSpatial,
                poster: e.coreVideoPlayerMetaData.poster,
                videoElementCallbacks: b.videoElementCallbacks,
                videoElementHDRPatchEnabled_EXPERIMENTAL: e.coreVideoPlayerMetaData.videoElementHDRPatchEnabled_EXPERIMENTAL,
                videoElementPreloadDisabled: e.coreVideoPlayerMetaData.preloadForProgressiveDisabled,
                videoElementRefCallback: b.videoElementRefCallback,
                videoPixelsFit: T
            }),
            x = e.renderWithExposedState({
                implementationController: b.implementationController,
                implementationExposedState: v
            }),
            $ = u.jsxs(u.Fragment, {
                children: [r("gkx")("24349") ? u.jsx("div", {
                    ref: C,
                    style: {
                        display: "none"
                    }
                }) : null, v.isDRM === !0 ? n("cr:2336") ? u.jsx(n("cr:2336"), {
                    controller: b.implementationController
                }) : n("cr:4596") ? u.jsx(n("cr:4596"), {
                    controller: b.implementationController
                }) : null : null, g ? g(D) : D, n("cr:355") != null && v.playerVersion === "comet_nextgendash" ? u.jsx(n("cr:355"), {}) : null, u.jsx(r("VideoPlayerVideoPixelsFitContext").Provider, {
                    value: T,
                    children: x
                })]
            });
        return {
            engine: b,
            exposedState: v,
            reactVideoComponents: x,
            reactVideoFrame: D,
            reactVideoFrameAndComponents: $
        }
    }
    l.internal_createVideoPlayerImplementationControllerImpl = f, l.ensureVideoElementAPI = h, l.internal_createVideoPlayerImplementationEngineStateMachineWithEffects = y, l.internal_createVideoPlayerImplementationExposedStateFromStateMachineState = S, l.createVideoPlayerImplementationEngine = E, l.internal_makeExpandedErrorFromVideoPlayerError = k, l.useVideoPlayerImplementationEngine = I
}), 98)