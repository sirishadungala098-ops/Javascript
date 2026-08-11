function calculate(callback) {
    console.log(callback(10,30));
}
calculate (function(a,b) {
    return a+b;
});