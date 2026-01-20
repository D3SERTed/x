__d("RelayFBEnvironmentDefinitions", ["RelayFBConsoleLog", "RelayFBEnvironmentActorID", "RelayFBGCScheduler", "RelayFBHandlerProvider", "RelayFBOperationLoader", "RelayFBScheduler", "RelayFieldLogger", "createRelayFBNetwork", "createRelayFBNetworkFetch", "createRelayFBSubscribeFunction", "getRelayFBMissingFieldHandlers", "liveQueryFetchWithWWWInitialWrapper", "relay-runtime", "relayFBGetDataID"], (function(t, n, r, o, a, i) {
    "use strict";
    var e = ["actorID", "handlerProvider", "log", "missingFieldHandlers", "operationLoader", "store", "relayFieldLogger", "scheduler", "getDataID"],
        l = ["networkConfig"],
        s, u = n("RelayFBEnvironmentActorID").getActorID,
        c = (s = n("relay-runtime")).Environment,
        d = s.QueryResponseCache,
        m = s.RecordSource,
        p = s.Store;

    function _(t) {
        var r, o, a = t.actorID,
            i = t.handlerProvider,
            s = i === void 0 ? n("RelayFBHandlerProvider") : i,
            u = t.log,
            _ = u === void 0 ? (r = t.log) != null ? r : n("RelayFBConsoleLog") : u,
            f = t.missingFieldHandlers,
            g = f === void 0 ? n("getRelayFBMissingFieldHandlers")() : f,
            h = t.operationLoader,
            y = h === void 0 ? n("RelayFBOperationLoader") : h,
            C = t.store,
            b = C === void 0 ? new p(new m, {
                gcReleaseBufferSize: 10,
                gcScheduler: n("RelayFBGCScheduler"),
                getDataID: (o = t.getDataID) != null ? o : n("relayFBGetDataID"),
                log: _,
                operationLoader: n("RelayFBOperationLoader"),
                queryCacheExpirationTime: 300 * 1e3
            }) : C,
            v = t.relayFieldLogger,
            S = v === void 0 ? n("RelayFieldLogger").create() : v,
            R = t.scheduler,
            L = R === void 0 ? n("RelayFBScheduler") : R,
            E = t.getDataID,
            k = E === void 0 ? n("relayFBGetDataID") : E,
            I = babelHelpers.objectWithoutPropertiesLoose(t, e),
            T = {
                actorID: a
            };
        if (I.network) return new c(babelHelpers.extends({}, I, {
            getDataID: k,
            handlerProvider: s,
            log: _,
            missingFieldHandlers: g,
            operationLoader: y,
            options: T,
            relayFieldLogger: S,
            scheduler: L,
            store: b
        }));
        var D, x, $ = I.networkConfig,
            P = babelHelpers.objectWithoutPropertiesLoose(I, l),
            N = (D = $ == null ? void 0 : $.queryResponseCache) != null ? D : new d({
                size: 10,
                ttl: 300 * 1e3
            }),
            M = (x = $ == null ? void 0 : $.liveQueryFetchWithWWWInitialFn) != null ? x : n("liveQueryFetchWithWWWInitialWrapper"),
            w = n("createRelayFBNetwork")(n("createRelayFBNetworkFetch")(babelHelpers.extends({}, $, {
                actorID: a,
                liveQueryFetchWithWWWInitialFn: M,
                queryResponseCache: N
            })), n("createRelayFBSubscribeFunction")({
                actorID: a,
                queryResponseCache: N
            }));
        return new c(babelHelpers.extends({}, P, {
            getDataID: k,
            handlerProvider: s,
            log: _,
            missingFieldHandlers: g,
            network: w,
            operationLoader: y,
            options: T,
            relayFieldLogger: S,
            scheduler: L,
            store: b
        }))
    }

    function f(e) {
        var t = new Map;
        return {
            commitLocalUpdateForEachEnvironment: function(n) {
                var e = function() {
                    var e = r[1];
                    e.commitUpdate(function(t) {
                        n(u(e), e, t)
                    })
                };
                for (var r of t) e()
            },
            getForActorID: function(r, o) {
                var n = r + (o != null ? o : ""),
                    a = t.get(n);
                return a || (a = _(e(r, o)), t.set(n, a)), a
            }
        }
    }
    a.exports = {
        createEnvironment: _,
        createEnvironmentFactory: f
    }
}), null)