__d("sdk.GamingServices", ["sdk.api", "sdk.ui"], function(e, t, n, r, o, a, i) {
    function e(e) {
        n("sdk.ui")({
            display: "touch",
            method: "gaming_friendfinder"
        }, e)
    }

    function t(e, t, r, o) {
        n("sdk.api")("me/photos", "POST", {
            caption: t,
            url: e
        }, function(e) {
            if (r === !1 || !e || e.error) o !== null && o(e);
            else {
                var t = e.id;
                n("sdk.ui")({
                    display: "touch",
                    method: "gaming_media_library",
                    media_id: t
                }, function(t) {
                    o !== null && o(e)
                })
            }
        })
    }
    r = {
        friendFinder: e,
        uploadImageToMediaLibrary: t
    }, o = r, i.default = o
}, 98)