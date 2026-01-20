__d("PolarisAPIGetProfilePosts", ["PolarisInstapi", "asyncToGeneratorRuntime"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t) {
        var n = {};
        return e != null && (n.count = e), t != null && (n.max_id = t), n
    }

    function s(e, t, n) {
        return u.apply(this, arguments)
    }

    function u() {
        return u = n("asyncToGeneratorRuntime").asyncToGenerator(function*(t, n, r) {
            var a = yield o("PolarisInstapi").apiGet("/api/v1/feed/user/{user_id}/", {
                path: {
                    user_id: t
                },
                query: e(n, r)
            });
            return a.data
        }), u.apply(this, arguments)
    }
    l.getProfilePosts = s
}), 98)