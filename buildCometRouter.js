__d("buildCometRouter", ["fbt", "Bootloader", "ClientConsistency", "CometClientConsistency", "CometHeroLogging", "CometHistoryManager", "CometNavigationTracing", "CometNavigationTracingQPLEvents", "CometRouterLogEventUtils", "CometRouterMemoryUtils", "CometTimeSpentNavigation", "CometVisitationManager", "ConstUriUtils", "CurrentUser", "ExecutionEnvironment", "FBLogger", "MWChatInteraction", "Promise", "RouterViewTypes", "SiteData", "absoluteToRelative", "asyncToGeneratorRuntime", "buildCometErrorRoute", "buildCometRouter.shared", "buildCometRouterDispatcher", "cometRouterAdjustExtraConfigForRoute", "cometRouterBuildEnvironmentProviderFromRoute", "cometRouterBuildErrorRouteState", "cometRouterBuildInitialRouterState", "cometRouterCleanURLSearchParameters", "cometRouterConstants", "cometRouterCreatePersistentParamsManager", "cometRouterIsNavigationRefresh", "cometRouterLogger", "cometRouterNavigateOnWindow", "cometRouterPrefetchRouteDefinition", "cometRouterPrefetchRouteQueries", "cometRouterPreloadEntrypoint", "cometRouterPreloadRouteCode", "cometRouterReducer", "cometRouterSelectNavigation", "cometRouterSetOriginalReferrerWithNavigationTypeAndInteraction", "cometRouterSubdomainUtils", "cometRouterUnloadHookUtils", "cr:11053", "cr:20394", "currentCometRouterInstance", "extractTimeSpentFromCometRoute", "getErrorSafe", "getInstanceIdentifierFromRoute", "getTopMostRoute", "getTopMostRouteInfo", "gkx", "isCometRouterUrl", "makeCometRouteEntryPointContainer", "normalizeCometRouterUrl", "performRouteConsistencyPingback", "performance", "performanceNow", "persistentQueryParams", "promiseDone", "react", "returnDispatcherWithLogging", "setTimeout", "uuidv4"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u, c, d, m, p = (m || (m = o("react"))).startTransition;

    function _(e) {
        var t;
        if ((e == null ? void 0 : e.type) !== "valid_route") return !0;
        var n = (t = e == null ? void 0 : e.isNavigationEligibleForForcedRefresh) != null ? t : !0;
        return n
    }

    function f(e, t) {
        var n, r;
        if ((e == null ? void 0 : e.type) !== "valid_route") return !0;
        var o = (n = e == null || (r = e.navigationForcedRefreshIndividualReasonEligibility) == null ? void 0 : r[t]) != null ? n : !0;
        return o
    }
    var g = [];

    function h(t, a) {
        var i = t.defaultTransparentPushViewTarget,
            l = t.disableTimeSpentLogging,
            m = t.initialActorID,
            h = t.initialBackgroundRoute,
            y = t.initialBackgroundTimeSpentMetadata,
            C = t.initialLoadTraceId,
            b = t.initialRootRoute,
            v = t.initialTimeSpentMetadata,
            S = t.makeCometRouteContainer,
            R = S === void 0 ? r("makeCometRouteEntryPointContainer") : S,
            L = t.pushViewStackLimit,
            E = t.cometRouterConstantsOverride,
            k = t.disableReactTransition,
            I = k === void 0 ? !1 : k,
            T = t.disableQPLLogging,
            D = T === void 0 ? !1 : T,
            x = t.navigationQPLEvent,
            $ = t.persistentParameters,
            P = $ === void 0 ? [] : $,
            N = t.preloadEntrypoint,
            M = N === void 0 ? r("cometRouterPreloadEntrypoint") : N,
            w = t.relayEnvironmentFactory,
            A = t.scrollRestorationBehavior,
            F = A === void 0 ? "manual" : A,
            O = t.uiComponents,
            B = t.VCConfigOverride,
            W = t.siteCleanQueryParams,
            q = t.hooks,
            U = t.warnUsageOutsideOfComet,
            V = U === void 0 ? !0 : U,
            H = {},
            G = {},
            z = r("cometRouterCreatePersistentParamsManager")([].concat(r("persistentQueryParams"), P)),
            j = null,
            K = null,
            Q = null,
            X = null,
            Y = 0,
            J = null,
            Z = null,
            ee = new Set,
            te = babelHelpers.extends({}, r("cometRouterConstants"), E),
            ne = x != null ? x : r("CometNavigationTracingQPLEvents").navigation,
            re = o("buildCometRouter.shared").buildCometRouterShared(m != null ? m : r("CurrentUser").getID(), {
                hasNoMemoryConcern: r("CometRouterMemoryUtils").hasNoMemoryConcern,
                updateAndInformMaintainedTabs: n("cr:20394") == null ? void 0 : n("cr:20394").updateAndInformMaintainedTabs
            }, I),
            oe = re.routerStatusManager,
            ae = re.maintainedStateManager,
            ie = re.defaultContext,
            le = null,
            se = !1,
            ue = function() {
                return o("buildCometRouter.shared").getCurrentRouterState(j)
            },
            ce = re.setMaintainedState;

        function de(e, t) {
            re.setCurrentRouterState(e, {
                currentRouterState: j,
                debugUtils: {
                    setTabKeyToRouteKeyMap: n("cr:20394") == null ? void 0 : n("cr:20394").setTabKeyToRouteKeyMap,
                    updateInfo: n("cr:20394") == null ? void 0 : n("cr:20394").updateInfo
                },
                getRouteKey: function() {
                    var e, t, n = (u || (u = r("ExecutionEnvironment"))).canUseDOM ? (e = Z) == null ? void 0 : e.getState() : null;
                    return (t = n == null ? void 0 : n.key) != null ? t : te.INIT_ROUTE_KEY
                },
                keyToRouteStateMap: H,
                preventMaintain: t,
                setMaintainedState: ce,
                updateCurrentRouterState: function(t, n) {
                    j = t, K = n
                }
            })
        }

        function me() {
            return (u || (u = r("ExecutionEnvironment"))).canUseDOM ? pe : null
        }

        function pe() {
            var e;
            J = null;
            var t = (u || (u = r("ExecutionEnvironment"))).canUseDOM ? (e = Z) == null ? void 0 : e.getState() : null,
                n = t == null ? void 0 : t.key;
            if (n == null || !H[n]) {
                xe.withContext({
                    from: o("buildCometRouter.shared").getDispatchedFrom(ue)
                }).go(window.location.pathname + window.location.search + window.location.hash, {
                    navigationType: "popstate",
                    replace: !0
                });
                return
            }
            oe.startNavigation();
            var i = H[n],
                l = r("cometRouterSetOriginalReferrerWithNavigationTypeAndInteraction")(r("getTopMostRoute")(ue()), i, "popstate"),
                s = l,
                c = s.pushViewStack;
            if (c != null && ee.has(c[c.length - 1].key)) return Ee();
            if (G[n]) {
                var m = G[n];
                l = babelHelpers.extends({}, l, {
                    focusReturnRef: m
                })
            }
            var p = r("getTopMostRoute")(l),
                _ = r("getTopMostRouteInfo")(l),
                f = function() {
                    var e = function(t) {
                        ae.isMaintained(o("buildCometRouter.shared").getMaintainKey(p)) && (t == null || t.addMetadata("maintained", "true")), j && j.pushViewStack && (l.pushViewStack == null || j.pushViewStack.length > l.pushViewStack.length) && (t == null || t.addMetadata("closed_push_view", 1));
                        var e = r("getInstanceIdentifierFromRoute")(p);
                        if (e != null && (t == null || t.setInstanceIdentifier(e)), t == null || t.addMetadata("navigation_event", "onPopState"), t == null || t.addMetadata("navigation_source", "popState"), _e(l, null, t, !1, null), n !== te.INIT_ROUTE_KEY && _.skipNotifyServer !== !0) {
                            var i, s = _ == null || (i = _.referrer) == null ? void 0 : i.actorID;
                            r("performRouteConsistencyPingback")(p.url, p, s, function() {
                                return n !== K
                            }, function(e) {
                                xe.withContext({
                                    from: o("buildCometRouter.shared").getDispatchedFrom(ue)
                                }).go(e.url, {
                                    navigationType: "popstate",
                                    replace: !0,
                                    target: "self"
                                })
                            }, a, O == null ? void 0 : O.ErrorRoot)
                        }
                    };
                    if (D) e(null);
                    else {
                        var t;
                        o("CometNavigationTracing").traceNavigation(p.url, p, (d || (d = r("performanceNow")))(), e, (t = _.navigationInteractionID) != null ? t : void 0, ne, B)
                    }
                };
            if (K != null) {
                var g = o("cometRouterUnloadHookUtils").runUnloadHooks(ue(), i);
                if (g != null && le != null) {
                    var h = function() {
                        var e;
                        (e = Z) == null || e.pushState([{
                            key: K != null ? K : " No route key"
                        }, null, Q], !1)
                    };
                    return Se(g, h, f)
                }
            }
            f()
        }

        function _e(e, t, a, i, s, u) {
            u === void 0 && (u = !1), re.loadingDone(e, {
                onAfterStateUpdate: function(t) {
                    if (a == null || a.addMarkerPoint("RouterState_Updated", "AppTiming", (d || (d = r("performanceNow")))()), l !== !0) {
                        o("CometVisitationManager").updateFromRouterState(t);
                        var e = r("getTopMostRoute")(t),
                            i = r("getTopMostRouteInfo")(t);
                        r("CometTimeSpentNavigation").changePath(r("extractTimeSpentFromCometRoute")(e), i.productAttribution, i.timeSpentMetaData), n("cr:11053") != null && n("cr:11053").logNavigation(e)
                    }
                },
                onBeforeStateUpdate: function() {
                    X && (X.cancel(), X = null)
                },
                setCurrentRouterState: de
            }, t, i, s, u)
        }

        function fe(e) {
            return r("cometRouterPrefetchRouteDefinition")(e, a, O == null ? void 0 : O.ErrorRoot)
        }

        function ge(e, t, n) {
            var o = babelHelpers.extends({}, ie, n);
            return r("cometRouterPreloadRouteCode")(e, t, o, ue(), a, O == null ? void 0 : O.ErrorRoot)
        }

        function he(e, t, n, i) {
            t === void 0 && (t = {
                navigationType: "navigation",
                replace: !1
            }), i === void 0 && (i = {});
            var l = babelHelpers.extends({}, ie, i);
            return X = r("cometRouterPrefetchRouteQueries")(e, t, l, ue, a, M, w, O == null ? void 0 : O.ErrorRoot, R, n, function(e) {
                return ae.getMaintainableWithKey(o("buildCometRouter.shared").getMaintainKey(e))
            }), X
        }

        function ye(e, t, n, r) {
            return Ce.apply(this, arguments)
        }

        function Ce() {
            return Ce = n("asyncToGeneratorRuntime").asyncToGenerator(function*(t, a, i, l) {
                i === void 0 && (i = Object.freeze({}));
                var s = babelHelpers.extends({}, ie, l),
                    u = r("normalizeCometRouterUrl")(t);
                yield new(e || (e = n("Promise")))(function(e) {
                    var t = function(t) {
                        i.traceApi != null || D ? t(i.traceApi) : o("CometNavigationTracing").traceNavigation(u, a, i.eventTimestamp, t, void 0, ne, B)
                    };
                    t(function(t) {
                        e(be(u, a, i, s, t))
                    })
                })
            }), Ce.apply(this, arguments)
        }

        function be(e, t, n, r, o) {
            return ve.apply(this, arguments)
        }

        function ve() {
            return ve = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e, t, n, l, s) {
                var u, c = o("ConstUriUtils").getUri(e);
                if (c != null && c.getPath() === "/undefined" && r("FBLogger")("comet_infra").mustfix("/undefined was passed a url to the Comet Router. Please make sure you're building a URL using RouteBuilders", "comet_infra"), !r("isCometRouterUrl")(e)) {
                    r("FBLogger")("comet_infra").addToCategoryKey("non_comet_route_url").debug("Cannot use Comet Router to navigate to a non-router URL");
                    return
                }
                if (se) {
                    s == null || s.cancelTrace("dropped", !0);
                    return
                }
                var m = q == null || q.onBeforeNavigation == null ? void 0 : q.onBeforeNavigation(e);
                if ((m == null ? void 0 : m.handled) === !0) {
                    s == null || s.cancelTrace("dropped", !0);
                    return
                }
                var g = re.prepareNavigationContext(e, n, l, {
                        getCurrentRouterState: ue
                    }),
                    h = g.dispatchedFrom,
                    y = g.navigationKey,
                    C = g.previousRouterState,
                    b = g.url,
                    v = r("cometRouterAdjustExtraConfigForRoute")(b, l, g.extras, C),
                    S = t != null ? t : a.getRoute(b),
                    E = te.RELOAD_RESOURCE_THRESHOLD >= 0 && Date.now() - te.RESOURCE_LOAD_EPOCH > te.RELOAD_RESOURCE_THRESHOLD,
                    k = (u = S == null ? void 0 : S.navigatonForcedRefreshNavigationCountThreshold) != null ? u : te.NAVIGATION_COUNT_THRESHOLD,
                    T = k >= 0 && Y >= k,
                    x = null,
                    $ = _(S),
                    P = te.REFRESH_ON_CLIENT_CONSISTENCY ? r("ClientConsistency").getPendingRefresh() : null;
                if ($ ? P != null ? f(S, P) && (x = P, r("CometClientConsistency").logRefreshOnNav(x)) : T ? x = "navigation_limit" : E && (x = "session_time_limit") : x = null, x != null && r("SiteData").push_phase === "TS" && !f(S, x) && (x = null), x != null) {
                    if (s == null || s.setTracePolicy(S == null ? void 0 : S.tracePolicy), (S == null ? void 0 : S.type) === "valid_route") {
                        var N = S.canonicalRouteName;
                        N != null && (s == null || s.addMetadata("canonical_route", N))
                    }
                    return s == null || s.cancelTrace("refresh:" + x, !0), r("cometRouterNavigateOnWindow")(z.getUrlWithPersistentParams(b), x, v.replace)
                }
                var A = v.force,
                    F = v.linkRef,
                    B = v.navigationType,
                    U = v.onNavigate_DEPRECATED_FIXME,
                    V = v.onNavigationTransitioning,
                    j = v.onTransitionOptimistic,
                    X = v.passthroughProps,
                    J = v.previousActorID,
                    ne = v.productAttributionUpdateProps,
                    ie = v.replace,
                    ce = ie === void 0 ? !1 : ie,
                    de = v.skipNotifyServer,
                    me = de === void 0 ? !1 : de,
                    pe = v.target,
                    fe = v.traceParams,
                    ge = {
                        key: y
                    };

                function he(e, t, n) {
                    var a = z.getUrlWithPersistentParams(e),
                        i = "",
                        l = o("ConstUriUtils").getUri(a);
                    if (l != null) {
                        var s = r("cometRouterCleanURLSearchParameters")(l, t, W);
                        i = s != null ? s.toString() : ""
                    }
                    if (n) {
                        var u;
                        (u = Z) == null || u.replaceState([ge, null, i], !1)
                    } else {
                        var c;
                        (c = Z) == null || c.pushState([ge, null, i], !1)
                    }
                    Q = a
                }
                if (F != null && K != null && (G[K] = F), H[y] = C, s == null || s.addMetadata("comet_env", r("SiteData").comet_env), s == null || s.addMarkerPoint("RouterState_FetchRouteStart", "AppTiming", (d || (d = r("performanceNow")))()), (S == null ? void 0 : S.type) === "valid_route") s == null || s.addMarkerPoint("RouterState_FetchRouteEnd", "AppTiming", (d || (d = r("performanceNow")))()), Le(S, e), !me && Re(S);
                else {
                    s == null || s.addMetadata("unfetched_rd", 1);
                    var ye = oe.fetchingRoute();
                    try {
                        var Ce, be = yield a.fetchForNavigation(e, J, (Ce = r("getTopMostRoute")(C)) == null ? void 0 : Ce.tracePolicy, O == null ? void 0 : O.ErrorRoot);
                        s == null || s.addMarkerPoint("RouterState_FetchRouteEnd", "AppTiming", (d || (d = r("performanceNow")))());
                        var ve = be.route;
                        ye.canceled ? U && U(!1) : ve.type !== "valid_route" ? (s == null || s.cancelTrace("invalid_route", !0), r("cometRouterNavigateOnWindow")(ve.url, "unmatched", ce), oe.resetRouterStatus(), U && U(!0)) : (Le(ve, e, !1, be.initialTimeSpentMetaData, be.backgroundInitialTimeSpentMetaData), Re(ve))
                    } catch (t) {
                        ye.canceled ? U && U(!1) : Le(r("buildCometErrorRoute")(e, O == null ? void 0 : O.ErrorRoot), e), r("FBLogger")("comet_infra").catching(r("getErrorSafe")(t)).mustfix("An error occured fetching a comet route for url: %s", e)
                    }
                }

                function Re(t) {
                    r("performRouteConsistencyPingback")(e, t, J, function() {
                        return y !== K
                    }, function(t) {
                        return Le(t, e, !0)
                    }, a, O == null ? void 0 : O.ErrorRoot)
                }

                function Le(e, t, n, u, c) {
                    var d, m, f, g, b;
                    n === void 0 && (n = !1), o("cometRouterSubdomainUtils").checkSubdomainMismatch(e);
                    var S = r("getInstanceIdentifierFromRoute")(e);
                    S != null && (s == null || s.setInstanceIdentifier(S)), s == null || s.setTracePolicy(e.tracePolicy);
                    var E = r("cometRouterSelectNavigation")(e, pe, h, ue(), a, i),
                        k = E.target,
                        T = k.route,
                        x = k.view,
                        $ = (d = E.modal) != null ? d : {},
                        P = $.route,
                        N = $.view,
                        F = c != null ? c : u,
                        W = c != null ? u : null,
                        q = (m = M(E, F != null ? F : null, W != null ? W : null, w, v, function(e) {
                            return ae.getMaintainableWithKey(o("buildCometRouter.shared").getMaintainKey(e))
                        }, ue, R)) != null ? m : {},
                        H = q.mainEntryPointContainer,
                        G = q.mainTimeSpentMetaData,
                        z = q.modalEntryPointContainer,
                        K = q.modalTimeSpentMetaData;
                    ((f = x == null ? void 0 : x.allResources) != null ? f : []).concat((g = N == null ? void 0 : N.allResources) != null ? g : []).forEach(function(e) {
                        return e.preload()
                    }), r("Bootloader").forceFlush();
                    var Q = r("cometRouterIsNavigationRefresh")(P != null ? P : T, ue());
                    Q && (s == null || s.addMetadata("refresh", 1)), ae.isMaintained(o("buildCometRouter.shared").getMaintainKey(T)) && (s == null || s.addMetadata("maintained", "true")), T.params.thread_key != null && s != null && o("MWChatInteraction").set(String(T.params.thread_key), s.getTraceId()), T.params.folder_id != null && T.params.thread_key == null && (s == null || s.addMetadata("is_community", !0));
                    var J = o("buildCometRouter.shared").buildRouteInfoExtras(T, G, P, K, E, l, {
                            entryPointContainer: H,
                            getCurrentRouterState: ue,
                            maintainedStateManager: ae,
                            modalEntryPointContainer: z,
                            navigationInteractionID: D === !0 ? void 0 : r("CometHeroLogging").genHeroInteractionUUIDAndMarkStart(s == null ? void 0 : s.getTraceId()),
                            navigationType: B,
                            passthroughProps: X,
                            previousRouterState: C,
                            skipNotifyServer: me
                        }),
                        Z = J.mainRouteInfoExtras,
                        te = J.modalRouteInfoExtras,
                        re, oe = e.canonicalUrl != null && e.canonicalUrl !== "" ? e.canonicalUrl : (b = e.url) != null ? b : t;
                    try {
                        if (re = r("cometRouterReducer")(y, C, {
                                __type: E.action,
                                payload: {
                                    dispatchedFrom: h,
                                    productAttributionUpdateProps: ne,
                                    pushViewStackLimit: L,
                                    routeInfoExtras: Z,
                                    to: T,
                                    wasHistoryReplaced: ce || n
                                }
                            }, ee), P != null && te != null) {
                            var ie = E.action === "loadTab" ? "rootView" : E.action === "loadHosted" ? "hostedView" : "pushView";
                            re = r("cometRouterReducer")(y, re, {
                                __type: "addPushView",
                                payload: {
                                    dispatchedFrom: ie,
                                    productAttributionUpdateProps: ne,
                                    pushViewStackLimit: L,
                                    routeInfoExtras: te,
                                    to: P,
                                    wasHistoryReplaced: !1
                                }
                            }, ee)
                        }
                    } catch (e) {
                        r("FBLogger")("comet_infra").catching(r("getErrorSafe")(e)).mustfix("Error determining router state, redirecting to Comet Error page"), re = r("cometRouterBuildErrorRouteState")(C, y, oe, te != null ? te : Z, h, O == null ? void 0 : O.ErrorRoot)
                    }
                    var se = o("RouterViewTypes").actionToViewType[E.action];
                    if (s == null || s.addMetadata("view_type", se), se === "hosted") {
                        var de;
                        s == null || s.addMetadata("host_route", (de = re.main.route.tracePolicy) != null ? de : "")
                    }
                    E.action === "addPushView" && re.pushViewStack != null && (s == null || s.addMetadata("push_view_count", re.pushViewStack.length));
                    for (var ge in fe) s == null || s.addMetadata(ge, fe[ge]);
                    var ye = function() {
                            var t = e.canonicalRouteName;
                            t != null && (s == null || s.addMetadata("canonical_route", t)), pe !== "self" && _(e) && (Y++, r("CometRouterMemoryUtils").logNavigationCount(Y)), he(oe, e.stripParams, ce || n), _e(re, U, s, !0, V, v == null ? void 0 : v.preventMaintain)
                        },
                        Ce = o("cometRouterUnloadHookUtils").runUnloadHooks(ue(), re, A);
                    if (A !== !0 && Ce != null && le != null) {
                        var be = function() {
                                U && U(!1)
                            },
                            ve = function() {
                                var e = function() {
                                    j && j(), ye()
                                };
                                I ? e() : p(function() {
                                    e()
                                })
                            };
                        return s == null || s.addMetadata("onbeforeunload_dialog_triggered", 1), s == null || s.cancelTrace("dropped", !0), Se(Ce, be, ve)
                    }
                    ye()
                }
            }), ve.apply(this, arguments)
        }

        function Se(e, t, n) {
            if (le == null) {
                r("FBLogger")("comet_infra").warn("No onBeforeUnload Listener but ran onBeforeUnload hooks");
                return
            }
            se = !0;
            var o = !1,
                a = function(t) {
                    return function() {
                        t(), o = !0, se = !1
                    }
                },
                i = a(t),
                l = a(n),
                u = function(t, n) {
                    return function() {
                        if (t(i, l), !o) throw n(), r("FBLogger")("comet_infra").mustfixThrow("onBeforeUnload configuration has an action that does NOT call either stayOnThisPage or leaveThisPage")
                    }
                },
                c = e.bodyText,
                d = e.onClose,
                m = e.primaryAction,
                p = e.primaryButtonLabel,
                _ = e.secondaryAction,
                f = e.secondaryButtonLabel,
                g = e.title,
                h = e.warnMessage,
                y = _ != null ? u(_, t) : i;
            return le(p != null ? p : s._( /*BTDS*/ "Leave Page"), m != null ? u(m, n) : l, f != null ? f : s._( /*BTDS*/ "Stay on Page"), y, g != null ? g : s._( /*BTDS*/ "Leave page?"), c != null ? c : h, d != null ? u(d, t) : y)
        }

        function Re(e) {
            window.requestAnimationFrame(function() {
                window.requestAnimationFrame(function() {
                    if (J !== null && J === e) {
                        var t = ue(),
                            n = t.hosted,
                            o = t.main,
                            a = t.pushViewStack,
                            i = null;
                        a != null && a.length > 1 ? i = a[a.length - 2].route.url : n != null ? i = n.route.url : i = o.route.url, r("cometRouterNavigateOnWindow")(i, "history_back_failed")
                    }
                })
            })
        }

        function Le(e) {
            if (e < 0) {
                var t;
                J = r("uuidv4")(), (t = Z) == null || t.go(e);
                var n = function() {
                    return Re(J)
                };
                r("setTimeout")(n, te.POP_STATE_TIMEOUT)
            } else {
                var o;
                (o = Z) == null || o.go(e)
            }
        }

        function Ee() {
            Le(-1)
        }

        function ke() {
            o("buildCometRouter.shared").popPushView(ue, function(e, t) {
                return xe.goTo(e, t)
            }, {
                getCurrentRouteStep: function() {
                    var e, t;
                    return (e = (t = Z) == null ? void 0 : t.getCurrentRouteStep()) != null ? e : 0
                },
                go: Le
            })
        }

        function Ie(e) {
            return le = e, {
                cancel: function() {
                    le === e && (le = null)
                }
            }
        }

        function Te(e) {
            var t;
            if (r("cometRouterLogger").log({
                    eventName: o("CometRouterLogEventUtils").CometRouterLoggingEvent.INIT_ROUTER_START
                }), x == null && !D && r("FBLogger")("comet_infra", "qpl_initial_load_undefined").info("No %s QPL event set for trace policy '%s'. Falling back to default.", "NAVIGATION", b.tracePolicy), !r("gkx")("20935") && V === !0 && r("FBLogger")("comet_infra").addToCategoryKey("runtime_site_is_not_comet_in_router").mustfix("CometRouter should only be used in Comet! Using it in Blue may cause unexpected behavior."), (u || (u = r("ExecutionEnvironment"))).canUseDOM) {
                var i = "",
                    l = o("ConstUriUtils").getUri(window.location.href);
                if (l != null) {
                    var s = r("cometRouterCleanURLSearchParameters")(l, e.stripParams, W);
                    s != null && (z.setPersistentParams(s), i = s.toString())
                }
                Z = o("CometHistoryManager").createHistoryManager({
                    scrollRestorationBehavior: F
                }, [{
                    key: te.INIT_ROUTE_KEY
                }, null, i], me()), n("cr:20394") == null || n("cr:20394").registerHistoryManager(Z), window.addEventListener("beforeunload", o("cometRouterUnloadHookUtils").createOnBeforeUnloadEventHandler(ue)), r("promiseDone")(a.fetchRoute(e.url, O == null ? void 0 : O.ErrorRoot).then(function(e) {
                    e.onNavigationCallback && e.onNavigationCallback(e)
                }))
            }
            var d = typeof(c || (c = r("performance"))).getEntriesByType == "function" ? (c || (c = r("performance"))).getEntriesByType("navigation")[0] : null,
                p = (d == null ? void 0 : d.type) === "reload" || ((t = (c || (c = r("performance"))).navigation) == null ? void 0 : t.type) === "reload" ? "reload" : "initial",
                _ = {
                    getEnvironmentProviderForRoute: function(t) {
                        return r("cometRouterBuildEnvironmentProviderFromRoute")(t, m, w)
                    },
                    makeCometRouteContainer: R
                };
            de(r("cometRouterBuildInitialRouterState")(h != null ? h : b, C, h != null ? y : v, h != null ? b : null, h != null ? v : null, _, (u || (u = r("ExecutionEnvironment"))).canUseDOM ? document.referrer : null, p, (u || (u = r("ExecutionEnvironment"))).canUseDOM ? te.INIT_ROUTE_KEY : "initial_ssr", D)), n("cr:20394") == null || n("cr:20394").setAllMaps(H), r("cometRouterLogger").log({
                eventName: o("CometRouterLogEventUtils").CometRouterLoggingEvent.INIT_ROUTER_END,
                routerState: ue()
            })
        }
        var De = re.createRouterDispatcher({
                go: ye,
                goBack: Ee,
                popPushView: ke,
                prefetchRouteDefinition: fe,
                prefetchRouteQueries: he,
                preloadRouteCode: ge
            }),
            xe = r("returnDispatcherWithLogging")(new(o("buildCometRouterDispatcher")).Dispatcher(De), ue);
        n("cr:20394") == null || n("cr:20394").registerDispatcher(xe);
        var $e = window.location.href,
            Pe = $e != null && $e !== "" ? r("absoluteToRelative")($e) : b.url,
            Ne = babelHelpers.extends({}, b, {
                url: Pe
            });
        Te(Ne);
        var Me = {
            dispatcher: xe,
            getCurrentRouterState: ue,
            getCurrentRouterStatus: re.routerStatusManager.getCurrentStatus,
            getMaintainedRouteState: ae.getMaintainedState,
            listen: re.addListener,
            markNavigationAsCommitted_INTERNAL_ONLY: re.markNavigationAsCommitted,
            setUnloadListener: Ie,
            store: a
        };
        return g.length === 0 && o("currentCometRouterInstance").register(Me), g.push(Me), Me
    }
    h._instances = g;
    var y = h;
    l.default = y
}), 226)