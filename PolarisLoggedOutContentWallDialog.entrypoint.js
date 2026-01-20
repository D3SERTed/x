__d("PolarisLoggedOutContentWallDialog.entrypoint", ["JSResourceForInteraction", "PolarisLoggedOutContentWallDialogQuery$Parameters"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        getPreloadProps: function(t) {
            var e = t.locationId,
                n = t.triggeringUserId;
            return {
                queries: {
                    queryRef: {
                        parameters: r("PolarisLoggedOutContentWallDialogQuery$Parameters"),
                        variables: {
                            id: n,
                            location_id: e != null ? e : "",
                            shared_entity_id: "",
                            shid: "",
                            skip_location: e == null,
                            skip_sharer: !0,
                            skip_user: n == null
                        }
                    }
                }
            }
        },
        root: r("JSResourceForInteraction")("PolarisLoggedOutContentWallDialog.react").__setRef("PolarisLoggedOutContentWallDialog.entrypoint")
    };
    l.default = e
}), 98)