__d("polarisGetPaginationInfoFromPageInfo", [], (function(t, n, r, o, a, i) {
    "use strict";

    function e(e) {
        return {
            endCursor: e.end_cursor != null && e.end_cursor !== "" && e.end_cursor !== "0" ? e.end_cursor : null,
            hasNextPage: e.has_next_page,
            hasPreviousPage: void 0,
            startCursor: null
        }
    }
    i.default = e
}), 66)