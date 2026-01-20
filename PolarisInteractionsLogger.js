__d("PolarisInteractionsLogger", ["PolarisDeviceOrMachineId", "PolarisLocales", "PolarisLogger", "PolarisMediaConstants", "PolarisPigeonLogger", "PolarisUA"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        switch (e) {
            case o("PolarisMediaConstants").MediaTypes.CAROUSEL_V2:
                return 8;
            case o("PolarisMediaConstants").MediaTypes.VIDEO:
                return 2;
            default:
                return 1
        }
    }

    function s(e) {
        switch (!0) {
            case e.isSidecar:
                return 8;
            case e.isVideo:
                return 2;
            default:
                return 1
        }
    }

    function u(e) {
        var t = e.commentAuthorId,
            n = e.commentId,
            a = e.containerModule,
            i = e.eventName,
            l = e.isCovered,
            s = e.mediaAuthorId,
            u = e.mediaId,
            c = e.mediaType,
            d = e.parentCommentAuthorID,
            m = e.parentCommentId,
            p = {
                a_pk: s,
                c_pk: n,
                ca_pk: t,
                container_module: a,
                device_model: o("PolarisUA").getBrowserString(),
                device_os: "Web",
                deviceid: o("PolarisDeviceOrMachineId").getDeviceOrMachineId(),
                isCovered: l,
                m_pk: u,
                m_t: c,
                parent_c_pk: m,
                parent_ca_pk: d,
                primary_locale: r("PolarisLocales").locale
            };
        o("PolarisLogger").logPigeonEvent(o("PolarisPigeonLogger").createEvent(i, o("PolarisLogger").getExtra(p)))
    }
    l.getInteractionsMediaTypeFromRelay = e, l.getMediaTypeFromPost = s, l.logInteractionAction = u
}), 98)