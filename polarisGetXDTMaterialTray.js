__d("polarisGetXDTMaterialTray", [], (function(t, n, r, o, a, i) {
    "use strict";

    function e(e, t) {
        return e.getRoot().getLinkedRecord("xdt_api__v1__feed__reels_tray", {
            request_data: {
                is_following_feed: t
            }
        })
    }
    i.default = e
}), 66)