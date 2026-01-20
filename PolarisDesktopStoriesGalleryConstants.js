__d("PolarisDesktopStoriesGalleryConstants", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = {
            preview: .4,
            viewer: 1
        },
        l = [e.preview, e.preview, e.preview, e.preview, e.viewer, e.preview, e.preview, e.preview, e.preview],
        s = l.slice(2, 7),
        u = .5,
        c = 1.5,
        d = 2,
        m = [{
            height: 1,
            previewCount: u,
            width: 1
        }, {
            height: 9,
            previewCount: c,
            width: 14
        }, {
            height: 9,
            previewCount: d,
            width: 16
        }],
        p = .96,
        _ = 9 / 16;
    i.STORY_GALLERY_ITEM_SCALES = e, i.GALLERY = l, i.VISIBLE_GALLERY = s, i.PREVIEW_COUNT_0_5_CROP = u, i.PREVIEW_COUNT_1_5_CROP = c, i.PREVIEW_COUNT_2_CROP = d, i.ASPECT_RATIOS = m, i.STORY_VIEWER_LARGE_HEIGHT_PCT = p, i.STORY_VIEWER_ASPECT_RATIO_W_H = _
}), 66)