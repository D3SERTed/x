__d("PolarisLoggedOutDynamicDialog.entrypoint", ["JSResourceForInteraction", "PolarisLoggedOutDynamicDialogQuery$Parameters"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        getPreloadProps: function(t) {
            var e = t.locationId,
                n = t.triggeringUserId;
            return {
                queries: {
                    queryRef: {
                        parameters: r("PolarisLoggedOutDynamicDialogQuery$Parameters"),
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
        root: r("JSResourceForInteraction")("PolarisLoggedOutDynamicDialog.react").__setRef("PolarisLoggedOutDynamicDialog.entrypoint")
    };
    l.default = e
}), 98)