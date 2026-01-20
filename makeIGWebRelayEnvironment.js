__d("makeIGWebRelayEnvironment", ["CometRelayConfig.experimental", "CometRootInitServerFlag", "IGServerUrls", "RelayFBGCScheduler", "RelayFBHandlerProvider", "RelayFBOperationLoader", "RelayFBResponseCache", "RelayFBScheduler", "RelayModern", "RelayRuntime", "URI", "WebBloksVersioningID", "cometPrefetchVideoDashV2", "createIGRelayLoggerFn", "createRelayFBNetworkFetch", "createRelayFBSubscribeFunction", "createRelayIGNetwork", "getCrossOriginTransport", "igGetDataID", "igGetMissingFieldHandlers", "liveQueryFetch", "liveQueryFetchWithWWWInitial"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = new(e || (e = r("URI")))(o("IGServerUrls").API_WWW_INSTAGRAM + "/graphql/query"),
        u = new Set(["User"]),
        c = function(t, n) {
            return n.startsWith("XIGPolaris") || u.has(n) ? t.id : r("igGetDataID")(t, n)
        };

    function d(t) {
        var n = t.actorID,
            a = t.appID,
            i = t.configName,
            l = t.csrfToken,
            u = t.wrapObservableFn,
            d = r("createRelayFBNetworkFetch")({
                customHeaders: {
                    "X-CSRFToken": l,
                    "X-IG-App-ID": a
                },
                fetchTimeout: 1e3 * 60,
                graphURI: new(e || (e = r("URI")))("/api/graphql"),
                liveQueryFetchFn: r("liveQueryFetch"),
                liveQueryFetchWithWWWInitialFn: r("liveQueryFetchWithWWWInitial"),
                queryResponseCache: r("RelayFBResponseCache"),
                transportBuilder: r("getCrossOriginTransport").withCredentials,
                useXController: !0,
                wrapObservableFn: u
            }),
            m = r("createRelayFBNetworkFetch")({
                customHeaders: {
                    "X-BLOKS-VERSION-ID": o("WebBloksVersioningID").versioningID,
                    "X-CSRFToken": l,
                    "X-IG-App-ID": a
                },
                fetchTimeout: 1e3 * 60,
                graphURI: s,
                queryResponseCache: r("RelayFBResponseCache"),
                transportBuilder: r("getCrossOriginTransport").withCredentials,
                useXController: !0,
                wrapObservableFn: u
            }),
            p = r("createRelayFBSubscribeFunction")({
                queryResponseCache: r("RelayFBResponseCache")
            }),
            _ = {
                gcReleaseBufferSize: r("CometRelayConfig.experimental").gc_release_buffer_size,
                gcScheduler: r("RelayFBGCScheduler"),
                getDataID: c,
                operationLoader: r("RelayFBOperationLoader"),
                queryCacheExpirationTime: null,
                shouldRetainWithinTTL_EXPERIMENTAL: !1
            },
            f = {
                update: function(t, n) {
                    var e = t.get(n.dataID);
                    if (e != null) {
                        var r = e.getValue(n.handleKey),
                            o = e.getValue(n.fieldKey);
                        if (r == null) e.setValue(o, n.handleKey);
                        else if (r !== o && typeof r == "string" && typeof o == "string") {
                            var a = 1,
                                i = 2;
                            e.setValue(o, n.handleKey)
                        }
                        e.setValue(null, n.fieldKey)
                    }
                }
            };

        function g(e) {
            switch (e) {
                case "ig_stable_image_url_handle":
                    return f;
                default:
                    return r("RelayFBHandlerProvider")(e)
            }
        }
        var h = new(o("RelayRuntime")).Store(new(o("RelayRuntime")).RecordSource, _);
        return o("RelayModern").createEnvironment({
            actorID: n,
            configName: i,
            getDataID: c,
            handlerProvider: g,
            isServer: o("CometRootInitServerFlag").isServerEnvironment(),
            log: r("createIGRelayLoggerFn")(),
            missingFieldHandlers: r("igGetMissingFieldHandlers")(),
            network: r("createRelayIGNetwork")(d, m, p, r("cometPrefetchVideoDashV2")),
            operationLoader: r("RelayFBOperationLoader"),
            scheduler: r("RelayFBScheduler"),
            store: h
        })
    }
    l.default = d
}), 98)