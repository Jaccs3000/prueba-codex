const operations = {
  add: {
    label: 'Suma',
    calculate: (a, b) => a + b
  },
  subtract: {
    label: 'Resta',
    calculate: (a, b) => a - b
  },
  multiply: {
    label: 'Multiplicacion',
    calculate: (a, b) => a * b
  },
  divide: {
    label: 'Division',
    calculate: (a, b) => a / b
  }
};

export function validateCalculationInput({ numberOne, numberTwo, operation }) {
  if (numberOne === undefined || numberTwo === undefined || numberOne === '' || numberTwo === '') {
    return 'Los dos numeros son obligatorios.';
  }

  const parsedNumberOne = Number(numberOne);
  const parsedNumberTwo = Number(numberTwo);

  if (Number.isNaN(parsedNumberOne) || Number.isNaN(parsedNumberTwo)) {
    return 'Los valores deben ser numeros validos.';
  }

  if (!operations[operation]) {
    return 'La operacion seleccionada no es valida.';
  }

  if (operation === 'divide' && parsedNumberTwo === 0) {
    return 'No se puede dividir entre cero.';
  }

  return null;
}

export function calculateResult({ numberOne, numberTwo, operation }) {
  const parsedNumberOne = Number(numberOne);
  const parsedNumberTwo = Number(numberTwo);
  const selectedOperation = operations[operation];

  return {
    numberOne: parsedNumberOne,
    numberTwo: parsedNumberTwo,
    operation,
    operationLabel: selectedOperation.label,
    result: selectedOperation.calculate(parsedNumberOne, parsedNumberTwo)
  };
}
