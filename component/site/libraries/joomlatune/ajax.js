/* based on xajax Javascript library (http://www.xajaxproject.org) */
if (!window.jtajax) {

function jtAJAX()
{
	this.options = {url: '',type: 'post',nocache: true,data: ''};

	this.$ = function(id) {if(!id){return null;}var o=document.getElementById(id);if(!o&&document.all){o=document.all[id];}return o;};
	this.extend = function(o, e){for(var k in (e||{}))o[k]=e[k];return o;};
	this.encode = function(t){return encodeURIComponent(t);};
	this.setup = function(options) {this.options = this.extend(this.options, options);};

	this.xhr = function()
	{
		var xhr = null;
		if ('undefined' != typeof XMLHttpRequest) xhr = new XMLHttpRequest();
		if (!xhr && 'undefined' != typeof ActiveXObject) {
			var msxmlhttp = new Array('Msxml2.XMLHTTP.4.0','Msxml2.XMLHTTP.3.0','Msxml2.XMLHTTP','Microsoft.XMLHTTP');
			for (var i=0;i<msxmlhttp.length;i++){try{xhr=new ActiveXObject(msxmlhttp[i]);}catch(e){xhr=null;}}
		}
		return xhr;
	};
	
	this.form2query = function(sId)
	{
		var frm = this.$(sId);
		if (frm && frm.tagName.toUpperCase() == 'FORM') {
			var e = frm.elements, query = [];
			for (var i=0; i < e.length; i++) {
				var name = e[i].name;
				if (!name) continue;
				if (e[i].type && ('radio' == e[i].type || 'checkbox' == e[i].type) && false === e[i].checked) continue;
				if ('select-multiple' == e[i].type) {
					for (var j = 0; j < e[i].length; j++) {
						if (true === e[i].options[j].selected)
							query.push(name+"="+this.encode(e[i].options[j].value));
					}
				} else { query.push(name+"="+this.encode(e[i].value)); 
				}
			}
			return query.join('&');
		}
		return '';
	};

	this.startLoading = function(){};
	this.finishLoading = function(){};

	this.ajax = function(options)
	{
		var xhr = this.xhr();
		if (!xhr) return false;
		var o = this.extend(this.options, options);
		var url = o.url, jtx = this;url=url.replace(/&amp;/g,'&');
		var r=url;var h=location.hostname,d,i1,i2;i1=r.indexOf('://');if(i1!=-1){i2=r.indexOf('/',i1+3);if(i2!=-1){d=r.substring(i1+3,i2);if(d!=h){if(location.port!=''){h=h+':'+location.port;}r=r.replace(d,h);url=r;}}}
		
		if ('get' == o.type) {
			if (true === o.nocache) {
				var ts=new Date().getTime();
				url += (url.indexOf("?")==-1 ? '?' : '&') + '_jtxr_' + ts;
			}
			if (o.data) {
				url += (url.indexOf("?")==-1 ? '?' : '&') + o.data;
				o.data = null;
			}
		}

		xhr.open(o.type.toUpperCase(), url, true);

		if ('post' == o.type)
			try {xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");}catch(e){}
		if (true === o.nocache)
			xhr.setRequestHeader('If-Modified-Since', 'Thu, 01 Jan 1970 00:00:00 GMT');

		xhr.onreadystatechange = function() {
			if (xhr.readyState != 4) return;
			jtx.finishLoading();
			if (xhr.status==200) {
				jtx.processResponse(xhr.responseText);
			}
			delete xhr;
			xhr = null;
		};
		try {
			jtx.startLoading();
			xhr.send(o.data);
		} catch(e) { jtx.finishLoading(); }

		delete jtx;
		delete xhr;
		delete o;
		return true;
	};

	this.postProtected = async function(requestUrl, data)
	{
		this.startLoading();
		let tokenRequest;

		try {
			const url = new URL(requestUrl.replace(/&amp;/g, '&'), document.baseURI);
			const post = (body) => fetch(url, {
				method: 'POST',
				mode: 'same-origin',
				credentials: 'same-origin',
				redirect: 'error',
				cache: 'no-store',
				headers: {'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'},
				body: body
			});

			if (!this.tokenRequest) {
				this.tokenRequest = post('jtxf=JCommentsGetToken').then(async (response) => {
					if (!response.ok) throw new Error('Unable to get the comment request token');
					const {token} = await response.json();
					if (typeof token !== 'string' || !/^[a-f0-9]{32}$/i.test(token)) {
						throw new Error('Invalid comment request token');
					}
					return token;
				});
			}

			tokenRequest = this.tokenRequest;
			const response = await post(data + '&' + this.encode(await tokenRequest) + '=1');

			if (response.status === 403) {
				if (this.tokenRequest === tokenRequest) this.tokenRequest = null;
				if (!this.processResponse(await response.text())) throw new Error('Comment request rejected');
				return false;
			}

			if (!response.ok || !this.processResponse(await response.text())) {
				throw new Error('Comment request failed');
			}

			return true;
		} catch (error) {
			if (this.tokenRequest === tokenRequest) this.tokenRequest = null;
			this.error(error.message);
			alert('The comment request failed. Please try again.');
			return false;
		} finally {
			this.finishLoading();
		}
	};

	this.call = function(sFunction, aArgs, sType, sForm, protect)
	{
		var params = 'jtxf=' + this.encode(sFunction);
		if (aArgs) {
			for (var i=0;i<aArgs.length;i++) {
				params += '&jtxa[]=' + this.encode(aArgs[i]);
			}
		} else if (sForm) {
			params += '&' + this.form2query(sForm);
		}

		if (protect) return this.postProtected(this.options.url, params);

		this.ajax({type: sType, data: params});
		return true;
	};

	// Client side actions which server can call via JoomlaTuneAjaxResponse::addCall()
	this.actions = {};
	this.register = function(name, callback) {this.actions[name] = callback;};

	// Callbacks called after element content was replaced by 'as' command. Scripts inside HTML are not executed.
	this.assignHandlers = [];
	this.onAssign = function(callback) {this.assignHandlers.push(callback);};

	this.parseResponse = function(sText)
	{
		try {return JSON.parse(sText);} catch (e) {}
		// Skip possible PHP notices printed before JSON
		var idx = sText.indexOf('[{');
		if (idx > 0) {
			try {return JSON.parse(sText.substring(idx));} catch (e) {}
		}
		return null;
	};

	this.isArgument = function(v)
	{
		return v === null || typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean';
	};

	this.processResponse = function(sText)
	{
		if (sText === '') return false;
		var result = this.parseResponse(sText);
		if (!Array.isArray(result)) {this.error('Invalid response'); return false;}

		for (var i = 0; i < result.length; i++) {
			var c = result[i] || {}, obj;

			switch (c.n) {
				case 'as':
					obj = this.$(c.t);
					if (obj && (c.p === 'innerHTML' || c.p === 'value')) {
						obj[c.p] = c.d;
						for (var h = 0; h < this.assignHandlers.length; h++) {this.assignHandlers[h](obj);}
					}
					break;
				case 'al':
					if (c.d) {alert(c.d);}
					break;
				case 'call':
					if (!Object.prototype.hasOwnProperty.call(this.actions, c.t)) {
						this.error('Unknown action: ' + c.t);
					} else if (!Array.isArray(c.d) || !c.d.every(this.isArgument)) {
						this.error('Invalid arguments for action: ' + c.t);
					} else {
						this.actions[c.t].apply(null, c.d);
					}
					break;
				case 'js':
					// Deprecated. Blocked by Content-Security-Policy without 'unsafe-eval'.
					try {(new Function(c.d))();} catch (e) {this.error('Script command failed: ' + e.message);}
					break;
				default:
					this.error('Unknown command: ' + c.n);
					break;
			}
		}
		return true;
	};

	this.error = function(m){if (window.console) {console.warn('jtajax: ' + m);}};
}
var jtajax = new jtAJAX();
}
