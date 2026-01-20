__d("WebrtcSdpSerializers", ["ThriftTypes", "WebrtcEnumsTypes"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e;

    function s() {
        return {}
    }

    function u() {
        return {
            msid: "stream_label"
        }
    }

    function c() {
        return {
            id: ""
        }
    }

    function d() {
        return {
            bwtype: "",
            bw: 0
        }
    }

    function m() {
        return {
            numAudioChannels: 1
        }
    }

    function p() {
        return {
            id: 1,
            extensionAttributes: []
        }
    }

    function _() {
        return {}
    }

    function f() {
        return {
            componentId: 1,
            transport: o("WebrtcEnumsTypes").IceCandidateTransport.cast(0),
            generation: 0
        }
    }

    function g() {
        return {
            port: 1,
            protocol: o("WebrtcEnumsTypes").MediaProtocol.cast(0),
            sendRecvMode: o("WebrtcEnumsTypes").SendRecvMode.cast(1),
            hasRtcpMux: !0
        }
    }

    function h() {
        return {
            supportsMsid: !0
        }
    }

    function y() {
        return {}
    }

    function C(t, n) {
        if (n.writeStructBegin("SsrcGroup"), t.semantics != null && (n.writeFieldBegin({
                fname: "semantics",
                ftype: (e || (e = r("ThriftTypes"))).STRING,
                fid: 1
            }), n.writeString(t.semantics), n.writeFieldEnd()), t.ssrcIds != null) {
            n.writeFieldBegin({
                fname: "ssrcIds",
                ftype: (e || (e = r("ThriftTypes"))).LIST,
                fid: 2
            }), n.writeListBegin({
                etype: e.I32,
                size: t.ssrcIds.length
            });
            for (var o of t.ssrcIds) n.writeI32(o);
            n.writeListEnd(), n.writeFieldEnd()
        }
        n.writeFieldStop(), n.writeStructEnd()
    }

    function b(t, n) {
        if (n.writeStructBegin("SsrcObject"), t.ssrcId != null && (n.writeFieldBegin({
                fname: "ssrcId",
                ftype: (e || (e = r("ThriftTypes"))).I32,
                fid: 1
            }), n.writeI32(t.ssrcId), n.writeFieldEnd()), t.cname != null && (n.writeFieldBegin({
                fname: "cname",
                ftype: (e || (e = r("ThriftTypes"))).STRING,
                fid: 2
            }), n.writeString(t.cname), n.writeFieldEnd()), n.writeFieldBegin({
                fname: "msid",
                ftype: (e || (e = r("ThriftTypes"))).STRING,
                fid: 3
            }), t.msid != null) n.writeString(t.msid);
        else {
            var o = "stream_label";
            n.writeString(o)
        }
        n.writeFieldEnd(), t.msidAppData != null && (n.writeFieldBegin({
            fname: "msidAppData",
            ftype: (e || (e = r("ThriftTypes"))).STRING,
            fid: 4
        }), n.writeString(t.msidAppData), n.writeFieldEnd()), n.writeFieldStop(), n.writeStructEnd()
    }

    function v(t, n) {
        if (n.writeStructBegin("RtcpFbVal"), n.writeFieldBegin({
                fname: "id",
                ftype: (e || (e = r("ThriftTypes"))).STRING,
                fid: 1
            }), t.id != null) n.writeString(t.id);
        else {
            var o = "";
            n.writeString(o)
        }
        n.writeFieldEnd(), t.param != null && (n.writeFieldBegin({
            fname: "param",
            ftype: (e || (e = r("ThriftTypes"))).STRING,
            fid: 2
        }), n.writeString(t.param), n.writeFieldEnd()), n.writeFieldStop(), n.writeStructEnd()
    }

    function S(t, n) {
        if (n.writeStructBegin("Bandwidth"), n.writeFieldBegin({
                fname: "bwtype",
                ftype: (e || (e = r("ThriftTypes"))).STRING,
                fid: 1
            }), t.bwtype != null) n.writeString(t.bwtype);
        else {
            var o = "";
            n.writeString(o)
        }
        if (n.writeFieldEnd(), n.writeFieldBegin({
                fname: "bw",
                ftype: e.I32,
                fid: 2
            }), t.bw != null) n.writeI32(t.bw);
        else {
            var a = 0;
            n.writeI32(a)
        }
        n.writeFieldEnd(), n.writeFieldStop(), n.writeStructEnd()
    }

    function R(t, n) {
        if (n.writeStructBegin("CodecDescription"), t.payloadType != null && (n.writeFieldBegin({
                fname: "payloadType",
                ftype: (e || (e = r("ThriftTypes"))).BYTE,
                fid: 1
            }), n.writeByte(t.payloadType), n.writeFieldEnd()), t.encodingName != null) {
            var o;
            n.writeFieldBegin({
                fname: "encodingName",
                ftype: (e || (e = r("ThriftTypes"))).I32,
                fid: 2
            }), n.writeI32((o = t.encodingName) != null ? o : 0), n.writeFieldEnd()
        }
        if (t.clockRateKhz != null && (n.writeFieldBegin({
                fname: "clockRateKhz",
                ftype: (e || (e = r("ThriftTypes"))).BYTE,
                fid: 3
            }), n.writeByte(t.clockRateKhz), n.writeFieldEnd()), n.writeFieldBegin({
                fname: "numAudioChannels",
                ftype: (e || (e = r("ThriftTypes"))).BYTE,
                fid: 4
            }), t.numAudioChannels != null) n.writeByte(t.numAudioChannels);
        else {
            var a = 1;
            n.writeByte(a)
        }
        if (n.writeFieldEnd(), t.fmtParameters != null) {
            n.writeFieldBegin({
                fname: "fmtParameters",
                ftype: (e || (e = r("ThriftTypes"))).MAP,
                fid: 5
            }), n.writeMapBegin({
                ktype: e.I32,
                vtype: e.STRING,
                size: Object.keys(t.fmtParameters).length
            });
            for (var i of Object.entries(t.fmtParameters)) {
                var l, s = i[0],
                    u = i[1];
                n.writeI32((l = Number(s)) != null ? l : 0), n.writeString(u)
            }
            n.writeMapEnd(), n.writeFieldEnd()
        }
        if (t.enabledOptions != null) {
            n.writeFieldBegin({
                fname: "enabledOptions",
                ftype: (e || (e = r("ThriftTypes"))).SET,
                fid: 6
            }), n.writeSetBegin({
                etype: e.I32,
                size: t.enabledOptions.size
            });
            for (var c of t.enabledOptions) n.writeI32(c != null ? c : 0);
            n.writeSetEnd(), n.writeFieldEnd()
        }
        if (t.rtcpFbParameters != null) {
            n.writeFieldBegin({
                fname: "rtcpFbParameters",
                ftype: (e || (e = r("ThriftTypes"))).MAP,
                fid: 7
            }), n.writeMapBegin({
                ktype: e.STRING,
                vtype: e.STRING,
                size: Object.keys(t.rtcpFbParameters).length
            });
            for (var d of Object.entries(t.rtcpFbParameters)) {
                var m = d[0],
                    p = d[1];
                n.writeString(m), n.writeString(p)
            }
            n.writeMapEnd(), n.writeFieldEnd()
        }
        if (t.rtcpFbParamList != null) {
            n.writeFieldBegin({
                fname: "rtcpFbParamList",
                ftype: (e || (e = r("ThriftTypes"))).LIST,
                fid: 10
            }), n.writeListBegin({
                etype: e.STRUCT,
                size: t.rtcpFbParamList.length
            });
            for (var _ of t.rtcpFbParamList) v(_, n);
            n.writeListEnd(), n.writeFieldEnd()
        }
        t.videoWidth != null && (n.writeFieldBegin({
            fname: "videoWidth",
            ftype: (e || (e = r("ThriftTypes"))).I32,
            fid: 8
        }), n.writeI32(t.videoWidth), n.writeFieldEnd()), t.videoHeight != null && (n.writeFieldBegin({
            fname: "videoHeight",
            ftype: (e || (e = r("ThriftTypes"))).I32,
            fid: 9
        }), n.writeI32(t.videoHeight), n.writeFieldEnd()), n.writeFieldStop(), n.writeStructEnd()
    }

    function L(t, n) {
        if (n.writeStructBegin("Extmap"), n.writeFieldBegin({
                fname: "id",
                ftype: (e || (e = r("ThriftTypes"))).I32,
                fid: 1
            }), t.id != null) n.writeI32(t.id);
        else {
            var o = 1;
            n.writeI32(o)
        }
        if (n.writeFieldEnd(), t.uri != null) {
            var a;
            n.writeFieldBegin({
                fname: "uri",
                ftype: (e || (e = r("ThriftTypes"))).I32,
                fid: 2
            }), n.writeI32((a = t.uri) != null ? a : 0), n.writeFieldEnd()
        }
        if (n.writeFieldBegin({
                fname: "extensionAttributes",
                ftype: e.LIST,
                fid: 3
            }), t.extensionAttributes != null) {
            n.writeListBegin({
                etype: (e || (e = r("ThriftTypes"))).I32,
                size: t.extensionAttributes.length
            });
            for (var i of t.extensionAttributes) n.writeI32(i != null ? i : 0);
            n.writeListEnd()
        } else {
            var l = [];
            n.writeListBegin({
                etype: (e || (e = r("ThriftTypes"))).I32,
                size: l.length
            });
            for (var s of l) n.writeI32(s != null ? s : 0);
            n.writeListEnd()
        }
        n.writeFieldEnd(), n.writeFieldStop(), n.writeStructEnd()
    }

    function E(t, n) {
        if (n.writeStructBegin("CryptoParam"), t.tag != null && (n.writeFieldBegin({
                fname: "tag",
                ftype: (e || (e = r("ThriftTypes"))).I32,
                fid: 1
            }), n.writeI32(t.tag), n.writeFieldEnd()), t.suite != null) {
            var o;
            n.writeFieldBegin({
                fname: "suite",
                ftype: (e || (e = r("ThriftTypes"))).I32,
                fid: 2
            }), n.writeI32((o = t.suite) != null ? o : 0), n.writeFieldEnd()
        }
        t.keyParams != null && (n.writeFieldBegin({
            fname: "keyParams",
            ftype: (e || (e = r("ThriftTypes"))).STRING,
            fid: 3
        }), n.writeString(t.keyParams), n.writeFieldEnd()), n.writeFieldStop(), n.writeStructEnd()
    }

    function k(t, n) {
        if (n.writeStructBegin("IceCandidateSdp"), t.foundation != null && (n.writeFieldBegin({
                fname: "foundation",
                ftype: (e || (e = r("ThriftTypes"))).STRING,
                fid: 1
            }), n.writeString(t.foundation), n.writeFieldEnd()), n.writeFieldBegin({
                fname: "componentId",
                ftype: (e || (e = r("ThriftTypes"))).BYTE,
                fid: 2
            }), t.componentId != null) n.writeByte(t.componentId);
        else {
            var a = 1;
            n.writeByte(a)
        }
        if (n.writeFieldEnd(), n.writeFieldBegin({
                fname: "transport",
                ftype: e.I32,
                fid: 3
            }), t.transport != null) {
            var i;
            n.writeI32((i = t.transport) != null ? i : 0)
        } else {
            var l = o("WebrtcEnumsTypes").IceCandidateTransport.cast(0);
            n.writeI32(l != null ? l : 0)
        }
        if (n.writeFieldEnd(), t.priority != null && (n.writeFieldBegin({
                fname: "priority",
                ftype: (e || (e = r("ThriftTypes"))).I32,
                fid: 4
            }), n.writeI32(t.priority), n.writeFieldEnd()), t.address != null && (n.writeFieldBegin({
                fname: "address",
                ftype: (e || (e = r("ThriftTypes"))).STRING,
                fid: 5
            }), n.writeString(t.address), n.writeFieldEnd()), t.port != null && (n.writeFieldBegin({
                fname: "port",
                ftype: (e || (e = r("ThriftTypes"))).I32,
                fid: 6
            }), n.writeI32(t.port), n.writeFieldEnd()), t.protocolType != null) {
            var s;
            n.writeFieldBegin({
                fname: "protocolType",
                ftype: (e || (e = r("ThriftTypes"))).I32,
                fid: 7
            }), n.writeI32((s = t.protocolType) != null ? s : 0), n.writeFieldEnd()
        }
        if (t.relatedAddress != null && (n.writeFieldBegin({
                fname: "relatedAddress",
                ftype: (e || (e = r("ThriftTypes"))).STRING,
                fid: 8
            }), n.writeString(t.relatedAddress), n.writeFieldEnd()), t.relatedPort != null && (n.writeFieldBegin({
                fname: "relatedPort",
                ftype: (e || (e = r("ThriftTypes"))).I32,
                fid: 9
            }), n.writeI32(t.relatedPort), n.writeFieldEnd()), t.username != null && (n.writeFieldBegin({
                fname: "username",
                ftype: (e || (e = r("ThriftTypes"))).STRING,
                fid: 10
            }), n.writeString(t.username), n.writeFieldEnd()), t.password != null && (n.writeFieldBegin({
                fname: "password",
                ftype: (e || (e = r("ThriftTypes"))).STRING,
                fid: 11
            }), n.writeString(t.password), n.writeFieldEnd()), n.writeFieldBegin({
                fname: "generation",
                ftype: e.I32,
                fid: 12
            }), t.generation != null) n.writeI32(t.generation);
        else {
            var u = 0;
            n.writeI32(u)
        }
        if (n.writeFieldEnd(), t.tcptype != null) {
            var c;
            n.writeFieldBegin({
                fname: "tcptype",
                ftype: (e || (e = r("ThriftTypes"))).I32,
                fid: 13
            }), n.writeI32((c = t.tcptype) != null ? c : 0), n.writeFieldEnd()
        }
        t.networkId != null && (n.writeFieldBegin({
            fname: "networkId",
            ftype: (e || (e = r("ThriftTypes"))).I16,
            fid: 14
        }), n.writeI16(t.networkId), n.writeFieldEnd()), t.networkCost != null && (n.writeFieldBegin({
            fname: "networkCost",
            ftype: (e || (e = r("ThriftTypes"))).I16,
            fid: 15
        }), n.writeI16(t.networkCost), n.writeFieldEnd()), n.writeFieldStop(), n.writeStructEnd()
    }

    function I(t, n) {
        if (n.writeStructBegin("MediaDescription"), t.mediaType != null) {
            var a;
            n.writeFieldBegin({
                fname: "mediaType",
                ftype: (e || (e = r("ThriftTypes"))).I32,
                fid: 1
            }), n.writeI32((a = t.mediaType) != null ? a : 0), n.writeFieldEnd()
        }
        if (n.writeFieldBegin({
                fname: "port",
                ftype: (e || (e = r("ThriftTypes"))).I32,
                fid: 2
            }), t.port != null) n.writeI32(t.port);
        else {
            var i = 1;
            n.writeI32(i)
        }
        if (n.writeFieldEnd(), n.writeFieldBegin({
                fname: "protocol",
                ftype: e.I32,
                fid: 3
            }), t.protocol != null) {
            var l;
            n.writeI32((l = t.protocol) != null ? l : 0)
        } else {
            var s = o("WebrtcEnumsTypes").MediaProtocol.cast(0);
            n.writeI32(s != null ? s : 0)
        }
        if (n.writeFieldEnd(), t.fmt != null && (n.writeFieldBegin({
                fname: "fmt",
                ftype: (e || (e = r("ThriftTypes"))).STRING,
                fid: 22
            }), n.writeString(t.fmt), n.writeFieldEnd()), t.mediaIceUserFrag != null && (n.writeFieldBegin({
                fname: "mediaIceUserFrag",
                ftype: (e || (e = r("ThriftTypes"))).STRING,
                fid: 4
            }), n.writeString(t.mediaIceUserFrag), n.writeFieldEnd()), t.mediaIcePassword != null && (n.writeFieldBegin({
                fname: "mediaIcePassword",
                ftype: (e || (e = r("ThriftTypes"))).STRING,
                fid: 5
            }), n.writeString(t.mediaIcePassword), n.writeFieldEnd()), t.mediaIceOptions != null) {
            n.writeFieldBegin({
                fname: "mediaIceOptions",
                ftype: (e || (e = r("ThriftTypes"))).LIST,
                fid: 6
            }), n.writeListBegin({
                etype: e.STRING,
                size: t.mediaIceOptions.length
            });
            for (var u of t.mediaIceOptions) n.writeString(u);
            n.writeListEnd(), n.writeFieldEnd()
        }
        if (t.mediaSslFingerprintHash != null && (n.writeFieldBegin({
                fname: "mediaSslFingerprintHash",
                ftype: (e || (e = r("ThriftTypes"))).STRING,
                fid: 7
            }), n.writeString(t.mediaSslFingerprintHash), n.writeFieldEnd()), t.mediaSslFingerprintDigest != null && (n.writeFieldBegin({
                fname: "mediaSslFingerprintDigest",
                ftype: (e || (e = r("ThriftTypes"))).STRING,
                fid: 8
            }), n.writeString(t.mediaSslFingerprintDigest), n.writeFieldEnd()), t.extmaps != null) {
            n.writeFieldBegin({
                fname: "extmaps",
                ftype: (e || (e = r("ThriftTypes"))).LIST,
                fid: 9
            }), n.writeListBegin({
                etype: e.STRUCT,
                size: t.extmaps.length
            });
            for (var c of t.extmaps) L(c, n);
            n.writeListEnd(), n.writeFieldEnd()
        }
        if (n.writeFieldBegin({
                fname: "sendRecvMode",
                ftype: e.I32,
                fid: 10
            }), t.sendRecvMode != null) {
            var d;
            n.writeI32((d = t.sendRecvMode) != null ? d : 0)
        } else {
            var m = o("WebrtcEnumsTypes").SendRecvMode.cast(1);
            n.writeI32(m != null ? m : 0)
        }
        if (n.writeFieldEnd(), n.writeFieldBegin({
                fname: "hasRtcpMux",
                ftype: e.BOOL,
                fid: 11
            }), t.hasRtcpMux != null) n.writeBool(t.hasRtcpMux);
        else {
            var p = !0;
            n.writeBool(p)
        }
        if (n.writeFieldEnd(), t.rtcpReducedSize != null && (n.writeFieldBegin({
                fname: "rtcpReducedSize",
                ftype: (e || (e = r("ThriftTypes"))).BOOL,
                fid: 25
            }), n.writeBool(t.rtcpReducedSize), n.writeFieldEnd()), t.cryptoParams != null) {
            n.writeFieldBegin({
                fname: "cryptoParams",
                ftype: (e || (e = r("ThriftTypes"))).LIST,
                fid: 12
            }), n.writeListBegin({
                etype: e.STRUCT,
                size: t.cryptoParams.length
            });
            for (var _ of t.cryptoParams) E(_, n);
            n.writeListEnd(), n.writeFieldEnd()
        }
        if (t.codecs != null) {
            n.writeFieldBegin({
                fname: "codecs",
                ftype: (e || (e = r("ThriftTypes"))).LIST,
                fid: 13
            }), n.writeListBegin({
                etype: e.STRUCT,
                size: t.codecs.length
            });
            for (var f of t.codecs) R(f, n);
            n.writeListEnd(), n.writeFieldEnd()
        }
        if (t.maxPTime != null && (n.writeFieldBegin({
                fname: "maxPTime",
                ftype: (e || (e = r("ThriftTypes"))).I32,
                fid: 14
            }), n.writeI32(t.maxPTime), n.writeFieldEnd()), t.pTime != null && (n.writeFieldBegin({
                fname: "pTime",
                ftype: (e || (e = r("ThriftTypes"))).I32,
                fid: 15
            }), n.writeI32(t.pTime), n.writeFieldEnd()), t.ssrcObjects != null) {
            n.writeFieldBegin({
                fname: "ssrcObjects",
                ftype: (e || (e = r("ThriftTypes"))).LIST,
                fid: 16
            }), n.writeListBegin({
                etype: e.STRUCT,
                size: t.ssrcObjects.length
            });
            for (var g of t.ssrcObjects) b(g, n);
            n.writeListEnd(), n.writeFieldEnd()
        }
        if (t.candidates != null) {
            n.writeFieldBegin({
                fname: "candidates",
                ftype: (e || (e = r("ThriftTypes"))).LIST,
                fid: 17
            }), n.writeListBegin({
                etype: e.STRUCT,
                size: t.candidates.length
            });
            for (var h of t.candidates) k(h, n);
            n.writeListEnd(), n.writeFieldEnd()
        }
        if (t.conferenceMode != null && (n.writeFieldBegin({
                fname: "conferenceMode",
                ftype: (e || (e = r("ThriftTypes"))).BOOL,
                fid: 18
            }), n.writeBool(t.conferenceMode), n.writeFieldEnd()), t.ssrcGroups != null) {
            n.writeFieldBegin({
                fname: "ssrcGroups",
                ftype: (e || (e = r("ThriftTypes"))).LIST,
                fid: 19
            }), n.writeListBegin({
                etype: e.STRUCT,
                size: t.ssrcGroups.length
            });
            for (var y of t.ssrcGroups) C(y, n);
            n.writeListEnd(), n.writeFieldEnd()
        }
        if (t.connectionRole != null) {
            var v;
            n.writeFieldBegin({
                fname: "connectionRole",
                ftype: (e || (e = r("ThriftTypes"))).I32,
                fid: 20
            }), n.writeI32((v = t.connectionRole) != null ? v : 0), n.writeFieldEnd()
        }
        t.mid != null && (n.writeFieldBegin({
            fname: "mid",
            ftype: (e || (e = r("ThriftTypes"))).STRING,
            fid: 21
        }), n.writeString(t.mid), n.writeFieldEnd()), t.bandwidth != null && (n.writeFieldBegin({
            fname: "bandwidth",
            ftype: (e || (e = r("ThriftTypes"))).STRUCT,
            fid: 23
        }), S(t.bandwidth, n), n.writeFieldEnd()), t.sctpPort != null && (n.writeFieldBegin({
            fname: "sctpPort",
            ftype: (e || (e = r("ThriftTypes"))).I32,
            fid: 24
        }), n.writeI32(t.sctpPort), n.writeFieldEnd()), n.writeFieldStop(), n.writeStructEnd()
    }

    function T(t, n) {
        if (n.writeStructBegin("SessionDescription"), t.sessionId != null && (n.writeFieldBegin({
                fname: "sessionId",
                ftype: (e || (e = r("ThriftTypes"))).STRING,
                fid: 1
            }), n.writeString(t.sessionId), n.writeFieldEnd()), t.sessionVersion != null && (n.writeFieldBegin({
                fname: "sessionVersion",
                ftype: (e || (e = r("ThriftTypes"))).STRING,
                fid: 2
            }), n.writeString(t.sessionVersion), n.writeFieldEnd()), n.writeFieldBegin({
                fname: "supportsMsid",
                ftype: (e || (e = r("ThriftTypes"))).BOOL,
                fid: 3
            }), t.supportsMsid != null) n.writeBool(t.supportsMsid);
        else {
            var o = !0;
            n.writeBool(o)
        }
        if (n.writeFieldEnd(), t.useIceLite != null && (n.writeFieldBegin({
                fname: "useIceLite",
                ftype: (e || (e = r("ThriftTypes"))).BOOL,
                fid: 4
            }), n.writeBool(t.useIceLite), n.writeFieldEnd()), t.features != null) {
            n.writeFieldBegin({
                fname: "features",
                ftype: (e || (e = r("ThriftTypes"))).LIST,
                fid: 5
            }), n.writeListBegin({
                etype: e.STRING,
                size: t.features.length
            });
            for (var a of t.features) n.writeString(a);
            n.writeListEnd(), n.writeFieldEnd()
        }
        if (t.connectionRole != null) {
            var i;
            n.writeFieldBegin({
                fname: "connectionRole",
                ftype: (e || (e = r("ThriftTypes"))).I32,
                fid: 6
            }), n.writeI32((i = t.connectionRole) != null ? i : 0), n.writeFieldEnd()
        }
        if (t.bandwidth != null && (n.writeFieldBegin({
                fname: "bandwidth",
                ftype: (e || (e = r("ThriftTypes"))).STRUCT,
                fid: 7
            }), S(t.bandwidth, n), n.writeFieldEnd()), t.transportBundle != null) {
            n.writeFieldBegin({
                fname: "transportBundle",
                ftype: (e || (e = r("ThriftTypes"))).LIST,
                fid: 8
            }), n.writeListBegin({
                etype: e.STRING,
                size: t.transportBundle.length
            });
            for (var l of t.transportBundle) n.writeString(l);
            n.writeListEnd(), n.writeFieldEnd()
        }
        if (t.commonCryptos != null) {
            n.writeFieldBegin({
                fname: "commonCryptos",
                ftype: (e || (e = r("ThriftTypes"))).LIST,
                fid: 9
            }), n.writeListBegin({
                etype: e.STRUCT,
                size: t.commonCryptos.length
            });
            for (var s of t.commonCryptos) E(s, n);
            n.writeListEnd(), n.writeFieldEnd()
        }
        n.writeFieldStop(), n.writeStructEnd()
    }

    function D(t, n) {
        if (n.writeStructBegin("Sdp"), t.sessionDescription != null && (n.writeFieldBegin({
                fname: "sessionDescription",
                ftype: (e || (e = r("ThriftTypes"))).STRUCT,
                fid: 1
            }), T(t.sessionDescription, n), n.writeFieldEnd()), t.mediaDescriptions != null) {
            n.writeFieldBegin({
                fname: "mediaDescriptions",
                ftype: (e || (e = r("ThriftTypes"))).LIST,
                fid: 2
            }), n.writeListBegin({
                etype: e.STRUCT,
                size: t.mediaDescriptions.length
            });
            for (var o of t.mediaDescriptions) I(o, n);
            n.writeListEnd(), n.writeFieldEnd()
        }
        n.writeFieldStop(), n.writeStructEnd()
    }

    function x(t) {
        var n = {};
        for (t.readStructBegin();;) {
            var o = t.readFieldBegin(),
                a = o.ftype,
                i = o.fid;
            if (a === (e || (e = r("ThriftTypes"))).STOP) break;
            switch (i) {
                case 1:
                    a === (e || (e = r("ThriftTypes"))).STRING ? n.semantics = t.readString() : t.skip(a);
                    break;
                case 2:
                    if (a === (e || (e = r("ThriftTypes"))).LIST) {
                        n.ssrcIds = [];
                        for (var l = t.readListBegin(), s = 0; s < l.size; s++) {
                            var u = t.readI32();
                            n.ssrcIds.push(u)
                        }
                    } else t.skip(a);
                    break;
                default:
                    t.skip(a)
            }
            t.readFieldEnd()
        }
        return t.readStructEnd(), n
    }

    function $(t) {
        var n = {};
        for (t.readStructBegin();;) {
            var o = t.readFieldBegin(),
                a = o.ftype,
                i = o.fid;
            if (a === (e || (e = r("ThriftTypes"))).STOP) break;
            switch (i) {
                case 1:
                    a === (e || (e = r("ThriftTypes"))).I32 ? n.ssrcId = t.readI32() : t.skip(a);
                    break;
                case 2:
                    a === (e || (e = r("ThriftTypes"))).STRING ? n.cname = t.readString() : t.skip(a);
                    break;
                case 3:
                    a === (e || (e = r("ThriftTypes"))).STRING ? n.msid = t.readString() : t.skip(a);
                    break;
                case 4:
                    a === (e || (e = r("ThriftTypes"))).STRING ? n.msidAppData = t.readString() : t.skip(a);
                    break;
                default:
                    t.skip(a)
            }
            t.readFieldEnd()
        }
        return t.readStructEnd(), n.msid === void 0 && (n.msid = "stream_label"), n
    }

    function P(t) {
        var n = {};
        for (t.readStructBegin();;) {
            var o = t.readFieldBegin(),
                a = o.ftype,
                i = o.fid;
            if (a === (e || (e = r("ThriftTypes"))).STOP) break;
            switch (i) {
                case 1:
                    a === (e || (e = r("ThriftTypes"))).STRING ? n.id = t.readString() : t.skip(a);
                    break;
                case 2:
                    a === (e || (e = r("ThriftTypes"))).STRING ? n.param = t.readString() : t.skip(a);
                    break;
                default:
                    t.skip(a)
            }
            t.readFieldEnd()
        }
        return t.readStructEnd(), n.id === void 0 && (n.id = ""), n
    }

    function N(t) {
        var n = {};
        for (t.readStructBegin();;) {
            var o = t.readFieldBegin(),
                a = o.ftype,
                i = o.fid;
            if (a === (e || (e = r("ThriftTypes"))).STOP) break;
            switch (i) {
                case 1:
                    a === (e || (e = r("ThriftTypes"))).STRING ? n.bwtype = t.readString() : t.skip(a);
                    break;
                case 2:
                    a === (e || (e = r("ThriftTypes"))).I32 ? n.bw = t.readI32() : t.skip(a);
                    break;
                default:
                    t.skip(a)
            }
            t.readFieldEnd()
        }
        return t.readStructEnd(), n.bwtype === void 0 && (n.bwtype = ""), n.bw === void 0 && (n.bw = 0), n
    }

    function M(t) {
        var n = {};
        for (t.readStructBegin();;) {
            var a = t.readFieldBegin(),
                i = a.ftype,
                l = a.fid;
            if (i === (e || (e = r("ThriftTypes"))).STOP) break;
            switch (l) {
                case 1:
                    i === (e || (e = r("ThriftTypes"))).BYTE ? n.payloadType = t.readByte() : t.skip(i);
                    break;
                case 2:
                    i === (e || (e = r("ThriftTypes"))).I32 ? n.encodingName = o("WebrtcEnumsTypes").CodecName.cast(t.readI32()) : t.skip(i);
                    break;
                case 3:
                    i === (e || (e = r("ThriftTypes"))).BYTE ? n.clockRateKhz = t.readByte() : t.skip(i);
                    break;
                case 4:
                    i === (e || (e = r("ThriftTypes"))).BYTE ? n.numAudioChannels = t.readByte() : t.skip(i);
                    break;
                case 5:
                    if (i === (e || (e = r("ThriftTypes"))).MAP) {
                        n.fmtParameters = {};
                        for (var s = t.readMapBegin(), u = 0; u < s.size; u++) {
                            var c = o("WebrtcEnumsTypes").CodecOption.cast(t.readI32()),
                                d = t.readString();
                            c != null && (n.fmtParameters[c] = d)
                        }
                    } else t.skip(i);
                    break;
                case 6:
                    if (i === (e || (e = r("ThriftTypes"))).SET) {
                        n.enabledOptions = new Set;
                        for (var m = t.readSetBegin(), p = 0; p < m.size; p++) {
                            var _ = o("WebrtcEnumsTypes").CodecOptionBoolean.cast(t.readI32());
                            n.enabledOptions.add(_)
                        }
                    } else t.skip(i);
                    break;
                case 7:
                    if (i === (e || (e = r("ThriftTypes"))).MAP) {
                        n.rtcpFbParameters = {};
                        for (var f = t.readMapBegin(), g = 0; g < f.size; g++) {
                            var h = t.readString(),
                                y = t.readString();
                            n.rtcpFbParameters[h] = y
                        }
                    } else t.skip(i);
                    break;
                case 10:
                    if (i === (e || (e = r("ThriftTypes"))).LIST) {
                        n.rtcpFbParamList = [];
                        for (var C = t.readListBegin(), b = 0; b < C.size; b++) {
                            var v = P(t);
                            n.rtcpFbParamList.push(v)
                        }
                    } else t.skip(i);
                    break;
                case 8:
                    i === (e || (e = r("ThriftTypes"))).I32 ? n.videoWidth = t.readI32() : t.skip(i);
                    break;
                case 9:
                    i === (e || (e = r("ThriftTypes"))).I32 ? n.videoHeight = t.readI32() : t.skip(i);
                    break;
                default:
                    t.skip(i)
            }
            t.readFieldEnd()
        }
        return t.readStructEnd(), n.numAudioChannels === void 0 && (n.numAudioChannels = 1), n
    }

    function w(t) {
        var n = {};
        for (t.readStructBegin();;) {
            var a = t.readFieldBegin(),
                i = a.ftype,
                l = a.fid;
            if (i === (e || (e = r("ThriftTypes"))).STOP) break;
            switch (l) {
                case 1:
                    i === (e || (e = r("ThriftTypes"))).I32 ? n.id = t.readI32() : t.skip(i);
                    break;
                case 2:
                    i === (e || (e = r("ThriftTypes"))).I32 ? n.uri = o("WebrtcEnumsTypes").ExtmapUris.cast(t.readI32()) : t.skip(i);
                    break;
                case 3:
                    if (i === (e || (e = r("ThriftTypes"))).LIST) {
                        n.extensionAttributes = [];
                        for (var s = t.readListBegin(), u = 0; u < s.size; u++) {
                            var c = o("WebrtcEnumsTypes").ExtmapUris.cast(t.readI32());
                            n.extensionAttributes.push(c)
                        }
                    } else t.skip(i);
                    break;
                default:
                    t.skip(i)
            }
            t.readFieldEnd()
        }
        return t.readStructEnd(), n.id === void 0 && (n.id = 1), n.extensionAttributes === void 0 && (n.extensionAttributes = []), n
    }

    function A(t) {
        var n = {};
        for (t.readStructBegin();;) {
            var a = t.readFieldBegin(),
                i = a.ftype,
                l = a.fid;
            if (i === (e || (e = r("ThriftTypes"))).STOP) break;
            switch (l) {
                case 1:
                    i === (e || (e = r("ThriftTypes"))).I32 ? n.tag = t.readI32() : t.skip(i);
                    break;
                case 2:
                    i === (e || (e = r("ThriftTypes"))).I32 ? n.suite = o("WebrtcEnumsTypes").CryptoSuite.cast(t.readI32()) : t.skip(i);
                    break;
                case 3:
                    i === (e || (e = r("ThriftTypes"))).STRING ? n.keyParams = t.readString() : t.skip(i);
                    break;
                default:
                    t.skip(i)
            }
            t.readFieldEnd()
        }
        return t.readStructEnd(), n
    }

    function F(t) {
        var n = {};
        for (t.readStructBegin();;) {
            var a = t.readFieldBegin(),
                i = a.ftype,
                l = a.fid;
            if (i === (e || (e = r("ThriftTypes"))).STOP) break;
            switch (l) {
                case 1:
                    i === (e || (e = r("ThriftTypes"))).STRING ? n.foundation = t.readString() : t.skip(i);
                    break;
                case 2:
                    i === (e || (e = r("ThriftTypes"))).BYTE ? n.componentId = t.readByte() : t.skip(i);
                    break;
                case 3:
                    i === (e || (e = r("ThriftTypes"))).I32 ? n.transport = o("WebrtcEnumsTypes").IceCandidateTransport.cast(t.readI32()) : t.skip(i);
                    break;
                case 4:
                    i === (e || (e = r("ThriftTypes"))).I32 ? n.priority = t.readI32() : t.skip(i);
                    break;
                case 5:
                    i === (e || (e = r("ThriftTypes"))).STRING ? n.address = t.readString() : t.skip(i);
                    break;
                case 6:
                    i === (e || (e = r("ThriftTypes"))).I32 ? n.port = t.readI32() : t.skip(i);
                    break;
                case 7:
                    i === (e || (e = r("ThriftTypes"))).I32 ? n.protocolType = o("WebrtcEnumsTypes").IceCandidateProtocolType.cast(t.readI32()) : t.skip(i);
                    break;
                case 8:
                    i === (e || (e = r("ThriftTypes"))).STRING ? n.relatedAddress = t.readString() : t.skip(i);
                    break;
                case 9:
                    i === (e || (e = r("ThriftTypes"))).I32 ? n.relatedPort = t.readI32() : t.skip(i);
                    break;
                case 10:
                    i === (e || (e = r("ThriftTypes"))).STRING ? n.username = t.readString() : t.skip(i);
                    break;
                case 11:
                    i === (e || (e = r("ThriftTypes"))).STRING ? n.password = t.readString() : t.skip(i);
                    break;
                case 12:
                    i === (e || (e = r("ThriftTypes"))).I32 ? n.generation = t.readI32() : t.skip(i);
                    break;
                case 13:
                    i === (e || (e = r("ThriftTypes"))).I32 ? n.tcptype = o("WebrtcEnumsTypes").IceCandidateTcpType.cast(t.readI32()) : t.skip(i);
                    break;
                case 14:
                    i === (e || (e = r("ThriftTypes"))).I16 ? n.networkId = t.readI16() : t.skip(i);
                    break;
                case 15:
                    i === (e || (e = r("ThriftTypes"))).I16 ? n.networkCost = t.readI16() : t.skip(i);
                    break;
                default:
                    t.skip(i)
            }
            t.readFieldEnd()
        }
        return t.readStructEnd(), n.componentId === void 0 && (n.componentId = 1), n.transport === void 0 && (n.transport = o("WebrtcEnumsTypes").IceCandidateTransport.cast(0)), n.generation === void 0 && (n.generation = 0), n
    }

    function O(t) {
        var n = {};
        for (t.readStructBegin();;) {
            var a = t.readFieldBegin(),
                i = a.ftype,
                l = a.fid;
            if (i === (e || (e = r("ThriftTypes"))).STOP) break;
            switch (l) {
                case 1:
                    i === (e || (e = r("ThriftTypes"))).I32 ? n.mediaType = o("WebrtcEnumsTypes").MediaType.cast(t.readI32()) : t.skip(i);
                    break;
                case 2:
                    i === (e || (e = r("ThriftTypes"))).I32 ? n.port = t.readI32() : t.skip(i);
                    break;
                case 3:
                    i === (e || (e = r("ThriftTypes"))).I32 ? n.protocol = o("WebrtcEnumsTypes").MediaProtocol.cast(t.readI32()) : t.skip(i);
                    break;
                case 22:
                    i === (e || (e = r("ThriftTypes"))).STRING ? n.fmt = t.readString() : t.skip(i);
                    break;
                case 4:
                    i === (e || (e = r("ThriftTypes"))).STRING ? n.mediaIceUserFrag = t.readString() : t.skip(i);
                    break;
                case 5:
                    i === (e || (e = r("ThriftTypes"))).STRING ? n.mediaIcePassword = t.readString() : t.skip(i);
                    break;
                case 6:
                    if (i === (e || (e = r("ThriftTypes"))).LIST) {
                        n.mediaIceOptions = [];
                        for (var s = t.readListBegin(), u = 0; u < s.size; u++) {
                            var c = t.readString();
                            n.mediaIceOptions.push(c)
                        }
                    } else t.skip(i);
                    break;
                case 7:
                    i === (e || (e = r("ThriftTypes"))).STRING ? n.mediaSslFingerprintHash = t.readString() : t.skip(i);
                    break;
                case 8:
                    i === (e || (e = r("ThriftTypes"))).STRING ? n.mediaSslFingerprintDigest = t.readString() : t.skip(i);
                    break;
                case 9:
                    if (i === (e || (e = r("ThriftTypes"))).LIST) {
                        n.extmaps = [];
                        for (var d = t.readListBegin(), m = 0; m < d.size; m++) {
                            var p = w(t);
                            n.extmaps.push(p)
                        }
                    } else t.skip(i);
                    break;
                case 10:
                    i === (e || (e = r("ThriftTypes"))).I32 ? n.sendRecvMode = o("WebrtcEnumsTypes").SendRecvMode.cast(t.readI32()) : t.skip(i);
                    break;
                case 11:
                    i === (e || (e = r("ThriftTypes"))).BOOL ? n.hasRtcpMux = t.readBool() : t.skip(i);
                    break;
                case 25:
                    i === (e || (e = r("ThriftTypes"))).BOOL ? n.rtcpReducedSize = t.readBool() : t.skip(i);
                    break;
                case 12:
                    if (i === (e || (e = r("ThriftTypes"))).LIST) {
                        n.cryptoParams = [];
                        for (var _ = t.readListBegin(), f = 0; f < _.size; f++) {
                            var g = A(t);
                            n.cryptoParams.push(g)
                        }
                    } else t.skip(i);
                    break;
                case 13:
                    if (i === (e || (e = r("ThriftTypes"))).LIST) {
                        n.codecs = [];
                        for (var h = t.readListBegin(), y = 0; y < h.size; y++) {
                            var C = M(t);
                            n.codecs.push(C)
                        }
                    } else t.skip(i);
                    break;
                case 14:
                    i === (e || (e = r("ThriftTypes"))).I32 ? n.maxPTime = t.readI32() : t.skip(i);
                    break;
                case 15:
                    i === (e || (e = r("ThriftTypes"))).I32 ? n.pTime = t.readI32() : t.skip(i);
                    break;
                case 16:
                    if (i === (e || (e = r("ThriftTypes"))).LIST) {
                        n.ssrcObjects = [];
                        for (var b = t.readListBegin(), v = 0; v < b.size; v++) {
                            var S = $(t);
                            n.ssrcObjects.push(S)
                        }
                    } else t.skip(i);
                    break;
                case 17:
                    if (i === (e || (e = r("ThriftTypes"))).LIST) {
                        n.candidates = [];
                        for (var R = t.readListBegin(), L = 0; L < R.size; L++) {
                            var E = F(t);
                            n.candidates.push(E)
                        }
                    } else t.skip(i);
                    break;
                case 18:
                    i === (e || (e = r("ThriftTypes"))).BOOL ? n.conferenceMode = t.readBool() : t.skip(i);
                    break;
                case 19:
                    if (i === (e || (e = r("ThriftTypes"))).LIST) {
                        n.ssrcGroups = [];
                        for (var k = t.readListBegin(), I = 0; I < k.size; I++) {
                            var T = x(t);
                            n.ssrcGroups.push(T)
                        }
                    } else t.skip(i);
                    break;
                case 20:
                    i === (e || (e = r("ThriftTypes"))).I32 ? n.connectionRole = o("WebrtcEnumsTypes").ConnectionRole.cast(t.readI32()) : t.skip(i);
                    break;
                case 21:
                    i === (e || (e = r("ThriftTypes"))).STRING ? n.mid = t.readString() : t.skip(i);
                    break;
                case 23:
                    i === (e || (e = r("ThriftTypes"))).STRUCT ? n.bandwidth = N(t) : t.skip(i);
                    break;
                case 24:
                    i === (e || (e = r("ThriftTypes"))).I32 ? n.sctpPort = t.readI32() : t.skip(i);
                    break;
                default:
                    t.skip(i)
            }
            t.readFieldEnd()
        }
        return t.readStructEnd(), n.port === void 0 && (n.port = 1), n.protocol === void 0 && (n.protocol = o("WebrtcEnumsTypes").MediaProtocol.cast(0)), n.sendRecvMode === void 0 && (n.sendRecvMode = o("WebrtcEnumsTypes").SendRecvMode.cast(1)), n.hasRtcpMux === void 0 && (n.hasRtcpMux = !0), n
    }

    function B(t) {
        var n = {};
        for (t.readStructBegin();;) {
            var a = t.readFieldBegin(),
                i = a.ftype,
                l = a.fid;
            if (i === (e || (e = r("ThriftTypes"))).STOP) break;
            switch (l) {
                case 1:
                    i === (e || (e = r("ThriftTypes"))).STRING ? n.sessionId = t.readString() : t.skip(i);
                    break;
                case 2:
                    i === (e || (e = r("ThriftTypes"))).STRING ? n.sessionVersion = t.readString() : t.skip(i);
                    break;
                case 3:
                    i === (e || (e = r("ThriftTypes"))).BOOL ? n.supportsMsid = t.readBool() : t.skip(i);
                    break;
                case 4:
                    i === (e || (e = r("ThriftTypes"))).BOOL ? n.useIceLite = t.readBool() : t.skip(i);
                    break;
                case 5:
                    if (i === (e || (e = r("ThriftTypes"))).LIST) {
                        n.features = [];
                        for (var s = t.readListBegin(), u = 0; u < s.size; u++) {
                            var c = t.readString();
                            n.features.push(c)
                        }
                    } else t.skip(i);
                    break;
                case 6:
                    i === (e || (e = r("ThriftTypes"))).I32 ? n.connectionRole = o("WebrtcEnumsTypes").ConnectionRole.cast(t.readI32()) : t.skip(i);
                    break;
                case 7:
                    i === (e || (e = r("ThriftTypes"))).STRUCT ? n.bandwidth = N(t) : t.skip(i);
                    break;
                case 8:
                    if (i === (e || (e = r("ThriftTypes"))).LIST) {
                        n.transportBundle = [];
                        for (var d = t.readListBegin(), m = 0; m < d.size; m++) {
                            var p = t.readString();
                            n.transportBundle.push(p)
                        }
                    } else t.skip(i);
                    break;
                case 9:
                    if (i === (e || (e = r("ThriftTypes"))).LIST) {
                        n.commonCryptos = [];
                        for (var _ = t.readListBegin(), f = 0; f < _.size; f++) {
                            var g = A(t);
                            n.commonCryptos.push(g)
                        }
                    } else t.skip(i);
                    break;
                default:
                    t.skip(i)
            }
            t.readFieldEnd()
        }
        return t.readStructEnd(), n.supportsMsid === void 0 && (n.supportsMsid = !0), n
    }

    function W(t) {
        var n = {};
        for (t.readStructBegin();;) {
            var o = t.readFieldBegin(),
                a = o.ftype,
                i = o.fid;
            if (a === (e || (e = r("ThriftTypes"))).STOP) break;
            switch (i) {
                case 1:
                    a === (e || (e = r("ThriftTypes"))).STRUCT ? n.sessionDescription = B(t) : t.skip(a);
                    break;
                case 2:
                    if (a === (e || (e = r("ThriftTypes"))).LIST) {
                        n.mediaDescriptions = [];
                        for (var l = t.readListBegin(), s = 0; s < l.size; s++) {
                            var u = O(t);
                            n.mediaDescriptions.push(u)
                        }
                    } else t.skip(a);
                    break;
                default:
                    t.skip(a)
            }
            t.readFieldEnd()
        }
        return t.readStructEnd(), n
    }
    l.SsrcGroup$DefaultConstructor = s, l.SsrcObject$DefaultConstructor = u, l.RtcpFbVal$DefaultConstructor = c, l.Bandwidth$DefaultConstructor = d, l.CodecDescription$DefaultConstructor = m, l.Extmap$DefaultConstructor = p, l.CryptoParam$DefaultConstructor = _, l.IceCandidateSdp$DefaultConstructor = f, l.MediaDescription$DefaultConstructor = g, l.SessionDescription$DefaultConstructor = h, l.Sdp$DefaultConstructor = y, l.serializeSsrcGroup = C, l.serializeSsrcObject = b, l.serializeRtcpFbVal = v, l.serializeBandwidth = S, l.serializeCodecDescription = R, l.serializeExtmap = L, l.serializeCryptoParam = E, l.serializeIceCandidateSdp = k, l.serializeMediaDescription = I, l.serializeSessionDescription = T, l.serializeSdp = D, l.deserializeSsrcGroup = x, l.deserializeSsrcObject = $, l.deserializeRtcpFbVal = P, l.deserializeBandwidth = N, l.deserializeCodecDescription = M, l.deserializeExtmap = w, l.deserializeCryptoParam = A, l.deserializeIceCandidateSdp = F, l.deserializeMediaDescription = O, l.deserializeSessionDescription = B, l.deserializeSdp = W
}), 98)