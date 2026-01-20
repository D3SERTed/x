__d("VisualCompletionAdapter", ["QPLEvent", "ReactStackUtils", "WebAPIs", "addAnnotations", "getVisualCompletionDefaultConfig", "interaction-tracing-metrics", "performanceNow"], (function(t, n, r, o, a, i, l) {
    var e, s, u = new Map,
        c = 4;

    function d(e, t) {
        var n, r = o("interaction-tracing-metrics").InteractionTracingMetricsCore.get(e);
        r == null || (n = r.vcTracker) == null || n.observeMutation(t)
    }

    function m(t, n, a, i) {
        var l, d = ((l = u.get(n)) != null ? l : 0) + 1,
            m = null;
        u.set(n, d);
        var p = t.getCurrentNavigationVCTrace();
        if (p != null) {
            if (d >= c) return function() {};
            m = p.traceID, p.addMarkerPoint(n + "_" + d + "_start", (s || (s = r("performanceNow")))(), {
                interactionId: a,
                qplEvent: (e || (e = o("QPLEvent"))).getMarkerId(i)
            })
        }
        return function() {
            p != null && p.traceID === m && p.addMarkerPoint(n + "_" + d + "_end", (s || (s = r("performanceNow")))())
        }
    }

    function p(e, t, n, o, a, i) {
        var l = r("getVisualCompletionDefaultConfig")();
        i != null && Object.assign(l, i);
        var s = new e.VisualCompletionTracing(n, a, t, o, l);
        return s.onComplete(function(t) {
            e.setLastNavigationVCReport(t)
        }), e.setLastNavigationVCReport(null), e.setCurrentNavigationVCTrace(s), u.clear(), s
    }

    function _(e, t, n, o, a) {
        var i = r("getVisualCompletionDefaultConfig")();
        return a != null && Object.assign(i, a), new e.VisualCompletionTracing(n, 0, t, o, i)
    }

    function f(e, t, n) {
        var r = t.vcTracker;
        r == null || r.onComplete(function(e) {
            if (e) {
                t.vcStateLog = e.stateLog;
                var o = [];
                r.visualChangeRecordList.forEach(function(e) {
                    var t = e.record;
                    o.push(t)
                }), t.vcMutationLog = o, t.hasVcReport = !0;
                for (var a in e.annotations)
                    for (var i in e.annotations[a]) t.annotations[a][i] = e.annotations[a][i];
                e.markerPoints.forEach(function(e, n) {
                    var r = e.data,
                        o = e.timestamp;
                    t.markerPoints[n] = {
                        data: r,
                        timestamp: o,
                        type: "VisualCompletion"
                    }
                }), e.tagSet.forEach(function(e, t) {
                    e.forEach(function(e) {
                        n.addTag(t, e)
                    })
                })
            }
        })
    }

    function g(e, t) {
        var n, a, i = (n = e.config) == null ? void 0 : n.getReactComponentStackFromDOMElement,
            l = (a = e.config) == null ? void 0 : a.getWrapperComponentPropArrayFromDOMElement;
        i && e.config.logVCReactStack && e.onBeforeComplete(function(e, n) {
            if (e) {
                var a;
                if (((a = t.annotations.string) == null ? void 0 : a.cancelType) != null && n.size() > 0) {
                    var l = Array.from(n.keys())[0],
                        s = o("ReactStackUtils").getTrimmedReactStack(l, "HeroPagelet", i);
                    s != null && r("addAnnotations")(e.annotations, {
                        string: {
                            incompleteLoadingElementReactStack: s.join(",")
                        }
                    })
                } ["vcWithoutImage", "visuallyComplete"].forEach(function(t) {
                    var n = e.markerPoints.get(t),
                        r = o("WebAPIs").derefOnlyAttachedElement(n == null ? void 0 : n.element);
                    if (n && r) {
                        var a = o("ReactStackUtils").getTrimmedReactStack(r, "HeroPagelet", i);
                        if (a != null) {
                            var l = n.data || {};
                            l.reactStack = a, n.data = l
                        }
                    }
                })
            }
        }), l && e.onBeforeComplete(function(e) {
            e && ["vcWithoutImage", "visuallyComplete"].forEach(function(n) {
                var r = e.markerPoints.get(n),
                    a = o("WebAPIs").derefOnlyAttachedElement(r == null ? void 0 : r.element);
                if (r && a) {
                    var i = l(a, "HeroPlaceholder", "placeholderUUID"),
                        s = new Set;
                    if (i.forEach(function(e) {
                            if (e != null && t.placeholderMap[e]) {
                                var n = t.placeholderMap[e].reverse();
                                n.forEach(function(e) {
                                    e.startTime <= r.timestamp && e.description != null && s.add(e.description)
                                })
                            }
                        }), s.size > 0) {
                        var u = r.data || {};
                        u.vcBlockingPlaceholders = Array.from(s), r.data = u
                    }
                }
            })
        })
    }
    l.observeMutation = d, l.markOtherInteractionSubspanToNavigationVC = m, l.traceNavigationVC = p, l.traceInteractionVC = _, l.copyVcMetricsOnComplete = f, l.logFinalReactStackOnBeforeComplete = g
}), 98)