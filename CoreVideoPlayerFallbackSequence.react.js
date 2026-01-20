__d("CoreVideoPlayerFallbackSequence.react", ["CometThrottle", "ErrorMetadata", "ErrorSerializer", "FBLogger", "VideoPlayerFallbackSequenceErrorBoundary.react", "err", "getErrorSafe", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useCallback,
        d = u.useEffect,
        m = u.useRef,
        p = u.useState;

    function _(e) {
        var t = p(null),
            n = t[0],
            o = t[1],
            a = p(null),
            i = a[0],
            l = a[1],
            s = m(null),
            u = c(function(t) {
                n || o(t.implementationController), e && e(t)
            }, [n, e]);
        return d(function() {
            if (n) {
                var e = r("CometThrottle")(function() {
                    var e = n.getCurrentState(),
                        t = e.currentVideoQuality,
                        r = e.playing,
                        o = n.getPlayheadPosition(),
                        a = s.current,
                        i = a == null ? {
                            playhead: o,
                            quality: t
                        } : {
                            playhead: r || o > 0 ? o : a.playhead,
                            quality: t
                        };
                    (a == null || i.playhead !== a.playhead || i.quality !== a.quality) && (s.current = i, l(i))
                }, 5e3, {
                    leading: !0
                });
                e();
                var t = n.subscribe(e);
                return function() {
                    t.remove()
                }
            }
        }, [n]), {
            onCoreVideoStatesChanged: u,
            preservedState: i
        }
    }

    function f(e) {
        var t = e.CoreVideoPlayerWithOneImplementation,
            n = e.coreVideoPlayerProps,
            o = e.implementations,
            a = n.coreVideoPlayerMetaData.videoFBID,
            i = _(n.onCoreVideoStatesChanged),
            l = i.onCoreVideoStatesChanged,
            u = i.preservedState;
        return s.jsx(r("VideoPlayerFallbackSequenceErrorBoundary.react"), {
            logFallbackOnError: function(t) {
                var e, n, i, l, s, u, c, d, m = t.attemptIndex,
                    p = t.lastError,
                    _ = o[m],
                    f = o[m + 1],
                    g = r("getErrorSafe")(p),
                    h = r("err").apply(void 0, ["Fallback from %s to %s due to error: " + ((e = g.messageFormat) != null ? e : r("ErrorSerializer").toReadableMessage(g)), (n = _ == null ? void 0 : _.typename) != null ? n : "N/A", (i = f == null ? void 0 : f.typename) != null ? i : "N/A"].concat(g.messageFormat != null ? (l = g.messageParams) != null ? l : [] : []));
                h.name = "VideoPlayerFallbackOnError", h.project = "comet_video_player";
                var y = (s = h.metadata) != null ? s : new(r("ErrorMetadata"));
                h.metadata = y, g.metadata != null && y.addEntries.apply(y, g.metadata.getAll()), a != null && y.getAll().find(function(e) {
                    return e[1] === "VIDEO_ID"
                }) == null && y.addEntry("COMET_VIDEO", "VIDEO_ID", a), y.addEntry("COMET_VIDEO", "VIDEO_IMPLEMENTATION_DEBUG_DATA", JSON.stringify({
                    attemptIndex: m,
                    allImpls: o.map(function(e) {
                        return {
                            typename: e.typename
                        }
                    }),
                    causeError: {
                        name: g.name,
                        message: g.message
                    },
                    fromImpl: _ ? {
                        typename: _.typename
                    } : null,
                    toImpl: f ? {
                        typename: f.typename
                    } : null
                })), (u = r("FBLogger")("comet_video_player").catching(h)).warn.apply(u, [(c = h.messageFormat) != null ? c : h.message].concat(h.messageFormat != null ? (d = h.messageParams) != null ? d : [] : []))
            },
            renderAttempt: function(r) {
                var e = r.attemptIndex,
                    a = o[e];
                return s.jsx(t, {
                    coreVideoPlayerProps: babelHelpers.extends({}, n, {
                        coreVideoPlayerMetaData: babelHelpers.extends({}, n.coreVideoPlayerMetaData, {
                            startTimestamp: u != null ? u.playhead : n.coreVideoPlayerMetaData.startTimestamp
                        }),
                        onCoreVideoStatesChanged: l
                    }),
                    implementation: a
                }, e + "-" + a.typename)
            },
            selectErrorToRethrow: function(t) {
                var e = t.allErrors;
                return e[0]
            },
            shouldAttemptAgain: function(t) {
                var e = t.attemptIndex,
                    n = t.lastError;
                return n != null && typeof n.name == "string" && n.name.includes("OZ_NO_AVAILABLE_REP_TO_SWITCH") ? e + 1 < o.length : !1
            }
        })
    }
    f.displayName = f.name + " [from " + i.id + "]", l.default = f
}), 98)