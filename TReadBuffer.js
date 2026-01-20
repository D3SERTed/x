__d("TReadBuffer", [], (function(t, n, r, o, a, i) {
    var e = (function() {
        function e(e) {
            this.$1 = e, this.$2 = 0
        }
        var t = e.prototype;
        return t.readByte = function() {
            if (this.$2 < this.$1.length) return this.$1[this.$2++];
            throw new Error("no available byte to read")
        }, t.readBytes = function(t) {
            if (t < 0) throw new Error("cannot readBytes of negative length: " + t);
            if (t + this.$2 > this.$1.length) throw new Error("not enough bytes to read");
            var e = new Uint8Array(this.$1.buffer, this.$3(), t);
            return this.$2 += t, e
        }, t.readFloatBE = function() {
            if (Float32Array.BYTES_PER_ELEMENT + this.$2 > this.$1.length) throw new Error("not enough bytes to read");
            var e = new DataView(this.$1.buffer).getFloat32(this.$3());
            return this.$2 += Float32Array.BYTES_PER_ELEMENT, e
        }, t.readDoubleBE = function() {
            if (Float64Array.BYTES_PER_ELEMENT + this.$2 > this.$1.length) throw new Error("not enough bytes to read");
            var e = new DataView(this.$1.buffer).getFloat64(this.$3());
            return this.$2 += Float64Array.BYTES_PER_ELEMENT, e
        }, t.$3 = function() {
            return this.$2 + this.$1.byteOffset
        }, t.getCurrentCursor = function() {
            return this.$2
        }, t.writeByte = function(t) {
            throw new Error("operation not supported")
        }, t.write = function(t) {
            throw new Error("operation not supported")
        }, t.toByteArray = function() {
            throw new Error("operation not supported")
        }, t.writeFloatBE = function(t) {
            throw new Error("operation not supported")
        }, t.writeDoubleBE = function(t) {
            throw new Error("operation not supported")
        }, e
    })();
    i.default = e
}), 66)