export function calculateValues (expression :string) 
{
    const operators = /[+\-*/]/;

const numbers = expression.split(operators).map(Number)
let result = numbers[0]
const opr = expression.match(operators) ||[]
 
for (let i = 0; i< opr.length; i++){

    const next = numbers[i + 1];


    switch (opr[i]) {
    case "+":
    result += next;
    break;
    case "-":
    result -= next;
    break;
    case "*":
    result *= next;
    break;
    case "/":
    result /= next;
    break;
}
 
}
 return result;
}
