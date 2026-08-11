function calculate(callback) {
    console.log(callback(10,40));
}
 calculate((a,b) => a+b);