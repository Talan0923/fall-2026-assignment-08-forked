import express from 'express';

export const app = express();

app.use(express.json());

function parseOperand(value: unknown): number | undefined {
  if (typeof value !== 'string' || value.trim() === '') {
    return undefined;
  }

  const operand = Number(value);
  return Number.isFinite(operand) ? operand : undefined;
}

function registerArithmeticRoute(
  path: string,
  operation: (a: number, b: number) => number,
  rejectZeroDivisor = false,
) {
  app.get(path, (req, res) => {
    const a = parseOperand(req.query.a);
    const b = parseOperand(req.query.b);

    if (a === undefined || b === undefined) {
      res.status(400).json({ error: 'Invalid operands' });
      return;
    }

    if (rejectZeroDivisor && b === 0) {
      res.status(400).json({ error: 'Division by zero' });
      return;
    }

    res.json({ result: operation(a, b) });
  });
}

// (Do not modify) Health check endpoint
app.get('/health', function (_, res) {
  res.sendStatus(200);
});

registerArithmeticRoute('/api/v1/add', (a, b) => a + b);
registerArithmeticRoute('/api/v1/subtract', (a, b) => a - b);
registerArithmeticRoute('/api/v1/multiply', (a, b) => a * b);
registerArithmeticRoute('/api/v1/divide', (a, b) => a / b, true);
