__d("PolarisCreationTypes", ["PolarisMediaHelpers", "keyMirror"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = r("keyMirror")({
            compose: null,
            crop: null,
            done: null,
            edit: null,
            editPostInfo: null,
            error: null,
            publish: null,
            select: null
        }),
        s = babelHelpers.extends({}, o("PolarisMediaHelpers").IMAGE_MIME_TYPES, o("PolarisMediaHelpers").VIDEO_MIME_TYPES);
    l.STEP = e, l.CREATION_MIME_TYPES = s
}), 98)