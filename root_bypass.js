Java.perform(function () {
    Java.deoptimizeEverything();
    var RootDetector = Java.use('com.mobilesec.lab.RootDetector');
    RootDetector.isDeviceRooted.implementation = function () {
        var original = this.isDeviceRooted();
        console.log('[*] isDeviceRooted() oryginalnie zwraca: ' + original);
        console.log('[*] podmieniam na: false');
        return false;
    };
});
