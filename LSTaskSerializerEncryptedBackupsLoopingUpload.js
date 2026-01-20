__d("LSTaskSerializerEncryptedBackupsLoopingUpload", ["LSLogMebClientEvent.nop"], (function(t, n, r, o, a, i) {
    function e() {
        var e = arguments,
            t = e[e.length - 1],
            r = [],
            o = [];
        return t.sequence([function(e) {
            return t.sequence([function(e) {
                return r[0] = t.i64.of_float(Date.now()), (function(e) {
                    t.logger(e).info(e)
                })("[EncryptedBackups][taskSerializerEncryptedBackupsLoopingUpload] Beginning execution."), r[1] = t.i64.of_float(Date.now()), (function(e) {
                    t.logger(e).mustfix(e)
                })("[EncryptedBackups][LSEncryptedBackupsTaskSerializerEncryptedBackupsLoopingUploadStoredProcedure] LSEncryptedBackupsLoopingUploadPayloadsTable table not found"), r[3] = "LSEncryptedBackupsLoopingUploadPayloadsTable table not found", (function(e) {
                    t.logger(e).mustfix(e)
                })(["[EncryptedBackups][LSEncryptedBackupsTaskSerializerEncryptedBackupsLoopingUploadStoredProcedure] ", "", r[3]].join("")), r[2] = t.createArray(), t.nativeOperation(n("LSLogMebClientEvent.nop"), "LSEncryptedBackupsTaskSerializerEncryptedBackupsLoopingUploadStoredProcedure", r[3], r[2], t.i64.cast([0, 3]))
            }, function(e) {
                return r[4] = t.i64.of_float(Date.now()), r[5] = t.i64.random(), r[7] = "Finishing execution. Execution time: ", r[8] = t.i64.to_string(t.i64.sub(r[4], r[0])), r[9] = " ms", r[6] = "", (function(e) {
                    t.logger(e).info(e)
                })(["[EncryptedBackups][taskSerializerEncryptedBackupsLoopingUpload] ", r[6], r[7], r[6], r[8], r[6], r[9]].join("")), t.i64.eq(t.i64.mod_(r[5], t.i64.cast([0, 1e3])), t.i64.cast([0, 0])) ? (r[10] = ",", r[11] = t.createArray(), t.nativeOperation(n("LSLogMebClientEvent.nop"), "taskSerializerEncryptedBackupsLoopingUpload", [r[7], r[10], r[8], r[10], r[9]].join(""), r[11], t.i64.cast([0, 4]))) : t.resolve()
            }, function(e) {
                var n;
                return n = ['{"request_id":"unknown","upload_type":"FBN","payload":{"error_code":2,"operation":"","error_message":"","__typename":"MPSUploadFailurePayload"}}', t.i64.cast([0, 50043]), void 0], o[0] = n[0], o[1] = n[1], o[2] = n[2], n
            }])
        }, function(e) {
            return t.resolve(o)
        }])
    }
    e.__sproc_name__ = "LSEncryptedBackupsTaskSerializerEncryptedBackupsLoopingUploadStoredProcedure", e.__tables__ = [], a.exports = e
}), null)