__d("InteractionTracingCore", ["HeroTracingDebugTracing", "InstrumentationAnalyzer", "InteractionCloning", "InteractionTracingLogger", "InteractionTracingUserTimingUtils", "JSScheduler", "MemoryUtils", "NetworkStatusTracker", "Promise", "QPLEvent", "VisibilityState", "VisualCompletionAdapter", "WebAPIs", "addAnnotations", "asyncToGeneratorRuntime", "clearTimeout", "hero-tracing", "hero-tracing-placeholder", "interaction-tracing-metrics", "one-trace", "performanceNow", "setTimeoutAcrossTransitions", "uuidv4"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c, d = "InteractionTracingLogging",
        m = new Map,
        p, _ = null,
        f = 0,
        g = new Set,
        h = 1;
    r("one-trace").subscribe("trace-end-before-logging", function(e) {
        if (e.traceType === "LONGTASK" || e.traceType === "INP" || e.traceType === "LONG_ANIMATION_FRAME") {
            var t = e.traceType;
            m.forEach(function(n) {
                var a = n.getTrace();
                if (a) {
                    var i;
                    if (o("interaction-tracing-metrics").InteractionTracingMetricsCore.addSubspan(n.getTraceId(), t, t, Math.max(e.startTime, a.start), (i = e.endTime) != null ? i : (c || (c = r("performanceNow")))(), {}), a.type != null) {
                        var l, s, u, d = a.type,
                            m = (l = a.tracePolicy) != null ? l : "",
                            p = n.getQPLEventMarkerId(),
                            _ = d + "(" + p + ":" + m + ")",
                            f = (s = (u = e.annotations.string_array) == null ? void 0 : u.affectedInteractions) != null ? s : [];
                        r("addAnnotations")(e.annotations, {
                            string_array: {
                                affectedInteractions: f.concat([_])
                            }
                        }), t === "INP" && e.startTime <= a.start && (r("addAnnotations")(e.annotations, {
                            string: {
                                initiatedInteraction: _
                            }
                        }), e.markerPoints.interactionTraceStart = {
                            timeSinceStart: a.start
                        })
                    }
                }
            })
        }
    });

    function y(e, t, n, r, a) {
        var i, l = o("VisibilityState").getHiddenSpans(t, n);
        o("interaction-tracing-metrics").InteractionTracingMetricsCore.addHiddenTiming(e, l), l.length > 0 && o("interaction-tracing-metrics").InteractionTracingMetricsCore.addMarkerPoint(e, "backgrounded", "AppTiming", l[0].start), ((i = r.annotations.int) == null ? void 0 : i.hidden) === void 0 && a.addAnnotationInt("hidden", Number(o("VisibilityState").wasHidden(t, n)))
    }

    function C(e, t) {
        var n, a = (n = t.completed) != null ? n : (c || (c = r("performanceNow")))(),
            i = t.markerPoints.visuallyComplete ? t.markerPoints.visuallyComplete.timestamp : a,
            l = [],
            s = null;
        e.forEach(function(e) {
            !e.isOnline && s == null ? (s = e.timestamp, s < i && (t.wasOffline = !0)) : e.isOnline && s != null && (l.push({
                end: e.timestamp,
                start: s
            }), s = null)
        }), s != null && l.push({
            end: a,
            start: s
        }), o("interaction-tracing-metrics").InteractionTracingMetricsCore.addOfflineTiming(t.traceId, l)
    }

    function b(e, t, n) {
        var o;
        n.interactionClass && t.addAnnotation("interactionClass", n.interactionClass);
        var a = n.start,
            i = (o = n.completed) != null ? o : (c || (c = r("performanceNow")))();
        if (y(n.traceId, a, i, n, t), t.addAnnotationInt("navStartOffset", n.start), e.getMetadata) {
            var l = e.getMetadata();
            Object.keys(l).forEach(function(e) {
                var n = l[e];
                typeof n == "string" ? t.addAnnotation(e, n) : typeof n == "number" && t.addAnnotationInt(e, n)
            })
        }
        e.pkgCohort != null && t.addAnnotation("pkg_cohort", e.pkgCohort), e.clientRevision != null && t.addAnnotation("clientRevision", String(e.clientRevision)), e.serverRevision != null && t.addAnnotation("serverRevision", String(e.serverRevision)), e.pushPhase != null && t.addAnnotation("pushPhase", e.pushPhase)
    }

    function v(e) {
        var t = o("hero-tracing-placeholder").HeroPendingPlaceholderTracker.dump(e.traceId);
        o("interaction-tracing-metrics").InteractionTracingMetricsCore.addHeroPendingPlaceholders(e.traceId, t), t.forEach(function(t) {
            var n, a;
            o("interaction-tracing-metrics").InteractionTracingMetricsCore.addTag(e.traceId, "pendingPlaceholder", [t.pageletStack[t.pageletStack.length - 1], t.description].filter(Boolean).join(":")), o("interaction-tracing-metrics").InteractionTracingMetricsCore.addSubspan(e.traceId, t.description, "HeroTracing", t.startTime, (n = e.completed) != null ? n : (c || (c = r("performanceNow")))(), {
                spanType: "IncompletePlaceholder",
                pageletStack: (a = t.pageletStack) != null ? a : []
            })
        })
    }

    function S(e, t) {
        e.onBeforeComplete(function(e) {
            if (e) {
                var n;
                if (((n = t.annotations.int) == null ? void 0 : n.revisit) != null) {
                    var a;
                    r("addAnnotations")(e.annotations, {
                        int: {
                            revisit: Number((a = t.annotations.int) == null ? void 0 : a.revisit)
                        }
                    })
                }
                t.qplEvent && (e.qplMarkerId = (u || (u = o("QPLEvent"))).getMarkerId(t.qplEvent))
            }
        })
    }

    function R(e) {
        var t = e.replace(/\d{4,}/, "");
        return t
    }
    var L = 0,
        E = new Map,
        k = {
            checkRevisit: function(t) {
                return t == null ? !1 : g.has(t)
            },
            checkAndMarkRevisit: function(t) {
                var e = k.checkRevisit(t);
                return t != null && g.add(t), e
            },
            clone: function(t, n, o) {
                return r("InteractionCloning").clone(t, n, o, h++)
            },
            getNextInstanceKey: function() {
                return h++
            },
            onStartInteraction: function(t) {
                var e = L++;
                return E.set(e, t),
                    function() {
                        E.delete(e)
                    }
            },
            startInteraction: function(t, n) {
                n === void 0 && (n = function() {});
                var e = o("hero-tracing").HeroLogger.genHeroInteractionUUIDAndMarkStart(t.interactionID);
                return k.trace(t.cfg, t.deps, t.qplEvent, n, t.interactionClass, t.traceType, t.tracePolicy, e, t.startTime, t.eventQueueTime, t.debugName, t.skipQPLStartMarker, t.qplInstanceKey, t.VCConfigOverride, t.instanceIdentifier)
            },
            trace: (function(e) {
                function t(t, n, r, o, a, i, l, s, u, c, d, m, p, _, f) {
                    return e.apply(this, arguments)
                }
                return t.toString = function() {
                    return e.toString()
                }, t
            })(function(t, a, i, l, g, y, L, I, T, D, x, $, P, N, M) {
                I === void 0 && (I = r("uuidv4")()), D === void 0 && (D = null);
                var w = [],
                    A = _,
                    F = P != null ? P : h++,
                    O = L != null ? R(L) : null;
                O != null && a.QuickPerformanceLogger.markerAnnotate(i, {
                    string: {
                        tracePolicy: O
                    }
                }, {
                    instanceKey: F
                }), (y === "INITIAL_LOAD" || y === "NAVIGATION") && (_ = O);
                var B = M,
                    W = t.enableMemoryLogging ? o("MemoryUtils").getCurrentMemory().usedJSHeapSize : null;
                p || (p = o("WebAPIs").onBeforeUnload(function() {
                    m.forEach(function(e) {
                        var t;
                        ((t = e.getTrace()) == null || (t = t.annotations.int) == null ? void 0 : t.success_on_unload) === 1 ? e.forceCompleteTrace() : e.cancelTrace("unload", !0)
                    }), p && p.remove(), p = null
                }));

                function q(e, t) {
                    return U.apply(this, arguments)
                }

                function U() {
                    return U = n("asyncToGeneratorRuntime").asyncToGenerator(function*(t, r) {
                        if (Y != null) {
                            var o;
                            le.length > 0 && (yield(e || (e = n("Promise"))).all(le)), (o = a.WebLoom) == null || o.endTraceForInteraction(t, r)
                        }
                    }), U.apply(this, arguments)
                }
                var V = new Set([d]);

                function H(e) {
                    e === void 0 && (e = !1);
                    var t = o("interaction-tracing-metrics").InteractionTracingMetricsCore.get(I);
                    if (!(!t || !m.has(I))) {
                        t.completed == null && (t.completed = (c || (c = r("performanceNow")))()), v(t);
                        var n = [].concat(ne);
                        ne.length = 0, n.forEach(function(e) {
                            e(t, !0)
                        }), e ? K(t, !0) : (s || (s = r("JSScheduler"))).scheduleLoggingPriCallback(function() {
                            K(t, !0)
                        })
                    }
                }
                var G = {
                        addJoinId: function(t) {
                            o("interaction-tracing-metrics").InteractionTracingMetricsCore.addJoinId(I, t)
                        },
                        addGlobalMetadata: function(t, n) {
                            o("interaction-tracing-metrics").InteractionTracingMetricsCore.addGlobalMetadata(I, t, n)
                        },
                        addLoomTraceEndDependency: function(t) {
                            le.push(t)
                        },
                        addMarkerPoint: function(t, n, a, i) {
                            a === void 0 && (a = (c || (c = r("performanceNow")))()), o("interaction-tracing-metrics").InteractionTracingMetricsCore.addMarkerPoint(I, t, n, a, i)
                        },
                        addSubspan: function(t, n, r, a, i) {
                            o("interaction-tracing-metrics").InteractionTracingMetricsCore.addSubspan(I, t, n, r, a, i || {})
                        },
                        addMetadata: function(t, n) {
                            o("interaction-tracing-metrics").InteractionTracingMetricsCore.addMetadata(I, t, n)
                        },
                        addAnnotation: function(t, n) {
                            o("interaction-tracing-metrics").InteractionTracingMetricsCore.addAnnotation(I, t, n)
                        },
                        addAnnotationInt: function(t, n) {
                            o("interaction-tracing-metrics").InteractionTracingMetricsCore.addAnnotationInt(I, t, n)
                        },
                        addAnnotationDouble: function(t, n) {
                            o("interaction-tracing-metrics").InteractionTracingMetricsCore.addAnnotationDouble(I, t, n)
                        },
                        addAnnotationBoolean: function(t, n) {
                            o("interaction-tracing-metrics").InteractionTracingMetricsCore.addAnnotationBoolean(I, t, n)
                        },
                        addAnnotationStringArray: function(t, n) {
                            o("interaction-tracing-metrics").InteractionTracingMetricsCore.addAnnotationStringArray(I, t, n)
                        },
                        addAnnotationIntArray: function(t, n) {
                            o("interaction-tracing-metrics").InteractionTracingMetricsCore.addAnnotationIntArray(I, t, n)
                        },
                        addAnnotationDoubleArray: function(t, n) {
                            o("interaction-tracing-metrics").InteractionTracingMetricsCore.addAnnotationDoubleArray(I, t, n)
                        },
                        addAnnotationBooleanArray: function(t, n) {
                            o("interaction-tracing-metrics").InteractionTracingMetricsCore.addAnnotationBooleanArray(I, t, n)
                        },
                        addTag: function(t, n) {
                            o("interaction-tracing-metrics").InteractionTracingMetricsCore.addTag(I, t, n)
                        },
                        lockInteractionLogging: function(t) {
                            V.add(t)
                        },
                        unlockInteractionLogging: function(t) {
                            V.has(t) && (V.delete(t), V.size === 0 && z())
                        },
                        cancelTrace: function(t, n) {
                            G.addAnnotation("cancelType", t);
                            var e = o("interaction-tracing-metrics").InteractionTracingMetricsCore.get(I);
                            !e || !m.has(I) || (e.wasCanceled = !0, H(n))
                        },
                        forceCompleteTrace: function() {
                            H(!0)
                        },
                        getConfigAndDependencies: function() {
                            return {
                                cfg: t,
                                deps: a
                            }
                        },
                        getTrace: function() {
                            return o("interaction-tracing-metrics").InteractionTracingMetricsCore.get(I)
                        },
                        getTraceId: function() {
                            return I
                        },
                        getQPLEventMarkerId: function() {
                            return (u || (u = o("QPLEvent"))).getMarkerId(i)
                        },
                        markTraceAsSuccessOnUnload: function() {
                            G.addAnnotationInt("success_on_unload", 1)
                        },
                        observeMutation: function(n) {
                            a.VCTracker && t.enableVCTracker && o("VisualCompletionAdapter").observeMutation(I, n)
                        },
                        onComplete: function(t) {
                            te.push(t)
                        },
                        onCompleteSync: function(t) {
                            ne.push(t)
                        },
                        onLog: function(t) {
                            re.push(t)
                        },
                        onMeasurementAnalysis: function(t) {
                            oe.push(t)
                        },
                        onBeforeLog: function(t) {
                            ae.push(t)
                        },
                        onVcMetricsComplete: function(t) {
                            ie.push(t)
                        },
                        setTracePolicy: function(n) {
                            if (n != null) {
                                var e = R(n);
                                if (O = e, (y === "INITIAL_LOAD" || y === "NAVIGATION") && (_ = O), G.addAnnotation("tracePolicy", O), a.QuickPerformanceLogger.markerAnnotate(i, {
                                        string: {
                                            tracePolicy: O
                                        }
                                    }, {
                                        instanceKey: F
                                    }), Y == null && t.disableLoomTrace !== !0) {
                                    var l, s = (l = a.WebLoom) == null ? void 0 : l.maybeStartTraceForInteraction(I, g, i, O, T);
                                    Y = s == null ? void 0 : s.traceReferenceId, J = s == null ? void 0 : s.loomProviders
                                }
                                var c = o("interaction-tracing-metrics").InteractionTracingMetricsCore.get(I);
                                c && (c.tracePolicy = O, c.vcTracker && c.vcTracker.setTracePolicy(O)), r("one-trace").setTracePolicy(I, y, e), r("one-trace").annotateInteractionIndentifier(y + "(" + (u || (u = o("QPLEvent"))).getMarkerId(i) + ":" + e + ")")
                            }
                        },
                        setInstanceIdentifier: function(t) {
                            B = t
                        },
                        getInstanceKey: function() {
                            return F
                        },
                        failTrace: function(t, n) {
                            G.addMetadata("isError", 1), G.addMetadata("errorComponent", t), n && G.forceCompleteTrace()
                        }
                    },
                    z = function() {
                        var e;
                        if (m.has(I)) {
                            var n = me;
                            r("clearTimeout")(ue), X.remove(), m.delete(I), C(w, n), (e = a.HeroBootloadPerfStore) == null || e.addStaticResourcesStats(n);
                            var l = [].concat(ae);
                            ae.length = 0, l.forEach(function(e) {
                                e(n)
                            });
                            var s = o("InteractionTracingLogger").getTraceStatus(n, t.qplActionCancelOnNavigation),
                                u = o("InteractionTracingLogger").logQPL(t, a, i, s, n, F);
                            n.qplAction = u, n.traceStatus = s, n.debugName = x;
                            var c = [].concat(re);
                            re.length = 0, c.forEach(function(e) {
                                e(n, o("InteractionTracingLogger").getTraceStatus(n, t.qplActionCancelOnNavigation))
                            }), delete n.vcTracker, q(n, u), o("InteractionTracingUserTimingUtils").markInteraction(a, n, y, t, F), setTimeout(function() {
                                o("interaction-tracing-metrics").InteractionTracingMetricsCore.delete(I)
                            }, t.cleanUpTraceTimeout)
                        }
                    };

                function j(e) {
                    e ? V.forEach(function(e) {
                        G.unlockInteractionLogging(e)
                    }) : G.unlockInteractionLogging(d)
                }
                var K = function(n, r) {
                    if (m.has(I)) {
                        if (G.addAnnotationInt("startTimestamp", T + t.qplBaseTimestamp), G.addAnnotation("tracePolicy", O != null ? O : t.defaultTracePolicy), (y === "INITIAL_LOAD" || y === "NAVIGATION") && (G.addAnnotationInt("revisit", Number(k.checkAndMarkRevisit(O))), B != null && G.addAnnotationInt("instance_revisit", Number(k.checkAndMarkRevisit(B)))), A != null && G.addAnnotation("referrer", A), G.addAnnotation("interactionId", I), W != null) {
                            var e = o("MemoryUtils").getCurrentMemory(),
                                i = e.totalJSHeapSize,
                                l = e.usedJSHeapSize,
                                s = e.deviceMemory,
                                u = e.jsHeapSizeLimit;
                            l != null && (G.addAnnotationInt("usedJSHeapSizeStart", W), G.addAnnotationInt("usedJSHeapSizeEnd", l)), i != null && G.addAnnotationInt("JSTotalHeapSize", i), u != null && G.addAnnotationInt("JSHeapSizeLimit", u), s != null && G.addAnnotationInt("JSDeviceMemory", s)
                        }
                        b(t, G, n), a.VCTracker && t.enableVCTracker && se != null && se();
                        var c = [].concat(te);
                        te.length = 0, c.forEach(function(e) {
                            e(n, r)
                        }), Y != null && G.addAnnotation("loomRefId", Y), J != null && J.forEach(function(e) {
                            return G.addTag("loomProviders", e)
                        });
                        var d = n.vcTracker;
                        d && !n.hasVcReport ? (d.onComplete(function() {
                            j(r)
                        }), r && d.forceMeasurement()) : j(r)
                    }
                };

                function Q(e, t) {
                    t === void 0 && (t = (c || (c = r("performanceNow")))()), w.push({
                        isOnline: e,
                        timestamp: t
                    })
                }
                var X = r("NetworkStatusTracker").onChange(function(e) {
                    var t = e.online;
                    Q(t)
                });
                r("NetworkStatusTracker").isOnline() || Q(!1);
                var Y, J;
                if (O != null && t.disableLoomTrace !== !0) {
                    var Z, ee = (Z = a.WebLoom) == null ? void 0 : Z.maybeStartTraceForInteraction(I, g, i, O, T);
                    Y = ee == null ? void 0 : ee.traceReferenceId, J = ee == null ? void 0 : ee.loomProviders
                }
                $ !== !0 && o("InteractionTracingLogger").initQPL(t, a, i, T, F);
                var te = [],
                    ne = [],
                    re = [],
                    oe = [],
                    ae = [],
                    ie = [],
                    le = [],
                    se = null;
                a.VCTracker && t.enableVCTracker && (se = o("VisualCompletionAdapter").markOtherInteractionSubspanToNavigationVC(a.VCTracker, y, I, i)), r("one-trace").startTrace(I, O, y, T, i), O != null && r("one-trace").annotateInteractionIndentifier(y + "(" + (u || (u = o("QPLEvent"))).getMarkerId(i) + ":" + (O != null ? O : "") + ")"), G.onLog(function(e, n) {
                    var a;
                    r("one-trace").annotateInteractionIndentifier(y + "(" + (u || (u = o("QPLEvent"))).getMarkerId(i) + ":" + (O != null ? O : "") + ")"), r("one-trace").endTrace(I, (a = e.completed) != null ? a : (c || (c = r("performanceNow")))(), o("InteractionTracingLogger").getTraceStatus(e, t.qplActionCancelOnNavigation))
                });
                var ue = r("setTimeoutAcrossTransitions")(function() {
                    G.cancelTrace("timeout", !1)
                }, t.timeout);
                if (t.cancelOnBackground === !0) {
                    var ce = o("VisibilityState").subscribe(function(e, t) {
                        t && G.cancelTrace("background", !0)
                    });
                    G.onCompleteSync(function() {
                        ce()
                    })
                }
                var de = function(n, o) {
                        var e, i;
                        if (o === void 0 && (o = !1), !!m.has(I)) {
                            a.VCTracker && t.enableVCTracker && ((e = n.vcTracker) == null || e.unlock(a.VCTracker.VisualCompletionConstants.INTERACTION_TRACING_HOLD)), n.completed == null && (n.completed = (c || (c = r("performanceNow")))());
                            var l = [].concat(ne);
                            if (ne.length = 0, l.forEach(function(e) {
                                    e(n)
                                }), n.type === "INITIAL_LOAD" && ((i = window) == null || (i = i.document) == null ? void 0 : i.readyState) === "loading") {
                                var u, d = function() {
                                    var e;
                                    (s || (s = r("JSScheduler"))).scheduleLoggingPriCallback(function() {
                                        K(n, o)
                                    }), (e = window) == null || (e = e.document) == null || e.removeEventListener("DOMContentLoaded", d)
                                };
                                (u = window) == null || (u = u.document) == null || u.addEventListener("DOMContentLoaded", d)
                            } else(s || (s = r("JSScheduler"))).scheduleLoggingPriCallback(function() {
                                K(n, o)
                            })
                        }
                    },
                    me = o("interaction-tracing-metrics").InteractionTracingMetricsCore.addTracedInteraction(I, T, de);
                switch (o("interaction-tracing-metrics").InteractionTracingMetricsCore.setInteractionType(I, g, y, i), y) {
                    case "INITIAL_LOAD":
                        if (G.addAnnotationInt("navSequence", ++f), a.VCTracker && t.enableVCTracker) {
                            var pe = o("VisualCompletionAdapter").traceNavigationVC(a.VCTracker, I, 0, "INITIAL_LOAD", f, N);
                            me && (me.vcTracker = pe), t.useDocumentBodyForVCRoot === !0 && window.document != null && (pe.observeMutation(window.document.body), pe.registerNavigationMutationRoot(window.document.body))
                        }
                        break;
                    case "NAVIGATION":
                        if (G.addAnnotationInt("navSequence", ++f), m.forEach(function(e) {
                                var n = o("interaction-tracing-metrics").InteractionTracingMetricsCore.get(e.getTraceId());
                                !t.navigationCancelsInteractions && n && n.type === "INTERACTION" || e.cancelTrace("navigation", !1)
                            }), a.VCTracker && t.enableVCTracker) {
                            var _e = o("VisualCompletionAdapter").traceNavigationVC(a.VCTracker, I, T, y, f, N);
                            me && (me.vcTracker = _e), t.useDocumentBodyForVCRoot === !0 && window.document != null && (_e.observeMutation(window.document.body), _e.registerNavigationMutationRoot(window.document.body))
                        }
                        break;
                    case "INTERACTION":
                        if (a.VCTracker && t.enableVCTracker) {
                            var fe = o("VisualCompletionAdapter").traceInteractionVC(a.VCTracker, I, T, y, N);
                            me && (me.vcTracker = fe)
                        }
                        break
                }
                if (m.set(G.getTraceId(), G), o("HeroTracingDebugTracing").addHeroDebugging(G, t, function() {
                        return Y != null
                    }), G.onCompleteSync(function(e) {
                        var t;
                        o("interaction-tracing-metrics").InteractionTracingMetricsCore.addMarkerPoint(e.traceId, "HeroTrace_end", "AppTiming", (t = e.completed) != null ? t : (c || (c = r("performanceNow")))()), o("hero-tracing").HeroLogger.cleanupHeroInteraction(e.traceId)
                    }), O != null && G.setTracePolicy(O), me && me.vcTracker) {
                    var ge = me.vcTracker;
                    a.VCTracker && t.enableVCTracker && ge.lock(a.VCTracker.VisualCompletionConstants.INTERACTION_TRACING_HOLD), o("VisualCompletionAdapter").logFinalReactStackOnBeforeComplete(ge, me), S(ge, me), ge.onComplete(function(e) {
                        var t = [].concat(ie);
                        ie.length = 0, e && t.forEach(function(t) {
                            t(me, e)
                        })
                    }), o("VisualCompletionAdapter").copyVcMetricsOnComplete(t, me, G), t.setupVcTracker && t.setupVcTracker(ge)
                }
                if (l(G), E.forEach(function(e) {
                        return e(G)
                    }), D != null) {
                    var he = T;
                    o("interaction-tracing-metrics").InteractionTracingMetricsCore.addSubspan(I, "EventQueued", "DOMEventTiming", he, he + D, {})
                }
                if (t.enableInstrumentationCorrectnessLogging && t.instrumentationCorrectnessQPLEvent != null) {
                    var ye, Ce, be, ve, Se = t.instrumentationCorrectnessQPLEvent,
                        Re = (ye = (Ce = me.vcTracker) == null ? void 0 : Ce.config) != null ? ye : {},
                        Le = o("InstrumentationAnalyzer").createInstrumentationAnalyzerInstance(I, y, (u || (u = o("QPLEvent"))).getMarkerId(i), Se, a.QuickPerformanceLogger, t.qplBaseTimestamp, O, (be = Re.getReactComponentStackFromDOMElement) != null ? be : null, (ve = Re.getWrapperComponentPropArrayFromDOMElement) != null ? ve : null);
                    me.measurementCorrectness = Le.getTraceMetadata(), G.onLog(function(e, t) {
                        Le.endInteraction(e, t), oe.forEach(function(e) {
                            Le.onReport(e)
                        }), oe.length = 0
                    })
                }
                return I
            }),
            getPendingInteractions: function() {
                return new Set(m.values())
            },
            getPendingInteractionById: function(t) {
                return m.get(t)
            }
        },
        I = k;
    l.default = I
}), 98)