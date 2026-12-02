// Pay calculation logic for the React Native Pay Calculator.
//
// Rules (from the assignment brief):
//   - hours <= 40:  pay = hours * hourlyRate,            overtimePay = 0
//   - hours >  40:  pay = 40 * hourlyRate,
//                   overtimePay = (hours - 40) * hourlyRate * 1.5
//   - totalPay = pay + overtimePay
//   - tax = pay * taxRate        (taxRate is a decimal fraction, e.g. 0.13)

export function calculatePay(hours, hourlyRate, taxRate) {
  let pay;
  let overtimePay;

  if (hours <= 40) {
    pay = hours * hourlyRate;
    overtimePay = 0;
  } else {
    pay = 40 * hourlyRate;
    overtimePay = (hours - 40) * hourlyRate * 1.5;
  }

  const totalPay = pay + overtimePay;
  const tax = pay * taxRate;

  return { pay, overtimePay, totalPay, tax };
}

// Parses and validates the three text inputs from the Main screen.
// Returns { values: { hours, hourlyRate, taxRate } } on success or
// { error: 'message' } describing the first problem found, so the UI can
// show it instead of crashing on empty or non-numeric input.
export function parseInputs(hoursText, hourlyRateText, taxRateText) {
  const fields = [
    { label: 'Number of hours worked', text: hoursText, key: 'hours' },
    { label: 'Hourly rate', text: hourlyRateText, key: 'hourlyRate' },
    { label: 'Tax rate', text: taxRateText, key: 'taxRate' },
  ];

  const values = {};

  for (const field of fields) {
    const trimmed = (field.text ?? '').trim();
    if (trimmed === '') {
      return { error: `Please enter a value for "${field.label}".` };
    }
    const value = Number(trimmed);
    if (!Number.isFinite(value)) {
      return { error: `"${field.label}" must be a valid number.` };
    }
    if (value < 0) {
      return { error: `"${field.label}" cannot be negative.` };
    }
    values[field.key] = value;
  }

  if (values.taxRate > 1) {
    return {
      error:
        'Tax rate must be a decimal between 0 and 1 (e.g. 0.13 for 13%).',
    };
  }

  return { values };
}

export function formatMoney(amount) {
  return `$${amount.toFixed(2)}`;
}
