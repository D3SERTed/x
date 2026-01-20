__d("WAMediaUtils", ["WACryptoDependencies", "WADirectPath", "WALongInt", "WAMediaEntryData.pb", "WAProgressiveJpegGetScanLengths", "WAResultOrError", "WAServerMediaType", "WATimeUtils", "decodeProtobuf", "encodeProtobuf", "err"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["$$unknownFieldCount", "directPath", "objectId"],
        s = ["serverMediaType", "mediaKey", "mediaKeyTimestamp", "uploadToken", "downloadableThumbnail", "progressiveJpegDetails", "size", "lastDownloadAttemptTimestamp", "sidecar", "directPath", "objectId"];

    function u() {
        var e = new Uint8Array(32);
        return o("WACryptoDependencies").getCrypto().getRandomValues(e), e.buffer
    }

    function c(e) {
        return e
    }

    function d() {
        return u()
    }

    function m(e) {
        return e
    }

    function p(e) {
        return e
    }

    function _(e) {
        return e
    }

    function f(e) {
        return e
    }

    function g(e, t) {
        var n = o("decodeProtobuf").decodeProtobuf(o("WAMediaEntryData.pb").MediaEntrySpec, t),
            r = n.fileSha256,
            a = n.mediaKey,
            i = n.fileEncSha256,
            l = n.directPath,
            s = n.mediaKeyTimestamp,
            u = n.sidecar,
            c = n.objectId,
            d = n.fbid,
            m = n.serverMediaType,
            _ = n.downloadableThumbnail,
            f = n.filename,
            g = n.progressiveJpegDetails,
            h = n.size,
            y = o("WADirectPath").validateDirectPath(l);
        return {
            fileSha256: r,
            mediaKey: a,
            fileEncSha256: i,
            directPath: y.success ? y.value : null,
            mediaKeyTimestamp: o("WALongInt").maybeNumberOrThrowIfTooLarge(s),
            sidecar: u && u,
            objectId: c,
            fbid: d,
            downloadableThumbnail: _ == null ? void 0 : {
                directPath: _.directPath,
                fileEncSha256: _.fileEncSha256,
                fileSha256: _.fileSha256,
                mediaKey: _.mediaKey,
                mediaKeyTimestamp: o("WALongInt").maybeNumberOrThrowIfTooLarge(_.mediaKeyTimestamp),
                objectId: _.objectId
            },
            serverMediaType: m,
            filename: f,
            progressiveJpegDetails: g && L(g),
            size: h == null ? void 0 : o("WALongInt").numberOrThrowIfTooLarge(h)
        }
    }

    function h(e) {
        var t = e.fileSha256,
            n = e.fileEncSha256,
            r = e.mediaKey,
            a = e.directPath,
            i = e.mediaKeyTimestamp,
            l = e.serverMediaType,
            s = e.objectId,
            u = e.fbid,
            c = e.downloadableThumbnail,
            d = e.filename,
            m = e.progressiveJpegDetails,
            p = e.size,
            _ = o("encodeProtobuf").encodeProtobuf(o("WAMediaEntryData.pb").MediaEntrySpec, {
                fileSha256: t,
                fileEncSha256: n,
                mediaKey: r,
                directPath: a,
                mediaKeyTimestamp: i,
                serverMediaType: l,
                objectId: s,
                fbid: u,
                downloadableThumbnail: c,
                filename: d,
                progressiveJpegDetails: m,
                size: p
            });
        return _.readByteArrayView()
    }

    function y(e) {
        return o("encodeProtobuf").encodeProtobuf(o("WAMediaEntryData.pb").MediaEntrySpec, e).readByteArrayView()
    }

    function C(e, t) {
        return o("encodeProtobuf").encodeProtobuf(o("WAMediaEntryData.pb").MediaEntrySpec, babelHelpers.extends({}, e, {
            directPath: t
        })).readByteArrayView()
    }

    function b(e, t) {
        return o("encodeProtobuf").encodeProtobuf(o("WAMediaEntryData.pb").MediaEntrySpec, babelHelpers.extends({}, e, {
            downloadableThumbnail: babelHelpers.extends({}, e.downloadableThumbnail, {
                directPath: t
            })
        })).readByteArrayView()
    }

    function v(e, t) {
        var n = babelHelpers.extends({}, e, {
            fbid: t
        });
        return o("encodeProtobuf").encodeProtobuf(o("WAMediaEntryData.pb").MediaEntrySpec, n).readByteArrayView()
    }

    function S(e, t) {
        var n = babelHelpers.extends({}, e, {
            objectId: t
        });
        return o("encodeProtobuf").encodeProtobuf(o("WAMediaEntryData.pb").MediaEntrySpec, n).readByteArrayView()
    }

    function R(t) {
        if (t == null) return null;
        var n = t.$$unknownFieldCount,
            r = t.directPath,
            a = t.objectId,
            i = babelHelpers.objectWithoutPropertiesLoose(t, e),
            l = o("WADirectPath").validateDirectPath(r);
        return babelHelpers.extends({}, i, {
            directPath: l.success ? l.value : null,
            objectId: a,
            mediaKey: t.mediaKey && t.mediaKey,
            mediaKeyTimestamp: t.mediaKeyTimestamp == null ? null : o("WATimeUtils").castToUnixTime(o("WALongInt").numberOrThrowIfTooLarge(t.mediaKeyTimestamp))
        })
    }

    function L(e) {
        return e == null || e.scanLengths == null || e.sidecar == null ? null : {
            sidecar: e.sidecar,
            scanLengths: e.scanLengths.map(function(e) {
                return o("WAProgressiveJpegGetScanLengths").asProgressiveJpegScanLength(o("WALongInt").numberOrThrowIfTooLarge(e))
            })
        }
    }

    function E(e) {
        var t = o("decodeProtobuf").decodeProtobuf(o("WAMediaEntryData.pb").MediaEntrySpec, e),
            n = t.serverMediaType,
            r = t.mediaKey,
            a = t.mediaKeyTimestamp,
            i = t.uploadToken,
            l = t.downloadableThumbnail,
            u = t.progressiveJpegDetails,
            d = t.size,
            p = t.lastDownloadAttemptTimestamp,
            _ = t.sidecar,
            f = t.directPath,
            g = t.objectId,
            h = babelHelpers.objectWithoutPropertiesLoose(t, s),
            y = null;
        u != null && u.scanLengths != null && u.sidecar != null && (y = {
            sidecar: u.sidecar,
            scanLengths: u.scanLengths.map(function(e) {
                return o("WAProgressiveJpegGetScanLengths").asProgressiveJpegScanLength(o("WALongInt").numberOrThrowIfTooLarge(e))
            })
        });
        var C = o("WADirectPath").validateDirectPath(f);
        return babelHelpers.extends({}, h, {
            objectId: g,
            directPath: C.success ? C.value : void 0,
            sidecar: _,
            serverMediaType: n == null ? null : o("WAServerMediaType").castToServerMediaType(n),
            mediaKey: r && r,
            mediaKeyTimestamp: a == null ? null : o("WATimeUtils").castToUnixTime(o("WALongInt").numberOrThrowIfTooLarge(a)),
            uploadToken: i && i,
            progressiveJpegDetails: y,
            downloadableThumbnail: l && R(l),
            size: o("WALongInt").maybeNumberOrThrowIfTooLarge(d),
            lastDownloadAttemptTimestamp: p == null ? null : o("WATimeUtils").castToUnixTime(o("WALongInt").numberOrThrowIfTooLarge(p))
        })
    }

    function k(e) {
        var t = e.directPath,
            n = e.fileEncSha256,
            r = e.fileSha256,
            a = e.mediaKey,
            i = e.serverMediaType;
        return a == null ? o("WAResultOrError").makeError("media-entry-invalid-media-key") : t == null ? o("WAResultOrError").makeError("media-entry-invalid-direct-path") : n == null ? o("WAResultOrError").makeError("media-entry-invalid-file-enc-sha256") : r == null ? o("WAResultOrError").makeError("media-entry-invalid-file-sha256") : i == null ? o("WAResultOrError").makeError("media-entry-invalid-server-media-type") : o("WAResultOrError").makeResult(babelHelpers.extends({}, e, {
            directPath: t,
            fileEncSha256: n,
            fileSha256: r,
            mediaKey: a,
            serverMediaType: i
        }))
    }

    function I(e) {
        var t = e.directPath,
            n = e.fileEncSha256,
            r = e.fileSha256,
            a = e.mediaKey,
            i = [];
        return a == null ? i.push("media-entry-invalid-media-key") : t == null ? i.push("media-entry-invalid-direct-path") : n == null ? i.push("media-entry-invalid-file-enc-sha256") : r == null && i.push("media-entry-invalid-file-sha256"), a != null && t != null && n != null && r != null ? o("WAResultOrError").makeResult(babelHelpers.extends({}, e, {
            directPath: t,
            fileEncSha256: n,
            fileSha256: r,
            mediaKey: a
        })) : o("WAResultOrError").makeError(i)
    }

    function T(e) {
        var t = "image/jpeg";
        switch (e) {
            case "image":
                t = "image/jpeg";
                break;
            case "ptt":
                t = "audio/wav";
                break;
            case "video":
                t = "video/mp4";
                break;
            case "gif":
                t = "image/gif";
                break;
            case "sticker":
                t = "image/webp";
                break;
            case "preview":
                t = "image/jpeg";
                break;
            case "document":
                t = "application/octet-stream";
                break;
            case "xma-image":
                t = "image/jpeg";
                break;
            default:
                throw r("err")("Unsupported server media type: " + e)
        }
        return t
    }
    var D = function() {
        return "TransformStream" in self
    };
    l.createMediaKey = u, l.castToMediaKey = c, l.createUploadToken = d, l.castToUploadToken = m, l.castToStreamingSidecar = p, l.stringToDeliveryObjectId = _, l.stringToBackupEntFbid = f, l.mediaEntryDataToRawData = g, l.rawDataToMediaEntry = h, l.encodeMediaEntryForUpload = y, l.encodeMediaEntryWithUpdatedPath = C, l.encodeMediaEntryDownloadableThumbnailWithUpdatedPath = b, l.encodeMediaEntryWithUpdatedFbid = v, l.encodeMediaEntryWithUpdatedObjectId = S, l.convertMediaDownloadableThumbnailToDownloadableThumbnail = R, l.decodeMediaEntryData = E, l.validateDecodedMediaEntryForDownload = k, l.validateDownloadableThumbnailForDownload = I, l.getMimeTypeFromServerMediaType = T, l.isTransformStreamSupported = D
}), 98)