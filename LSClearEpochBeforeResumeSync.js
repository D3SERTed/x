__d("LSClearEpochBeforeResumeSync", ["Promise", "ReQL"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e;

    function s(t) {
        return t.runInTransaction(function(t) {
            var r;
            return (r = o("ReQL")).toArrayAsync(r.mergeJoin(r.fromTableAscending(t.sync_groups), r.fromTableAscending(t.network_requests).getKeyRange(""))).then(function(r) {
                return (e || (e = n("Promise"))).all(r.map(function(e) {
                    var n = e[1];
                    return t.network_requests.put({
                        epochId: void 0,
                        failureCount: n.failureCount,
                        lastDelayedRequestTimestampMs: n.lastDelayedRequestTimestampMs,
                        lastSentTimestampMs: n.lastSentTimestampMs,
                        lastSyncRequestTimestampMs: n.lastSyncRequestTimestampMs,
                        networkTaskIdentifier: n.networkTaskIdentifier,
                        syncDatabaseId: n.syncDatabaseId,
                        taskQueueName: n.taskQueueName
                    })
                }))
            }).then(function() {
                return o("ReQL").toArrayAsync(o("ReQL").fromTableAscending(t.network_requests).filter(function(e) {
                    return e.taskQueueName !== ""
                })).then(function(r) {
                    return (e || (e = n("Promise"))).all(r.map(function(e) {
                        return t.network_requests.put({
                            epochId: void 0,
                            failureCount: e.failureCount,
                            lastDelayedRequestTimestampMs: e.lastDelayedRequestTimestampMs,
                            lastSentTimestampMs: e.lastSentTimestampMs,
                            lastSyncRequestTimestampMs: e.lastSyncRequestTimestampMs,
                            networkTaskIdentifier: e.networkTaskIdentifier,
                            syncDatabaseId: e.syncDatabaseId,
                            taskQueueName: e.taskQueueName
                        })
                    }))
                })
            })
        }, "readwrite", "ui", void 0, i.id + ":17").then(function() {
            return (e || (e = n("Promise"))).resolve()
        })
    }
    l.call = s
}), 98)