__d("RelayAPIConfig", ["RelayAPIConfigDefaults", "URI"], (function(t, n, r, o, a, i) {
    "use strict";
    var e, l = babelHelpers.extends({}, n("RelayAPIConfigDefaults"), {
        graphURI: new(e || (e = n("URI")))(n("RelayAPIConfigDefaults").graphURI),
        graphBatchURI: n("RelayAPIConfigDefaults").graphBatchURI == null ? null : new(e || (e = n("URI")))(n("RelayAPIConfigDefaults").graphBatchURI),
        subscriptionTopicURI: n("RelayAPIConfigDefaults").subscriptionTopicURI == null ? null : new(e || (e = n("URI")))(n("RelayAPIConfigDefaults").subscriptionTopicURI),
        DO_NOT_USE_setActorID: function(t) {
            l.actorID = t
        },
        setCSRFToken: function(t) {
            var e;
            (e = l.graphBatchURI) == null || e.setQueryData({
                fb_dtsg: t
            }), l.graphURI.setQueryData({
                fb_dtsg: t
            })
        },
        setAPIVersion: function(t) {
            var e;
            (e = l.graphBatchURI) == null || e.setPath("/" + t + "/graphqlbatch"), l.graphURI.setPath("/" + t + "/graphql")
        },
        setSandbox: function(t) {
            var e, n = t === "prod" ? "graph" : "graph." + t;
            (e = l.graphBatchURI) == null || e.setSubdomain(n), l.graphURI.setSubdomain(n)
        },
        setWithCredentials: function(t) {
            l.withCredentials = t
        }
    });
    a.exports = l
}), null)