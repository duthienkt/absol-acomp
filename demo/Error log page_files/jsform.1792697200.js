'use strict'

var FormClass = function () {

    var core = {
        apiqueue: [],
        apiThreadCount: 0,
        callbackqueue: new FIFOQueue(),
    };
    var retval = {};

    retval.navigate = function (url) {
        window.location.href = url;
    }

    retval.refresh = function () {
        retval.navigate(window.location.href);
    }

    retval.openUrlInNewTab = function (url) {     // must exec in "onclick" event
        window.open(url, "_blank");
    };

    retval.form_post_newtab = function (me) {
        return function (url, params) {
            me.form_post(url, params, "_blank");
        };
    } (retval);

    retval.form_post = function (url, params, target) {
        var form = document.createElement("form");
        if (params === undefined) {
            params = [];
            target = null;
        }
        else if (target === undefined) {
            target = null;
        }
        var hiddenField;
        var i;

        form.setAttribute("method", "post");
        form.setAttribute("action", url);
        if (target != null) form.setAttribute("target", target);

        for (i = 0; i < params.length; i++) {
            hiddenField = document.createElement("input");
            hiddenField.setAttribute("type", "hidden");
            hiddenField.setAttribute("name", params[i][0]);
            hiddenField.setAttribute("value", params[i][1]);
            form.appendChild(hiddenField);
        }
        document.body.appendChild(form);
        form.submit();
    };

    retval.unpackString = function (params) {
        var xlen, hlen, data;
        if (params.offset === undefined) params.offset = 0;
        xlen = parseInt(param.text.substr(params.offset, 1), 16);
        params.offset += 1;
        hlen = parseInt(param.text.substr(params.offset, xlen), 16);
        params.offset += xlen;
        data = param.text.substr(params.offset, hlen);
        params.offset += hlen;
        return data;
    };

    retval.parseArray_o = function (params) {
        var i, len, code, data;
        code = params.text.substr(params.offset, 1);
        params.offset += 1;
        if (code == "v") {
            return EncodingClass.utf8.decode(FormClass.unpackString(params));
        }
        if (code == "a") {
            len = parseInt(FormClass.unpackString(params), 10);
            data = [];
            for (i = 0; i < len; i++) {
                data.push(FormClass.parseArray_o(params));
            }
            return data;
        }
        return null;
    };

    retval.parseArray = function (me) {
        return function (str) {
            return me.parseArray_o({text: str, offset: 0});
        };
    } (retval);

    retval.urlencode = function (str) {

        str = (str + '');

        return encodeURIComponent(str)
        .replace(/!/g, '%21')
        .replace(/'/g, '%27')
        .replace(/\(/g, '%28')
        .replace(/\)/g, '%29')
        .replace(/\*/g, '%2A')
        .replace(/%20/g, '+');
    };

    retval.queue = function (n) {
        var r, i, x = [];
        for (i = 0; i < n; i++) x.push(null);
        r = {
            list: [],
            buffer: x,
        }
        r.call = function (r) {
            return function (tparams) {
                r.list.push(tparams);
            }
        }(r);
        r.release = function (r) {
            return function () {
                r.list = null;
                r.buffer = null;
            };
        }(r);
        r.thread = function(r) {
            return function () {
                var i, j, c, x, t;
                if ((r.buffer != null) && (r.list != null)) {
                    if (r.list.length > 0) {
                        c = 0;
                        for (i = 0; i < r.buffer.length; i++) {
                            if (r.buffer[i] == null) {
                                c = 1;
                                break;
                            }
                        }
                        if (c > 0) {
                            for (i = 0; i < r.buffer.length; i++) {
                                if (r.buffer[i] == null) {
                                    r.buffer[i] = r.list[0].func;
                                    r.list[0].func = function(i) {
                                        return function (success, message) {
                                            var t;
                                            if (r.buffer != null) {
                                                t = r.buffer[i];
                                                r.buffer[i] = null;
                                                if (t != null) t(success, message);
                                            }
                                        }
                                    }(i);
                                    t = r.list.shift();
                                    FormClass.api_call(t);
                                    if (r.list.length == 0) break;
                                }
                            }
                        }
                    }
                    setTimeout(function() {r.thread();}, 10);
                }
            }
        } (r);
        setTimeout(function() {r.thread();}, 10);
        return r;
    };

    retval.hook = function (me) {
        return function (func) {
            var i, n;
            if (me.hookList === undefined) me.hookList = [];
            if (!EncodingClass.type.isFunction(func)) return false;
            n = me.hookList.length;
            for (i = 0; i < n; i++) {
                if (me.hookList[i] === func) return;
            }
            me.hookList.push(func);
        }
    } (retval);

    core.responseFunc = function (func, event) {
        var i, n, p;
        var stacks;
        if (FormClass.hookList === undefined) n = 0;
        try {
            for (i = 0; i < n; i++) {
                p = FormClass.hookList[i](event);
                if (p === true) break;
            }
            if (event.cancel === true) return;
            p = Date.now();
            func(event.success, event.message);
            p = Date.now() - p;
            if (p > 200) {
                console.log("api_call callbackfunc's time alert (" + p + ")", {func: func});
            }
        }
        catch (e) {
            console.error(e);
        }
    }

    core.exec_apicall = function (calldata) {
        var st;
        var i, j, k;
        var boundary;
        var index, url, params, fileuploads, func;
        var nBytes, ui8Data;
        var lp;
        var x = {
            req: null,
            func: calldata.func
        };

        calldata = EncodingClass.string.duplicateObject(calldata);
        params = calldata.params;
        if ((FormClass.prefix === undefined) || (calldata.url.indexOf("://") >= 0) || (calldata.url.substr(0, 1) == "/")) {
            url = calldata.url;
        }
        else if (EncodingClass.type.isString(FormClass.prefix)) {
            if (FormClass.prefix.length > 0) {
                lp = FormClass.prefix.substr(FormClass.prefix.length - 1, 1);
                if (lp == "/") {
                    url = FormClass.prefix + calldata.url;
                }
                else {
                    url = FormClass.prefix + "/" + calldata.url;
                }
            }
            else {
                url = calldata.url;
            }
        }
        else {
            url = calldata.url;
        }
        if (calldata.fileuploads !== undefined) {
            fileuploads = calldata.fileuploads;
        }
        else {
            fileuploads = [];
        }
        if (calldata.retry === undefined) calldata.retry = 3;
        if (!EncodingClass.type.isNumber(calldata.retry)) calldata.retry = 3;
        if (calldata.mode === "stream") {
            if (calldata.rawBody !== undefined) {
                x.req = new Request(url, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/octet-stream"
                    },
                    cache: "no-store",
                    body: calldata.rawBody
                });
            }
            else if ((params.length > 0) || (fileuploads.length > 0)) {
                i = (Date.now());
                boundary = i + EncodingClass.md5.encode(i);
                st = [];
                var paramMarks = {};
                if (calldata.rawInput === true) {
                    for (i = 0; i < params.length; i++) {
                        if (paramMarks[params[i].name] !== undefined) continue;
                        paramMarks[params[i].name] = true;
                        st.push("--" + boundary + "\r\n");
                        st.push("Content-Disposition: form-data; ");
                        st.push("name=\"" + EncodingClass.utf8.encode(params[i].name) + "\"\r\n\r\n");
                        st.push(params[i].value + "\r\n");
                    }
                }
                else {
                    for (i = 0; i < params.length; i++) {
                        if (paramMarks[params[i].name] !== undefined) continue;
                        paramMarks[params[i].name] = true;
                        st.push("--" + boundary + "\r\n");
                        st.push("Content-Disposition: form-data; ");
                        st.push("name=\"" + EncodingClass.utf8.encode(params[i].name) + "\"\r\n\r\n");
                        st.push(EncodingClass.utf8.encode(params[i].value) + "\r\n");
                    }
                }
                for (i = 0; i < fileuploads.length; i++) {
                    st.push("--" + boundary + "\r\n");
                    st.push("Content-Disposition: form-data; ");
                    st.push("name=\"" + EncodingClass.utf8.encode(fileuploads[i].name) + "\"; filename=\"" + EncodingClass.utf8.encode(fileuploads[i].filename) + "\"\r\n\r\n");
                    if (fileuploads[i].rawcontent === true) {
                        st.push(EncodingClass.string.fromUint8Array(fileuploads[i].content));
                        st.push("\r\n");
                    }
                    else {
                        st.push(fileuploads[i].content + "\r\n");
                    }
                }
                st.push("--" + boundary + "--\r\n");
                for (i = nBytes = 0; i < st.length; i++) nBytes += st[i].length;
                ui8Data = new Uint8Array(nBytes);
                for (i = k = 0; i < st.length; i++) {
                    for (j = 0; j < st[i].length; j++) {
                        ui8Data[k++] = st[i].charCodeAt(j) & 0xff;
                    }
                }
                x.req = new Request(url, {
                    method: "POST",
                    headers: {
                        "Content-Type": "multipart/form-data; boundary=" + boundary
                    },
                    cache: "no-store",
                    body: ui8Data,
                });
                st = null;
                ui8Data = null;
            }
            else {
                x.req = new Request(url, {
                    method: "GET"
                });
            }
            x.response = [];
            try {
                fetch(x.req)
                .then(
                    function (result) {
                        if ((calldata.func === undefined) || (calldata.func === null)) return;
                        if (!EncodingClass.type.isFunction(calldata.func)) return;
                        if (result === undefined) {
                            if ((calldata.errfunc === undefined) || (calldata.errfunc === null)) return;
                            Thread.Promise.resolve().then(function () {
                                calldata.errfunc("undefined result");
                            });
                            return;
                        }
                        if (result.ok) {
                            var reader;
                            try {
                                if (result.body === null) {
                                    Thread.setTimeout({ func: calldata.func, args: [true]});
                                    return;
                                }
                                reader = result.body.getReader();
                            }
                            catch (e) {
                                if ((calldata.errfunc === undefined) || (calldata.errfunc === null)) return;
                                Thread.Promise.resolve().then(function () {
                                    calldata.errfunc(result);
                                });
                                return;
                            }
                            var readFunc = function () {
                                reader.read().then(
                                    function (result) {
                                        var r;
                                        if (!result.done) {
                                            if (calldata.rawcontent === true) {
                                                r = new Uint8Array(result.value.length);
                                                r.set(result.value);
                                            }
                                            else {
                                                r = EncodingClass.string.fromUint8Array(result.value);
                                            }
                                            Thread.Promise.resolve(r).then(function (r) {
                                                calldata.func(false, r);
                                            });
                                            Thread.Promise.resolve().then(readFunc);
                                        }
                                        else {
                                            reader = null;
                                            Thread.setTimeout({ func: calldata.func, args: [true]});
                                        }
                                    },
                                    function (err) {
                                        if ((calldata.errfunc === undefined) || (calldata.errfunc === null)) return;
                                        Thread.Promise.resolve().then(function () {
                                            calldata.errfunc(err);
                                        });
                                    }
                                );
                            }
                            Thread.setTimeout({ func: readFunc, time: 20 });
                        }
                        else {
                            if ((calldata.errfunc === undefined) || (calldata.errfunc === null)) return;
                            Thread.Promise.resolve().then(function () {
                                calldata.errfunc(result);
                            });
                        }
                    },
                    function (e) {
                        if ((calldata.errfunc === undefined) || (calldata.errfunc === null)) return;
                        if (!EncodingClass.type.isFunction(calldata.errfunc)) return;
                        Thread.Promise.resolve().then(function () {
                            calldata.errfunc(e);
                        });
                    }
                );
            }
            catch (e) {
                if ((calldata.errfunc === undefined) || (calldata.errfunc === null)) return;
                if (!EncodingClass.type.isFunction(calldata.errfunc)) return;
                Thread.Promise.resolve().then(function () {
                    calldata.errfunc(e);
                });
            }
            return;
        }
        try {
            x.req = new XMLHttpRequest();
        } catch (e) {
            try {
                x.req = new ActiveXObject("Msxml2.XMLHTTP");
            } catch (e) {
                try {
                    x.req = new ActiveXObject("Microsoft.XMLHTTP");
                } catch (oc) {
                    alert("No AJAX Support");
                    return;
                }
            }
        }
        calldata.responseFunc = function (success, message) {
            Thread.Promise.resolve().then(function () {
                core.responseFunc(calldata.func, {
                    success: success,
                    message: message,
                    cancel: false
                });
            });
        }
        x.req.onreadystatechange = function (x, calldata) {
            return function () {
                var getraw = false;
                var i, n;
                if (calldata.rawcontent === true) getraw = true;
                if (x.req.readyState == 4) {
                    if (x.req.status == 200) {
                        if (!getraw) {
                            calldata.responseFunc(true, x.req.responseText);
                        }
                        else {
                            calldata.responseFunc(true, new Uint8Array(x.req.response));
                        }
                    }
                    else if ((x.req.status == 0) && (calldata.retry > 0)) {
                        calldata.retry -= 1;
                        console.log("network connection failed, retry (" + calldata.retry + ") in 2 secs");
                        Thread.setTimeout({
                            func: FormClass.api_call,
                            args: [calldata],
                            time: 2000
                        });
                    }
                    else if (x.req.statusText != "") {
                        calldata.responseFunc(false, "Response Code: " + x.req.status + " / " + x.req.statusText);
                    }
                    else {
                        calldata.responseFunc(false, "Response Code: " + x.req.status);
                    }
                }
            }
        } (x, calldata);
        if ((params.length > 0) || (fileuploads.length > 0) || (calldata.rawBody !== undefined)) {
            x.req.open("POST", url, true);
            if (calldata.nocache !== undefined) {
                if (calldata.nocache !== false) {
                    x.req.setRequestHeader("Cache-Control", "no-cache, no-store, must-revalidate");
                    x.req.setRequestHeader("Pragma", "no-cache");
                    x.req.setRequestHeader("Expires", "0");
                }
            }
            if (calldata.cors === true) {
                //x.req.setRequestHeader("Access-Control-Allow-Origin", "*");
            }
            if (calldata.withCredentials === true) {
                x.req.withCredentials = true;
            }
            if (calldata.rawBody !== undefined) {
                x.req.setRequestHeader("Content-Type", "application/octet-stream");
                if (calldata.rawcontent === true) x.req.responseType = "arraybuffer";
                x.req.send(calldata.rawBody);
            }
            else {
                i = (Date.now());
                boundary = i + EncodingClass.md5.encode(i);
                x.req.setRequestHeader("Content-Type", "multipart/form-data; boundary=" + boundary);
                var paramMarks = {};
                st = [];
                for (i = 0; i < params.length; i++) {
                    if (paramMarks[params[i].name] !== undefined) continue;
                    paramMarks[params[i].name] = true;
                    st.push("--" + boundary + "\r\n");
                    st.push("Content-Disposition: form-data; ");
                    st.push("name=\"" + EncodingClass.utf8.encode(params[i].name) + "\"\r\n\r\n");
                    st.push(EncodingClass.utf8.encode(params[i].value) + "\r\n");
                }
                for (i = 0; i < fileuploads.length; i++) {
                    st.push("--" + boundary + "\r\n");
                    st.push("Content-Disposition: form-data; ");
                    st.push("name=\"" + EncodingClass.utf8.encode(fileuploads[i].name) + "\"; filename=\"" + EncodingClass.utf8.encode(fileuploads[i].filename) + "\"\r\n\r\n");
                    st.push(fileuploads[i].content + "\r\n");
                }
                st.push("--" + boundary + "--\r\n");
                st = EncodingClass.string.merge(st);
                var nBytes = st.length, ui8Data = new Uint8Array(nBytes);
                for (var nIdx = 0; nIdx < nBytes; nIdx++) {
                    ui8Data[nIdx] = st.charCodeAt(nIdx) & 0xff;
                }
                if (calldata.rawcontent === true) x.req.responseType = "arraybuffer";
                x.req.send(ui8Data);
                st = null;
                ui8Data = null;
            }
        }
        else {
            x.req.open("GET", url, true);
            if (calldata.nocache !== undefined) {
                if (calldata.nocache !== false) {
                    x.req.setRequestHeader("Cache-Control", "no-cache, no-store, max-age=0");
                    x.req.setRequestHeader("Expires", "Tue, 01 Jan 1980 1:00:00 GMT");
                    x.req.setRequestHeader("Pragma", "no-cache");
                }
            }
            if (calldata.cors === true) {
                //x.req.setRequestHeader("Access-Control-Allow-Origin", "*");
            }
            if (calldata.withCredentials === true) {
                x.req.withCredentials = true;
            }
            if (calldata.rawcontent === true) x.req.responseType = "arraybuffer";
            try {
                x.req.send(null);
            }
            catch (e) {
                calldata.responseFunc(false, e.message);
            }
        }
    };

    if (window.Response.prototype.bytes === undefined) {
        var arrmixer = Thread.createWorkerPool({
            sourceName: "/worker/form/array_mixer.js",
            func: function (contents) {
                var i, tl, r;
                for (i = tl = 0; i < contents.length; i++) {
                    tl += contents[i].length;
                }
                r = new Uint8Array (tl);
                for (i = tl = 0; i < contents.length; i++) {
                    r.set(contents[i], tl);
                    tl += contents[i].length;
                }
                transferList.push(r.buffer);
                return r;
            }
        });
        window.Response.prototype.bytes = function () {
            var me = this;
            return new Thread.Promise(function(resolve, reject) {
                var reader, contents = [], t = [];
                try {
                    if (me.body === null) {
                        reject("No body");
                        return;
                    }
                    reader = me.body.getReader();
                }
                catch (e) {
                    reject(e);
                    return;
                }
                var readFunc = function () {
                    reader.read().then(
                        function (result) {
                            var r;
                            if (!result.done) {
                                r = new Uint8Array(result.value.length);
                                r.set(result.value);
                                contents.push(r);
                                t.push(r.buffer);
                                Thread.setTimeout({ func: readFunc, time: 20 });
                                return;
                            }
                            reader = null;
                            arrmixer.call({
                                params: contents,
                                transferList: t,
                                callbackfunc: function (r) {
                                    resolve(r);
                                }
                            });
                        },
                        function (e) {
                            reject(e);
                            return;
                        }
                    );
                }
                Thread.setTimeout({ func: readFunc, time: 20 });
            });
        }
    }

    core.apiCmp = function (a, b) {
        if (a.priority != b.priority) return a.priority - b.priority;
        return a.time - b.time;
    }

    core.insertApiCall = function (calldata) {
        var k0, k1, t, f;
        k1 = core.apiqueue.length;
        core.apiqueue.push(calldata);
        while (k1 > 0) {
            k0 = ((k1 + 1) >> 1) - 1;
            if (core.apiCmp(core.apiqueue[k0], core.apiqueue[k1]) >= 0) break;
            t = core.apiqueue[k0];
            core.apiqueue[k0] = core.apiqueue[k1];
            core.apiqueue[k1] = t;
            k1 = k0;
        }
        if (core.apiThreadAFunc !== undefined) {
            f = core.apiThreadAFunc;
            delete core.apiThreadAFunc;
            f();
        }
    }

    core.retrieveApiCall = function () {
        var r, k0, k1, k2, t;
        if (core.apiqueue.length == 1) return core.apiqueue.pop();
        r = core.apiqueue[0];
        core.apiqueue[0] = core.apiqueue.pop();
        k0 = 0;
        while (true) {
            k1 = (k0 << 1) + 1;
            if (k1 >= core.apiqueue.length) break;
            k2 = k1 + 1;
            if (k2 < core.apiqueue.length) {
                if (core.apiCmp(core.apiqueue[k1], core.apiqueue[k2]) < 0) k1 = k2;
            }
            if (core.apiCmp(core.apiqueue[k0], core.apiqueue[k1]) >= 0) break;
            t = core.apiqueue[k0];
            core.apiqueue[k0] = core.apiqueue[k1];
            core.apiqueue[k1] = t;
            k0 = k1;
        }
        return r;
    }

    retval.api_call = function (calldata) {
        var host;
        calldata = Object.assign({}, calldata);
        if (calldata.priority === undefined) calldata.priority = 0;
        if (!EncodingClass.type.isNumber(calldata.priority)) calldata.priority = 0;
        calldata.time = Date.now();
        if (calldata.mode !== undefined) {
            if ((calldata.mode == "stream") && (calldata.func === undefined)) {
                host = {
                    finished: false,
                    err: null,
                    rs: null,
                    buffer: new FIFOQueue()
                };
                calldata.func = function (eos, content) {
                    var f;
                    if (host.rs !== null) {
                        f = host.rs;
                        host.rs = null;
                        if (eos) EncodingClass.string.releaseObject(host);
                        f({
                            success: true,
                            eos: eos,
                            content: content
                        });
                        return;
                    }
                    if (eos) {
                        host.finished = true;
                    }
                    else {
                        host.buffer.push(content);
                    }
                }
                calldata.errfunc = function (err) {
                    var f;
                    if (host.rs !== null) {
                        f = host.rs;
                        EncodingClass.string.releaseObject(host);
                        resolve({
                            success: false,
                            eos: true,
                            content: err
                        });
                        return;
                    }
                    host.finished = true;
                    host.err = err;
                }
                core.insertApiCall(calldata);
                calldata = null;
                return function () {
                    var t;
                    if (host.finished === undefined) return new Thread.Promise(function(resolve, reject) {
                        reject("Stream is closed");
                    });
                    if (host.rs !== null) return new Thread.Promise(function(resolve, reject) {
                        reject("Command is already in queue");
                    });
                    if (host.buffer.length > 0) {
                        t = host.buffer.shift();
                        return new Thread.Promise(function(resolve, reject) {
                            resolve({
                                success: true,
                                eos: false,
                                content: t
                            });
                        });
                    }
                    if (host.finished === true) {
                        if (host.err === null) {
                            EncodingClass.string.releaseObject(host);
                            return new Thread.Promise(function(resolve, reject) {
                                resolve({
                                    success: true,
                                    eos: true,
                                    content: null
                                });
                            });
                        }
                        return new Thread.Promise(function(resolve, reject) {
                            err = host.err;
                            delete host.err;
                            EncodingClass.string.releaseObject(host);
                            return new Thread.Promise(function(resolve, reject) {
                                resolve({
                                    success: false,
                                    eos: true,
                                    content: err
                                });
                            });
                        });
                    }
                    return new Thread.Promise(function(resolve, reject) {
                        host.rs = resolve;
                    });
                }
            }
        }
        core.insertApiCall(calldata);
    }

    core.callbackThread = async function () {
        var count = 0, host;
        while (true) {
            if (core.callbackqueue.length > 0) {
                while (core.callbackqueue.length > 0) {
                    host = core.callbackqueue.shift();
                    Thread.Promise.resolve(host).then(function (host) {
                        host.func(...host.args);
                    });
                }
            }
            if (count++ > 16384) {
                Thread.addClockCallback(core.callbackThread);
                return;
            }
            else {
                await new Thread.Promise(function(resolve, reject) {
                    Thread.addClockCallback(function () {
                        resolve();
                    });
                });
            }
        }
    }
    core.callbackThread();

    core.apiThread = async function () {
        var instance, ok, count = 0;
        while (true) {
            ok = false;
            while (core.apiqueue.length > 0) {
                if ((core.apiqueue[0].priority < 0) && (core.apiThreadCount >= 4)) break;
                if (core.apiThreadCount >= 6) break;
                ok = true;
                instance = {};
                instance.exec = function (me) {
                    return function () {
                        var data = core.retrieveApiCall();
                        var f;
                        data.func = function (me, oldfunc) {
                            return function (success, message) {
                                if (oldfunc !== undefined) {
                                    if (EncodingClass.type.isFunction(oldfunc)) {
                                        core.callbackqueue.push({
                                            func: oldfunc,
                                            args: [success, message]
                                        });
                                    }
                                }
                                if (data.mode !== undefined) {
                                    if (data.mode == "stream") {
                                        if (success) {
                                            if (core.apiqueue.length > 0) {
                                                me.exec();
                                            }
                                            else {
                                                core.apiThreadCount--;
                                            }
                                        }
                                        return;
                                    }
                                }
                                if (core.apiqueue.length > 0) {
                                    me.exec();
                                }
                                else {
                                    core.apiThreadCount--;
                                }
                            }
                        } (me, data.func);
                        data.errfunc = function (me, oldfunc) {
                            return function (err) {
                                if (oldfunc !== undefined) {
                                    if (EncodingClass.type.isFunction(oldfunc)) {
                                        core.callbackqueue.push({
                                            func: oldfunc,
                                            args: [err]
                                        });
                                    }
                                }
                                if (core.apiqueue.length > 0) {
                                    me.exec();
                                }
                                else {
                                    core.apiThreadCount--;
                                }
                            }
                        } (me, data.errfunc);
                        Thread.Promise.resolve(data).then(function (data) {
                            core.exec_apicall(data);
                        });
                    }
                } (instance);
                core.apiThreadCount++;
                instance.exec();
            }
            if (count++ > 16384) {
                Thread.addClockCallback(core.apiThread);
                return;
            }
            else {
                await new Thread.Promise(function(resolve, reject) {
                    Thread.addClockCallback(function () {
                        resolve();
                    });
                });
            }
        }
    }
    core.apiThread();


    if (true) {
        core.unpackZipResponse = Thread.createWorkerPool({
            sourceName: "/worker/form/unpack.js",
            extcode: EncodingClass.exportCode(),
            func: function (params) {
                transferList = [];
                var mode = params.mode;
                var content = params.content;
                var status, slength, chksum, t;
                slength = content.length - 32;
                chksum = EncodingClass.string.fromUint8Array(content, slength, 32);
                if (EncodingClass.md5.encode(content, 0, slength) != chksum) {
                    transferList.push(content.buffer);
                    return {success: false, message: "invalid checksum", value: content};
                }
                content = EncodingClass.base64.decodeu8(content.subarray(0, slength));
                transferList.push(content.buffer);
                return {
                    success: true,
                    type: mode,
                    value: content
                };
            }
        });
        core.decodebin = Thread.createWorkerPool({
            sourceName: "/worker/form/decode.js",
            extcode: EncodingClass.exportCode(),
            func: function (params) {
                var content;
                if (params.ru8 === true) {
                    content = EncodingClass.base64.decodeu8(params.content);
                    transferList = [content.buffer];
                }
                else {
                    content = EncodingClass.base64.decode(params.content);
                }
                return content;
            }
        });
    }
    else {
        core.unpackZipResponse = {
            call: function (xparams) {
                var params = xparams.params
                var mode = params.mode;
                var content = params.content;
                var status, slength, chksum, t;
                slength = content.length - 32;
                chksum = EncodingClass.string.fromUint8Array(content, slength, 32);
                if (EncodingClass.md5.encode(content, 0, slength) != chksum) {
                    xparams.callbackfunc({success: false, message: "invalid checksum", value: content});
                    return;
                }
                content = EncodingClass.base64.decodeu8(content.subarray(0, slength));
                Thread.delete(params.content);
                xparams.callbackfunc({
                    success: true,
                    type: mode,
                    value: content
                });
            }
        };

        core.decodebin = {
            call: function (xparams) {
                var params, content;
                params = xparams.params;
                if (params.ru8 === true) {
                    content = EncodingClass.base64.decodeu8(params.content);
                }
                else {
                    content = EncodingClass.base64.decode(params.content);
                }
                Thread.delete(params.content);
                xparams.callbackfunc(content);
            }
        }
    }

    core.extractData = function (func, ru8, data) {
        var efunc;
        if (data.type == "b64") {
            efunc = function (c, callbackfunc) {
                if (ru8 === true) {
                    callbackfunc({data: c[0]});
                }
                else {
                    callbackfunc({data: {content: EncodingClass.string.fromUint8Array(c[0].content)}});
                }
            }
        }
        else if (data.type == "er2") {
            Thread.Promise.resolve(EncodingClass.string.fromUint8Array(data.value)).then(function (data) {
                throw new Error(data);
            });
            efunc = function (c, callbackfunc) {
                callbackfunc({data: {content: ""}});
            }
        }
        else if (ru8 === true) {
            efunc = ZipWorkerClass.extractu8;
        }
        else {
            efunc = ZipWorkerClass.extract;
        }
        efunc([{content: data.value}], function (retval) {
            var fname = Object.keys(retval)[0];
            retval = retval[fname].content;
            var transferList = [];
            if (data.type == "bin") {
                if (ru8 === true) transferList = [retval.buffer];
                core.decodebin.call({
                    params: {
                        ru8: ru8,
                        content: retval
                    },
                    transferList: transferList,
                    callbackfunc: function (retval) {
                        func({success: true, content: retval});
                    }
                });
                return;
            }
            func({success: true, content: retval});
        }, [data.value.buffer]);
    }

    var validzipmode = {
        mtp: true,
        bin: true,
        b64: true,
        txt: true,
        err: true
    };

    retval.zip_call = function (calldata) {
        var host = {
            buffer: [],
            retval: [],
            retindex: 0,
            totallength: 0,
            startpos: 0,
            func: calldata.func
        };

        calldata = EncodingClass.string.duplicateObject(calldata);
        calldata.rawcontent = true;
        switch (calldata.mode) {
            case "serial":
                host.zmode = calldata.mode;
                host.response = function () {
                    var rindex;
                    while (true) {
                        rindex = host.retindex++;
                        if (rindex >= host.retval.length) break;
                        if (host.retval[rindex] === null) return;
                        host.func(rindex, host.retval[rindex].success, host.retval[host.retindex].content);
                        host.retindex++;
                    }
                    if (host.finished) host.func(-1, host.failed, rindex);
                }
                break;
            case "parallel":
                host.zmode = calldata.mode;
                break;
            default:
                host.zmode = "full";
        }
        calldata.errfunc = function (e) {
            switch (host.zmode) {
                case "serial":
                    host.finished = true;
                case "parallel":
                    host.func(-1, false, e);
                    break;
                case "full":
                    host.func(
                        false,
                        {
                            type: "system",
                            error: e,
                            message: e.message
                        }
                    );
            }
        };
        calldata.mode = "stream";

        host.mix = function (forced) {
            var i, t, ilen, index;
            if (host.totallength == 0) {
                host.buffer = [];
                host.startpos = 0;
                return;
            }
            if (host.buffer.length < 2) {
                if (host.startpos == 0) return;
                if (forced !== true) return;
            }
            t = new Uint8Array (host.totallength);
            for (ilen = index = 0; ilen < host.totallength; index++) {
                t.set(host.buffer[index].subarray(host.startpos, host.buffer[index].length), ilen);
                ilen += host.buffer[index].length - host.startpos;
                host.startpos = 0;
            }
            host.buffer = [t];
        };

        calldata.func = function (host) {
            return function (eos, content) {
                var i, t, h;
                if (host.aborted === true) return;
                if (eos) {
                    if (host.totallength > 0) {
                        host.mix();
                        switch (host.zmode) {
                            case "serial":
                                host.finished = true;
                                host.failed = true;
                                host.retval.push({
                                    success: false,
                                    content: {
                                        type: "run-time",
                                        message: EncodingClass.string.fromUint8Array(host.buffer[0], host.startpos)
                                    }
                                });
                                host.response();
                                break;
                            case "parallel":
                                Thread.Promise.resolve({
                                    index: host.retval.length,
                                    message: EncodingClass.string.fromUint8Array(host.buffer[0], host.startpos)
                                }).then(function (value) {
                                    host.func(value.index, false, {
                                        type: "run-time",
                                        message: value.message
                                    });
                                });
                                Thread.Promise.resolve(host.retval.length + 1).then(function (index) {
                                    host.func(-1, false, index);
                                });
                                break;
                            case "full":
                                host.finished = true;
                                Thread.Promise.resolve(EncodingClass.string.fromUint8Array(host.buffer[0], host.startpos)).then(function (message) {
                                    host.func(false, {
                                        type: "run-time",
                                        message: message
                                    });
                                });
                        }
                    }
                    else if ((host.retmode == "mtp") && (host.zmode == "full")) {
                        host.finished = true;
                        for (i = 0; i < host.retval.length; i++) {
                            if (host.retval[i] === null) return;
                        }
                        Thread.Promise.resolve(host.retval).then(function (value) {
                            host.func(true, value);
                        });
                    }
                    else if ((host.retmode == "mtp") && (host.zmode == "parallel")) {
                        Thread.Promise.resolve(host.retval.length).then(function (length) {
                            host.func(-1, true, length);
                        });
                    }
                    return;
                }
                host.buffer.push(content);
                host.totallength += content.length;
                if (host.retmode === undefined) {
                    if (host.totallength < 3) return;
                    if (host.buffer[0].length - host.startpos < 3) host.mix();
                    host.retmode = EncodingClass.string.fromUint8Array(host.buffer[0], host.startpos, 3);
                    if (validzipmode[host.retmode] === undefined) {
                        if ((host.zmode == "parallel" || host.zmode == "serial")) {
                            host.func(
                                -1,
                                false,
                                {
                                    type: "run-time",
                                    message: EncodingClass.string.fromUint8Array(host.buffer[0], host.startpos)
                                }
                            );
                        }
                        else {
                            host.func(
                                false,
                                {
                                    type: "run-time",
                                    message: EncodingClass.string.fromUint8Array(host.buffer[0], host.startpos)
                                }
                            );
                        }
                        return;
                    }
                    host.startpos += 3;
                    host.totallength -= 3;
                    if (host.startpos == host.buffer[0].length) {
                        host.startpos = 0;
                        host.buffer.shift();
                    }
                }
                if (host.retmode == "mtp") {
                    while (true) {
                        if (host.retmode2 === undefined) {
                            if (host.totallength < 11) return;
                            while (host.buffer[0].length - host.startpos < 11) {
                                if (host.buffer[0].length == host.startpos) {
                                    host.startpos = 0;
                                    host.buffer.shift();
                                }
                                else {
                                    host.mix();
                                    break;
                                }
                            }
                            host.retmode2 = EncodingClass.string.fromUint8Array(host.buffer[0], host.startpos, 3);
                            try {
                                t = EncodingClass.base64.decode(EncodingClass.string.fromUint8Array(host.buffer[0], host.startpos + 3, 8));
                            }
                            catch (e) {
                                var mlen = host.buffer[0].length - host.startpos;
                                if (mlen > 256) mlen = 256;
                                throw new Error("PHP response error: (" + calldata.url + ")" + EncodingClass.string.fromUint8Array(host.buffer[0], host.startpos, mlen));
                            }
                            host.slength = EncodingClass.number.fromString("i32", t);
                            host.startpos += 11;
                            host.totallength -= 11;
                            if (host.startpos == host.buffer[0].length) {
                                host.startpos = 0;
                                host.buffer.shift();
                            }
                        }
                        if ((host.slength < 0) || (host.slength >= 67108864)) {
                            host.failed = true;
                            host.aborted = true;
                            host.finished = true;
                            switch (host.zmode) {
                                case "serial":
                                    host.retval.push({
                                        success: false,
                                        content: {
                                            type: "run-time",
                                            message: r.message
                                        }
                                    });
                                    host.response();
                                    break;
                                case "parallel":
                                    Thread.Promise.resolve({
                                        index: host.retval.length,
                                        message: host.buffer
                                    }).then(function (value) {
                                        host.func(value.index, false, {
                                            type: "run-time",
                                            message: value.message
                                        });
                                    });
                                    Thread.Promise.resolve(host.retval.length + 1).then(function (index) {
                                        host.func(-1, false, index);
                                    });
                                    break;
                                case "full":
                                    for (i = 0; i < host.retval.length; i++) {
                                        if (host.retval[i] === null) return;
                                    }
                                    Thread.Promise.resolve(host.retval).then(function (value) {
                                        host.func(false, value);
                                    });
                            }
                            return;
                        }
                        if (host.totallength < host.slength + 32) return;
                        t = new Uint8Array(host.slength + 32);
                        for (i = 0; i < t.length; i += h) {
                            h = host.buffer[0].length - host.startpos;
                            if (h > t.length - i) h = t.length - i;
                            if ((host.startpos > 0) || (h < host.buffer[0].length)) {
                                t.set(host.buffer[0].subarray(host.startpos, host.startpos + h), i);
                            }
                            else {
                                t.set(host.buffer[0], i);
                            }
                            host.startpos += h;
                            host.totallength -= h;
                            if (host.startpos == host.buffer[0].length) {
                                host.startpos = 0;
                                host.buffer.shift();
                            }
                        }
                        host.retval.push(null);
                        core.unpackZipResponse.call({
                            params: {
                                mode: host.retmode2,
                                content: t
                            },
                            transferList: [t.buffer],
                            callbackfunc: function (index) {
                                return function (r) {
                                    var i, ok;
                                    if ((host.failed === true) && (host.zmode != "full")) return;
                                    if (r.success) {
                                        core.extractData(function (retval) {
                                            if (host.failed === true) return;
                                            if (!retval.success) {
                                                host.failed = true;
                                                switch (host.zmode) {
                                                    case "serial":
                                                        host.retval[index] = {
                                                            success: false,
                                                            content: {
                                                                type: "run-time",
                                                                message: r.content
                                                            }
                                                        }
                                                        host.response();
                                                        break;
                                                    case "parallel":
                                                        Thread.Promise.resolve({
                                                            index: index,
                                                            content: r.content
                                                        }).then(function (value) {
                                                            host.func(value.index, false, {
                                                                type: "run-time",
                                                                message: value.content
                                                            });
                                                        });
                                                        break;
                                                    case "full":
                                                        host.retval[index] = {
                                                            success: false,
                                                            content: {
                                                                type: "run-time",
                                                                message: r.content
                                                            }
                                                        }
                                                        if (host.finished === true) {
                                                            for (i = 0; i < host.retval.length; i++) {
                                                                if (host.retval[i] === null) return;
                                                            }
                                                            Thread.Promise.resolve(host.retval).then(function (value) {
                                                                host.func(true, value);
                                                            });
                                                        }
                                                }
                                                return;
                                            }
                                            switch (host.zmode) {
                                                case "serial":
                                                    host.retval[index] = retval;
                                                    host.response();
                                                    break;
                                                case "parallel":
                                                    Thread.Promise.resolve({
                                                        index: index,
                                                        success: retval.success,
                                                        content: retval.content
                                                    }).then(function(value) {
                                                        host.func(value.index, value.success, value.content);
                                                    });
                                                    break;
                                                case "full":
                                                    host.retval[index] = retval;
                                                    if (host.finished === true) {
                                                        for (i = 0; i < host.retval.length; i++) {
                                                            if (host.retval[i] === null) return;
                                                        }
                                                        Thread.Promise.resolve(host.retval).then(function(value) {
                                                            host.func(true, value);
                                                        });
                                                    }
                                            }
                                        }, calldata.ru8 === true, r);
                                    }
                                    else {
                                        host.failed = true;
                                        switch (host.zmode) {
                                            case "serial":
                                                host.retval[index] = {
                                                    success: false,
                                                    content: {
                                                        type: "run-time",
                                                        message: r.message
                                                    }
                                                }
                                                host.response();
                                                break;
                                            case "parallel":
                                                Thread.Promise.resolve({
                                                    index: index,
                                                    message: r.message
                                                }).then(function (value) {
                                                    host.func(value.index, false, {
                                                        type: "run-time",
                                                        message: value.message
                                                    });
                                                });
                                                break;
                                            case "full":
                                                host.retval[index] = retval;
                                                if (host.finished === true) {
                                                    for (i = 0; i < host.retval.length; i++) {
                                                        if (host.retval[i] === null) return;
                                                    }
                                                    Thread.Promise.resolve(host.retval).then(function(value) {
                                                        host.func(true, value);
                                                    });
                                                }
                                        }
                                    }
                                }
                            } (host.retval.length - 1)
                        });
                        delete host.retmode2;
                    }
                }
                else {
                    if (host.slength === undefined) {
                        if (host.totallength < 8) return;
                        if (host.buffer[0].length - host.startpos < 8) host.mix();
                        t = EncodingClass.base64.decode(EncodingClass.string.fromUint8Array(host.buffer[0], host.startpos, 8));
                        host.slength = EncodingClass.number.fromString("i32", t);
                        host.startpos += 8;
                        host.totallength -= 8;
                    }
                    if (host.startpos == host.buffer[0].length) {
                        host.startpos = 0;
                        host.buffer.shift();
                    }
                    if (host.totallength < host.slength + 32) return;
                    t = new Uint8Array(host.slength + 32);
                    for (i = 0; i < t.length; i += h) {
                        h = host.buffer[0].length - host.startpos;
                        if (h > t.length - i) h = t.length - i;
                        t.set(host.buffer[0].subarray(host.startpos, host.startpos + h), i);
                        host.startpos += h;
                        host.totallength -= h;
                        if (host.startpos == host.buffer[0].length) {
                            host.startpos = 0;
                            host.buffer.shift();
                        }
                    }
                    core.unpackZipResponse.call({
                        params: {
                            mode: host.retmode,
                            content: t
                        },
                        transferList: [t.buffer],
                        callbackfunc: function (r) {
                            core.extractData(function (retval) {
                                if (host.failed === true) return;
                                if (!retval.success) {
                                    Thread.Promise.resolve(retval.message).then(function(message) {
                                        host.func(false, message);
                                    });
                                    return;
                                }
                                host.func(true, retval.content);
                            }, calldata.ru8 === true, r);
                        }
                    });
                }
            }
        } (host);

        FormClass.api_call(calldata);
    };

    retval.convertFileToFunctionString = function () {
        var x = DOMElement.input({
            attrs: {
                type: "file",
                multiple: true
            }
        });
        var convertfunc = function (flist, tf) {
            var i, n;
            if (flist.length == 0) return;
            var f = new FileReader();
            var filehandle = flist.shift();
            f.onload = function (flist, tf, filehandle) {
                return function (e) {
                    var st;
                    var i, k, n;
                    n = e.target.result.length;
                    st = "function () {\r\n";
                    st += "var s = \"\";\r\n";
                    for (i = 0; i < n; i = k) {
                        k = i + 96;
                        if (k > n) k = n;
                        st += "s += \"" + EncodingClass.base64.encode(e.target.result.substr(i, k - i)) + "\";\r\n";
                    }
                    st += "return EncodingClass.base64.decode(s);\r\n";
                    st += "}();";
                    FormClass.saveAsText(filehandle.name + ".txt", st);
                    setTimeout(function (flist, tf) {
                        return function () {
                            tf(flist, tf);
                        }
                    } (flist, tf), 100);
                };
            } (flist, tf, filehandle);
            f.readAsBinaryString(filehandle);
        }
        var submitbutton = DOMElement.input({
            attrs: {
                type: "submit",
                value: "Convert",
                onclick: function (inputElement, func) {
                    return function (event, me) {
                        var i, n = inputElement.files.length;
                        var flist = [];
                        if (n == 0) return;
                        for (i = 0; i < n; i++) {
                            flist.push(inputElement.files[i]);
                        }
                        setTimeout(function (func, flist) {
                            return function () {func(flist, func);}
                        } (func, flist), 100);
                        ModalElement.close();
                    }
                } (x, convertfunc)
            },
        });
        ModalElement.showWindow({
            title: "convert file",
            bodycontent: DOMElement.table({
                data: [[
                    x,
                    {style: {width: "20px", height: "28px"}},
                    submitbutton
                ]]
            })
        });
    };

    retval.raw2blob = function (content, contentType, filename) {
        if (contentType === undefined) contentType = "application/octet-binary";
        if (!EncodingClass.type.isString(contentType)) contentType = "application/octet-binary";
        var blob = new Blob(content, {type: contentType});
        blob.lastModifiedDate = new Date();
        blob.lastModified = blob.lastModifiedDate.getTime();
        if (filename !== undefined) {
            if (EncodingClass.type.isString(filename)) {
                blob.name = filename;
            }
        }
        return blob;
    };

    retval.rawText2blob = function (textcontent, contentType, filename) {
        var nBytes = textcontent.length;
        var x = new ArrayBuffer(nBytes);
        var ui8Data = new Uint8Array(x);
        for (var nIdx = 0; nIdx < nBytes; nIdx++) {
            ui8Data[nIdx] = textcontent.charCodeAt(nIdx) & 0xff;
        }
        return FormClass.raw2blob([new DataView(x)], contentType, filename);
    };

    retval.text2blob = function (textcontent, filename) {
        return FormClass.rawText2blob(EncodingClass.utf8.encode(textcontent), "plain/text", filename);
    };

    retval.saveAsRawText = function (filename, textcontent) {
        var nBytes = textcontent.length;
        var x = new ArrayBuffer(nBytes);
        var ui8Data = new Uint8Array(x);
        for (var nIdx = 0; nIdx < nBytes; nIdx++) {
            ui8Data[nIdx] = textcontent.charCodeAt(nIdx) & 0xff;
        }
        return FormClass.saveAsRaw(filename, [new DataView(x)]);
    };

    retval.saveAsText = function (filename, textcontent) {
        return FormClass.saveAsRawText(filename, EncodingClass.utf8.encode(textcontent));
    };

    retval.saveAs = function (filename, content) {
        var nBytes = content.length;
        var x = new ArrayBuffer(nBytes);
        var ui8Data = new Uint8Array(x);
        for (var nIdx = 0; nIdx < nBytes; nIdx++) {
            ui8Data[nIdx] = content[nIdx] & 0xff;
        }
        return FormClass.saveAsRaw(filename, [new DataView(x)]);
    };

    retval.saveAsRaw = function (filename, content) {
        var xurl = window.URL || window.webkitURL;
        if (xurl == null) return false;
        var blob = FormClass.raw2blob(content, "application/octet-binary", filename);
        var element = document.createElement('a');
        if (element == null) return false;
        element.setAttribute('href', xurl.createObjectURL(blob));
        element.setAttribute('download', filename);
        element.style.display = 'none';
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);
        return true;
    };

    retval.readFile = function (filehandle, callbackfunc) {
        var f = new FileReader();
        f.onload = function (callbackfunc, filehandle) {
            return function (e) {
                callbackfunc([{
                    name: filehandle.name,
                    type: filehandle.type,
                    size: filehandle.size,
                    lastModified: new Date(filehandle.lastModified),
                    content: e.target.result
                }]);
            };
        } (callbackfunc, filehandle);
        f.readAsBinaryString(filehandle);
    };

    retval.readFileFromInput = function (inputElement, callbackfunc) {
        var rv, i, f;
        if (inputElement.files.length == 0) {
            callbackfunc([]);
            return;
        }
        if (inputElement.files.length == 1) {
            retval.readFile(inputElement.files[0], callbackfunc);
        }
        else {
            rv = [];
            for (i = 0; i < inputElement.files.length; i++) {
                rv.push(undefined);
            }
            for (i = 0; i < inputElement.files.length; i++) {
                retval.readFile(inputElement.files[i], function (rv, index, callbackfunc) {
                    return function (retval) {
                        var i;
                        rv[index] = retval[0];
                        for (i = 0; i < rv.length; i++) {
                            if (rv[i] === undefined) return;
                        }
                        callbackfunc(rv);
                    }
                } (rv, i, callbackfunc));
            }
        }
    };

    retval.readSingleFile = function (callbackfunc, accept, cancelcallbackfunc) {
        if (accept === undefined) accept = null;
        var fi = DOMElement.input({
            attrs: {
                type: "file",
                style: {display: "none"},
                accept: accept
            }
        });
        var x = function (element, callbackfunc) {
            return function (retval) {
                DOMElement.bodyElement.removeChild(element);
                return callbackfunc(retval);
            }
        } (fi, callbackfunc);
        fi.onchange = function (callbackfunc) {
            return function (event) {
                retval.readFileFromInput(this, callbackfunc);
            }
        } (x);
        fi.oncancel = function () {
            DOMElement.bodyElement.removeChild(element);
            if ((cancelcallbackfunc !== undefined) && (cancelcallbackfunc !== null) && EncodingClass.type.isFunction(cancelcallbackfunc)) {
                cancelcallbackfunc();
            }
        }
        DOMElement.bodyElement.appendChild(fi);
        fi.click();
    };

    retval.readMultipleFiles = function (callbackfunc, accept, cancelcallbackfunc) {
        if (accept === undefined) accept = null;
        var fi = DOMElement.input({
            attrs: {
                type: "file",
                style: {display: "none"},
                accept: accept,
                multiple: true
            }
        });
        var x = function (element, callbackfunc) {
            return function (retval) {
                DOMElement.bodyElement.removeChild(element);
                return callbackfunc(retval);
            }
        } (fi, callbackfunc);
        fi.onchange = function (callbackfunc) {
            return function (event) {
                retval.readFileFromInput(fi, callbackfunc);
            }
        } (x);
        fi.oncancel = function () {
            DOMElement.bodyElement.removeChild(element);
            if ((cancelcallbackfunc !== undefined) && (cancelcallbackfunc !== null) && EncodingClass.type.isFunction(cancelcallbackfunc)) {
                cancelcallbackfunc();
            }
        }
        DOMElement.bodyElement.appendChild(fi);
        fi.click();
    };

    retval.injectJS = function (iframeElement, content) {
        var iFrameHead = iframeElement.contentWindow.document.getElementsByTagName("head")[0];

        var myscript = iframeElement.contentWindow.document.createElement("script");
        //myscript.type = 'text/javascript';
        //myscript.src = 'myscript.js'; // replace this with your SCRIPT
        myscript.append(content);
        iFrameHead.appendChild(myscript);
    };

    return retval;
} ();

if (window.ModuleManagerClass !== undefined) {
    ModuleManagerClass.register({
        name: "FormClass",
        prerequisites: ["EncodingClass"]
    });
}
