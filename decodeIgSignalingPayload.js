__d("decodeIgSignalingPayload", ["TCompactProtocol", "TReadBuffer", "ThriftTypes"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = 2;

    function u(t) {
        var n = new(r("TReadBuffer"))(t),
            o = new(r("TCompactProtocol"))(n),
            a = null;
        for (o.readStructBegin();;) {
            var i = o.readFieldBegin(),
                l = i.ftype,
                u = i.fid;
            if (l === (e || (e = r("ThriftTypes"))).STOP) break;
            switch (u) {
                case s:
                    l === (e || (e = r("ThriftTypes"))).STRING ? a = o.readString() : o.skip(l);
                    break;
                default:
                    o.skip(l)
            }
            o.readFieldEnd()
        }
        return o.readStructEnd(), a
    }
    l.default = u
}), 98)