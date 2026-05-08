import { Router } from 'express';
import { calculateResult, validateCalculationInput } from './calculator.js';
import { getCalculationHistory, saveCalculation } from './database.js';

export const router = Router();

router.post('/calculate', async (request, response) => {
  try {
    const validationError = validateCalculationInput(request.body);

    if (validationError) {
      return response.status(400).json({ message: validationError });
    }

    const calculation = calculateResult(request.body);
    const savedCalculation = await saveCalculation(calculation);

    return response.status(201).json({
      ...savedCalculation,
      operationLabel: calculation.operationLabel
    });
  } catch (error) {
    console.error('Calculation error:', error);
    return response.status(500).json({ message: 'No se pudo completar el calculo.' });
  }
});

router.get('/history', async (_request, response) => {
  try {
    const history = await getCalculationHistory();
    return response.json(history);
  } catch (error) {
    console.error('History error:', error);
    return response.status(500).json({ message: 'No se pudo obtener el historial.' });
  }
});
