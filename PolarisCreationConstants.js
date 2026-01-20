__d("PolarisCreationConstants", ["PolarisCreationTypes", "PolarisCreationV2State", "PolarisToastConstants"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = 2 * o("PolarisToastConstants").TOAST_ANIM_DURATION_S * 1e3,
        u = 0,
        c = {
            brightness: u,
            contrast: u,
            fade: u,
            saturation: u,
            temperature: u,
            vignette: u
        },
        d = "normal",
        m = 100,
        p = 10,
        _ = .009,
        f = 60,
        g = 3600,
        h = 1200,
        y = 60,
        C = 1,
        b = 1e9,
        v = 36e8,
        S = 5e3,
        R = new Set([(e = o("PolarisCreationTypes")).STEP.select, e.STEP.done, e.STEP.error, e.STEP.editPostInfo]),
        L = .01,
        E = 102,
        k = 70,
        I = 64,
        T = 10,
        D = 1,
        x = .01,
        $ = 1,
        P = {
            clamp: !0,
            friction: 20,
            mass: 1,
            precision: .9,
            tension: 210,
            velocity: 0
        },
        N = 1 / 1,
        M = 4 / 5,
        w = 9 / 16,
        A = 16 / 9,
        F = {
            clamp: !0,
            friction: 14,
            mass: 1,
            precision: .01,
            tension: 170,
            velocity: 0
        };
    l.TOAST_TIMEOUT = s, l.INIT_ADJUSTMENT_STRENGTH = u, l.INIT_ADJUSTMENT_PARAMS = c, l.INIT_FILTER_NAME = d, l.INIT_FILTER_STRENGTH = m, l.MAX_NUM_MEDIA = p, l.TOOL_ON_EPSILON_VALUE = _, l.MAX_VIDEO_LENGTH_S = f, l.MAX_VIDEO_LENGTH_DOVETAIL_S = g, l.MAX_VIDEO_LENGTH_REELS = h, l.MAX_VIDEO_LENGTH_GALLERY_S = y, l.MIN_VIDEO_LENGTH_S = C, l.MAX_FILE_SIZE = b, l.MAX_FILE_SIZE_DOVETAIL = v, l.MIN_FILE_SIZE = S, l.NON_WARNING_STEPS = R, l.DEFAULT_VIDEO_COVER_TIME = L, l.PREVIEW_TILE_HEIGHT = E, l.PREVIEW_TILE_WIDTH = k, l.VIDEO_TRIMMER_HEIGHT = I, l.VIDEO_TRIMMER_WIDTH = T, l.MIN_TRIM_LENGTH = D, l.VIDEO_TRIM_OFFSET = x, l.VIDEO_TRIM_BORDER_ADDITIONAL_PADDING = $, l.SLIDER_ANIMATION_CONFIG = P, l.SQUARE_CROP_RATIO = N, l.PORTRAIT_CROP_RATIO = M, l.PORTRAIT_DOVETAIL_CROP_RATIO = w, l.LANDSCAPE_CROP_RATIO = A, l.DEFAULT_SELECTED_CROP = o("PolarisCreationV2State").CropTypes.ORIGINAL, l.SQUARE_SELECTED_CROP = o("PolarisCreationV2State").CropTypes.SQUARE, l.PAN_AND_ZOOM_ANIMATION_CONFIG = F
}), 98)