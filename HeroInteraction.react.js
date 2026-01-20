__d("HeroInteraction.react", ["HeroLogger", "HeroPagelet.react", "HeroTracingCoreConfig", "HeroTracingCoreDependencies", "HeroTracingPlatformDependencies", "HeroTracingPlatformDependenciesType", "HiddenSubtreePassiveContext", "Promise", "PromiseAnnotate", "RelayProfilerContext", "clearImmediate", "foregroundRequestAnimationFrame", "hero-tracing-placeholder", "interaction-tracing-metrics", "objectEntries", "objectValues", "performanceNow", "react", "setImmediateAcrossTransitions", "useStable"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["ref"],
        s, u, c, d, m, p = m || (m = o("react")),
        _ = m,
        f = _.useCallback,
        g = _.useContext,
        h = _.useEffect,
        y = _.useLayoutEffect,
        C = _.useMemo,
        b = _.useRef,
        v = r("HeroTracingCoreConfig").fixParentInteractionIdWhenCancel === void 0 ? !1 : r("HeroTracingCoreConfig").fixParentInteractionIdWhenCancel,
        S = "root",
        R = new WeakSet;

    function L(e, t, n) {
        o("HeroLogger").markStart(e, t), o("interaction-tracing-metrics").InteractionTracingMetricsCore.markPlaceholderStart(e, t, (d || (d = r("performanceNow")))(), n, "SuspensePromise")
    }

    function E(e, t, n, a, i) {
        o("HeroLogger").markStartPlaceholder(e, t, void 0, n, a, i), o("interaction-tracing-metrics").InteractionTracingMetricsCore.markPlaceholderStart(e, t, (d || (d = r("performanceNow")))(), a, "PlaceholderWait")
    }

    function k(e, t, n, a) {
        o("HeroLogger").markEnd(e, n, "SuspensePromise", "Promise Wait: " + a, t, void 0, void 0, "Placeholder"), o("interaction-tracing-metrics").InteractionTracingMetricsCore.markPlaceholderEnd(e, t, a, (d || (d = r("performanceNow")))())
    }

    function I(e, t, n, a) {
        o("HeroLogger").markEndPlaceholder(e, n, "PlaceholderWait", "Placeholder Wait: " + a, t, void 0, void 0), o("interaction-tracing-metrics").InteractionTracingMetricsCore.markPlaceholderEnd(e, t, a, (d || (d = r("performanceNow")))())
    }

    function T(e, t, n) {
        o("interaction-tracing-metrics").InteractionTracingMetricsCore.addHeroRelay(t, {
            pageletStack: n,
            queries: e
        });
        for (var a of e) {
            var i;
            if (!(a.isExecTime && a.flushes.length === 0)) {
                o("HeroLogger").measure(t, n, "Relay", a.name, a.start, a.end, {
                    full_duration: (((i = a.end) != null ? i : (d || (d = r("performanceNow")))()) - a.start) / 1e3,
                    is_preloaded: a.isPreloaded === !0,
                    networkStart: a.networkStart / 1e3,
                    networkDuration: a.end != null ? (a.end - a.networkStart) / 1e3 : 0
                });
                for (var l = 0; l < a.flushes.length; l++) {
                    var s = a.flushes[l];
                    o("HeroLogger").measure(t, n, "RelayFlush", a.name + "(" + s.label + ")", a.start, s.time, {
                        flush: s.label,
                        queryName: a.name,
                        full_duration: (s.time - a.start) / 1e3,
                        is_preloaded: a.isPreloaded === !0
                    })
                }
            }
        }
    }

    function D(e, t, n) {
        o("interaction-tracing-metrics").InteractionTracingMetricsCore.addHeroBootload(t, {
            moduleIDs: Array.from(e),
            pageletStack: n
        })
    }

    function x(e) {
        if (!e) return "No placeholder";
        var t = e.boundaryName != null ? "@" + e.boundaryName : "",
            n = o("hero-tracing-placeholder").HeroPlaceholderUtils.createThenableDescription(e.thenables) || "No Promises";
        return n + t
    }

    function $(e, t) {
        if (e == null) return null;
        var n = {
            commitCount: 0,
            lastBaseDuration: 0,
            maxBaseDuration: 0,
            totalActualDuration: 0,
            totalCommitDuration: 0,
            totalPostCommitDuration: 0,
            zeroDurationCommitCount: 0,
            zeroDurationPostCommitCount: 0
        };
        for (var o of r("objectEntries")(e)) {
            var a = o[0],
                i = o[1];
            if (a > t) break;
            var l = i.actualDuration,
                s = l === void 0 ? 0 : l,
                u = i.baseDuration,
                c = u === void 0 ? 0 : u,
                d = i.commitDuration,
                m = d === void 0 ? 0 : d,
                p = i.postCommitDuration,
                _ = p === void 0 ? 0 : p;
            n.commitCount++, i.commitDuration === 0 && n.zeroDurationCommitCount++, i.postCommitDuration === 0 && n.zeroDurationPostCommitCount++, n.maxBaseDuration = Math.max(n.maxBaseDuration, c), n.lastBaseDuration = c, n.totalActualDuration += s, n.totalCommitDuration += m, n.totalPostCommitDuration += _
        }
        return n
    }
    var P = new Set;

    function N(t) {
        var a, i, l, m = t.ref,
            _ = babelHelpers.objectWithoutPropertiesLoose(t, e),
            P = g(o("hero-tracing-placeholder").HeroInteractionContext.Context),
            N = g(o("hero-tracing-placeholder").HeroInteractionIDContext),
            M = b(null),
            w = b(null),
            A = g(r("HiddenSubtreePassiveContext")),
            F = (a = _.interactionDesc) != null ? a : "No Description",
            O = _.interactionUUID,
            B = b({}),
            W = b({}),
            q = b({}),
            U = b(null),
            V = b(N),
            H = r("useStable")(o("hero-tracing-placeholder").HeroPlaceholderUtils.getSimpleUUID),
            G = C(function() {
                var e;
                return [].concat(P.pageletStack, [(e = _.pageletName) != null ? e : S])
            }, [P.pageletStack, _.pageletName]),
            z = b([]),
            j = b(new Set),
            K = f(function() {
                return r("objectValues")(B.current).some(function(e) {
                    return e.shouldHold
                })
            }, []),
            Q = f(function(e, t, n) {
                w.current !== e && M.current == null && !A.getCurrentState().hidden && !K() && (M.current = o("foregroundRequestAnimationFrame").foregroundRequestAnimationFrame(function() {
                    M.current = null, !A.getCurrentState().hidden && w.current !== e && !K() && (w.current = e, n !== e && o("HeroLogger").endHeroInteraction(e, G, "SUCCESS"), n != null && P.unhold(n, n + "_" + H), T(z.current, e, G), D(j.current, e, G), z.current = [], j.current = new Set)
                }))
            }, [A, P, H, G, K]);
        if (O != null) {
            var X = o("interaction-tracing-metrics").InteractionTracingMetricsCore.get(O);
            X != null && X.completed == null && o("interaction-tracing-metrics").InteractionTracingMetricsCore.addFirstMarkerPoint(O, "HeroTrace_start", "AppTiming", (d || (d = r("performanceNow")))())
        }
        var Y = f(function() {
                var e = U.current;
                e != null && Q(e.interactionUUID, e.interactionDesc, N)
            }, [N, Q]),
            J = f(function(e, t, n) {
                var a = U.current;
                if (a != null && w.current !== a.interactionUUID) {
                    var i = v ? V.current : n;
                    i != null && P.unhold(i, i + "_" + H), r("HeroTracingCoreConfig").removeHoldOnParentContextOnNewInteraction && P.unhold(a.interactionUUID, a.interactionUUID + "_" + H), i !== a.interactionUUID ? o("HeroLogger").endHeroInteraction(a.interactionUUID, G, "ABORT", t) : i != null && o("interaction-tracing-metrics").InteractionTracingMetricsCore.addMetadata(i, "childInteractionAborted", 1), e !== null && a.interactionUUID === e.interactionUUID && o("HeroLogger").genHeroInteractionUUIDAndMarkStart(e.interactionUUID)
                }
                a != null && (T(z.current, a.interactionUUID, G), D(j.current, a.interactionUUID, G)), z.current = [], j.current = new Set, w.current = null, M.current && M.current(), M.current = null, U.current = e, V.current = n, e !== null && n != null && P.hold(n, G, "Sub Interaction:" + e.interactionDesc, n + "_" + H)
            }, [P, H, G]),
            Z = b(null);
        h(function() {
            return function() {
                var e = function() {
                    return J(null, "Unmount")
                };
                e()
            }
        }, [J]), y(function() {
            var e;
            if (!(r("HeroTracingCoreConfig").enableResetCompletedFix === !0 && O != null && ((e = o("interaction-tracing-metrics").InteractionTracingMetricsCore.get(O)) == null ? void 0 : e.completed) != null)) {
                var t = null;
                O != null && (t = {
                    interactionDesc: F,
                    interactionUUID: O
                }), J(t, "New Interaction", N), O != null && Q(O, F, N)
            }
        }, [F, O, N, J, Q]), y(function() {
            if (O != null) {
                var e = A.getCurrentState().hidden,
                    t = A.getCurrentState().backgrounded,
                    n = A.subscribeToChanges(function(n) {
                        var r = n.hidden,
                            a = n.backgrounded,
                            i = e,
                            l = t;
                        if (e = r, t = a, i !== r && r) J({
                            interactionDesc: F,
                            interactionUUID: O
                        }, "Hidden");
                        else if (i && !r || l && !a) {
                            var s = o("interaction-tracing-metrics").InteractionTracingMetricsCore.get(O);
                            s != null && s.completed == null && w.current === O && (w.current = null), Q(O, F, N)
                        }
                    });
                return O != null && Q(O, F, N),
                    function() {
                        return n.remove()
                    }
            }
        }, [A, O, F, J, Q, N]);
        var ee = C(function() {
                var e = {
                    consumeBootload: function(t) {
                        j.current.add(t)
                    },
                    hold: function(r, a, i, l, u) {
                        i === void 0 && (i = "Hold");
                        var t = l != null ? l : o("hero-tracing-placeholder").HeroPlaceholderUtils.getSimpleUUID(),
                            d = new(s || (s = n("Promise")))(function() {});
                        return (c || (c = o("PromiseAnnotate"))).setDisplayName(d, i), e.suspenseCallback(r, t, a, new Set([d]), u), e.registerPlaceholder(r, t, a), t
                    },
                    logHeroRender: function(t, n, r) {},
                    logMetadata: function(t, n, r) {
                        var e, o = r[r.length - 1],
                            a = (e = W.current[o]) != null ? e : Object.create(null);
                        n != null ? a[t] = n : delete a[t], W.current[o] = a
                    },
                    logPageletVC: function(t, n, r, a, i) {
                        var e = i[i.length - 1],
                            l = W.current[e],
                            s = l != null ? babelHelpers.extends({}, l) : void 0;
                        s && o("interaction-tracing-metrics").InteractionTracingMetricsCore.addMountPointMetadata(t, e, s), a != null && o("HeroLogger").measure(t, [].concat(i), "VCWithoutImage", "VCWithoutImage: " + i[i.length - 1], Math.min(n, a), a, s), r != null && (s = Object.assign(s != null ? s : babelHelpers.extends({}, null), $(q.current[e], r)), q.current[e] = {}, o("HeroLogger").measure(t, [].concat(i), "VC", "VC: " + i[i.length - 1], Math.min(n, r), r, s))
                    },
                    logReactCommit: function(t, n, o, a, i, l, s) {
                        if ((u || (u = r("HeroTracingCoreDependencies"))).UserTimingUtils == null || (u || (u = r("HeroTracingCoreDependencies"))).UserTimingUtils.measureReactCommit(n, i, a), w.current !== t && l) {
                            var e, c, d = s[s.length - 1],
                                m = (e = q.current[d]) != null ? e : Object.create(null),
                                p = (c = m[i]) != null ? c : Object.create(null);
                            p.commitDuration = a, m[i] = p, q.current[d] = m
                        }
                    },
                    logReactPostCommit: function(t, n, o, a, i, l, s) {
                        if ((u || (u = r("HeroTracingCoreDependencies"))).UserTimingUtils == null || (u || (u = r("HeroTracingCoreDependencies"))).UserTimingUtils.measureReactPostCommit(n, a), w.current !== t && l) {
                            var e, c, d = s[s.length - 1],
                                m = (e = q.current[d]) != null ? e : Object.create(null),
                                p = (c = m[i]) != null ? c : Object.create(null);
                            p.postCommitDuration = a, m[i] = p, q.current[d] = m
                        }
                    },
                    logReactRender: function(t, n, r, a, i, l, s, u, c) {
                        if (w.current !== t && (o("HeroLogger").measure(t, [].concat(c), "ReactRender", "ReactRender: " + n, a, i, {
                                actualDuration: l,
                                baseDuration: s,
                                phase: r
                            }), u)) {
                            var e, d, m = c[c.length - 1],
                                p = (e = q.current[m]) != null ? e : Object.create(null),
                                _ = (d = p[i]) != null ? d : Object.create(null);
                            _.actualDuration = l, _.baseDuration = s, p[i] = _, q.current[m] = p
                        }
                    },
                    pageletStack: P.pageletStack,
                    registerPlaceholder: function(t, n, r) {
                        var e = B.current[n];
                        if (M.current && M.current(), M.current = null, e != null) {
                            e.shouldHold = !0;
                            return
                        }
                        var o = new Set;
                        B.current[n] = {
                            pageletStack: r,
                            shouldHold: !0,
                            thenables: o
                        }, E(t, n, r, x(B.current[n]), t)
                    },
                    removePlaceholder: function(t, n) {
                        var e = B.current[n] != null;
                        if (e) {
                            var r = B.current[n];
                            delete B.current[n], Y(), I(t, n, r.pageletStack, x(r))
                        }
                    },
                    suspenseCallback: function(t, n, r, a, i) {
                        var e, l = B.current[n],
                            s = {
                                boundaryName: i,
                                pageletStack: r,
                                shouldHold: (e = l == null ? void 0 : l.shouldHold) != null ? e : !1,
                                thenables: a
                            };
                        B.current[n] = s;
                        var u = x(s);
                        l == null && E(t, n, r, u), a.forEach(function(e) {
                            if (!R.has(e)) {
                                var n;
                                R.add(e);
                                var a = (n = (c || (c = o("PromiseAnnotate"))).getDisplayName(e)) != null ? n : "Promise",
                                    i = o("hero-tracing-placeholder").HeroPlaceholderUtils.getSimpleUUID();
                                L(t, i, a), e.then(function() {
                                    k(t, i, r, a)
                                })
                            }
                        });
                        var d = x(l);
                        l != null && u !== d && (I(t, n, r, d), E(t, n, r, u))
                    },
                    unhold: function(n, r) {
                        e.removePlaceholder(n, r)
                    }
                };
                return e
            }, [P.pageletStack, Y]),
            te = C(function() {
                return {
                    consumeBootload: function(t) {
                        j.current.add(t)
                    },
                    retainQuery: function(t) {
                        z.current.push(t)
                    },
                    wrapPrepareQueryResource: function(t) {
                        return t()
                    }
                }
            }, []),
            ne = (i = _.pageletName) != null ? i : S,
            re = o("HeroTracingPlatformDependenciesType").getHeroInteractionHostInstanceProps(_);
        return p.jsx(o("hero-tracing-placeholder").HeroInteractionContext.Context.Provider, {
            value: ee,
            children: p.jsx(o("hero-tracing-placeholder").HeroInteractionIDContext.Provider, {
                value: O,
                children: p.jsx(o("hero-tracing-placeholder").HeroCurrentInteractionForLoggingContext.Provider, {
                    value: U,
                    children: p.jsx(r("RelayProfilerContext").Provider, {
                        value: te,
                        children: p.jsx(r("HeroPagelet.react"), {
                            isMutationRoot: !0,
                            name: ne,
                            observeTextMutation: _.observeTextMutation,
                            ref: m,
                            alwaysMarkMutationRootAsVisualChange: (l = _.alwaysMarkMutationRootAsVisualChange) != null ? l : r("HeroTracingCoreConfig").alwaysMarkMutationRootAsVisualChange,
                            children: function(t, n) {
                                return _.renderTrackedDOMElement ? p.jsxs(p.Fragment, {
                                    children: [_.renderTrackedDOMElement(t, _.children), p.jsx(n, {})]
                                }) : p.jsxs(r("HeroTracingPlatformDependencies").HostInstanceTrackableComponent, babelHelpers.extends({}, re, {
                                    ref: t,
                                    children: [p.jsx(n, {}), _.children]
                                }))
                            }
                        })
                    })
                })
            })
        })
    }
    N.displayName = N.name + " [from " + i.id + "]", N.displayName = "HeroInteraction", l.default = N
}), 98)