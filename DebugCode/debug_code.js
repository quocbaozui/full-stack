function performOperation() {
    let num1 = document.getElementById('input1').value;
    let num2 = document.getElementById('input2').value;

    if (!isNaN(num1) && !isNaN(num2)) {
        let result = multiply(num1, num2)

        display(result)
    } else {
        display('Please enter valid numbers')
    }

    function multiply(num1, num2) {
        debugger

        return num1 * num2
    }

    function display(result) {
        document.getElementById('result').textContent = `The result is: ${result}`
    }

}