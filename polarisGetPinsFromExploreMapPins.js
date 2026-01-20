__d("polarisGetPinsFromExploreMapPins", [], (function(t, n, r, o, a, i) {
    "use strict";

    function e(e) {
        var t, n;
        return {
            formattedMediaCount: e.formatted_media_count,
            hasStory: e.has_story,
            lat: (t = e.lat) != null ? t : 0,
            lng: (n = e.lng) != null ? n : 0,
            location: e.location,
            mediaCount: e.media_count,
            mediaID: e.media_id,
            pageInfo: e.page_info,
            pinType: e.pin_type,
            previewMedias: e.preview_medias,
            thumbnailURL: e.thumbnail_url
        }
    }
    i.default = e
}), 66)