__d("polarisGetSuggestedUserFromGraphSuggestedUser", ["polarisGetUserFromGraphUser"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        return babelHelpers.extends({}, r("polarisGetUserFromGraphUser")(e.user), {
            suggestionDescription: e.description
        })
    }
    l.default = e
}), 98)