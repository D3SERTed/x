__d("polarisLikedByListReducer", ["PolarisLikedByListState", "nullthrows"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {};

    function s(t, n) {
        t === void 0 && (t = e);
        var a = n;
        switch (a.type) {
            case "LIKED_BY_LIST_NATIVE_REQUEST_UPDATED": {
                var i, l, s = (i = t[a.mediaId]) != null ? i : o("PolarisLikedByListState").EMPTY_LISTS;
                return babelHelpers.extends({}, t, (l = {}, l[a.mediaId] = {
                    searchInput: s.searchInput,
                    userIds: a.users.map(function(e) {
                        return r("nullthrows")(e.id)
                    })
                }, l))
            }
            default:
                return t
        }
    }
    l.INITIAL_STATE = e, l.likedByListReducer = s
}), 98)