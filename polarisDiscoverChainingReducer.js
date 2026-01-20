__d("polarisDiscoverChainingReducer", ["invariant", "FBLogger", "PolarisPaginationUtils", "nullthrows", "uuidv4", "vulture"], (function(t, n, r, o, a, i, l, s) {
    "use strict";

    function e() {
        return {
            fetchFailed: !1,
            orderedPosts: [],
            pagination: void 0,
            token: r("uuidv4")()
        }
    }

    function u(e) {
        var t = e.__typename,
            n = e.id;
        switch (t || s(0, 51347), t) {
            case "GraphImage":
            case "GraphSidecar":
            case "GraphVideo":
                return r("vulture")("h9KYFTjRgfckmUBm5_e4sqPJXBw="), {
                    postId: r("nullthrows")(n),
                    type: t
                };
            default:
                return r("vulture")("PTF3FqIRDK6rs_2eV5GIdXf7ZiQ="), r("FBLogger")("ig_web").mustfix("invalid gql item type: %s", String(t)), null
        }
    }

    function c(t, n) {
        switch (t === void 0 && (t = e()), n.type) {
            case "DISCOVER_CHAINING_POSTS_LOADED":
                return r("vulture")("h_6Qkor6i_yWPwrJRttBjZufkF0="), {
                    fetchFailed: !1,
                    orderedPosts: t.orderedPosts.concat(n.posts.map(u).filter(Boolean)),
                    pagination: o("PolarisPaginationUtils").reduceFetchResult(t.pagination, n.fetch, n.posts, n.pageInfo),
                    token: t.token
                };
            case "DISCOVER_CHAINING_REFRESH":
                return r("vulture")("sCYamIgUxX6gNYQVmbI_xX-v3gs="), e();
            case "DISCOVER_CHAINING_POSTS_LOAD_FAILED":
                return r("vulture")("DG_7PLRgzn3ehu8L12M2Lkyx3k4="), t.orderedPosts.length === 0 ? babelHelpers.extends({}, e(), {
                    fetchFailed: !0
                }) : babelHelpers.extends({}, t, {
                    fetchFailed: !0,
                    pagination: o("PolarisPaginationUtils").reduceFetchResult(t.pagination, n.fetch)
                });
            default:
                return t
        }
    }
    l.getNewEmptyState = e, l.discoverChainingReducer = c
}), 98)