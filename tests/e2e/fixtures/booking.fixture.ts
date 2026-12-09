export const bookingFixture = {
  oilChange: {
    service: /Cambio de aceite/i,
    oilType: /Sintético/i,
    lastKm: '50000',
    currentKm: '62000',
    plate: '1234ABC',
    name: 'Test Usuario QA',
    phone: 'PHONE_PLACEHOLDER',
    email: 'qa-test@rbr-talleres.test',
  },
  presupuesto: {
    service: /Solicitar presupuesto/i,
    serviceType: /Mecánica/i,
    plate: '5678DEF',
    vehicle: 'Ford Focus 2019',
    description: 'Revisión general de frenos y amortiguadores',
    name: 'Test Presupuesto QA',
    phone: 'PHONE_PLACEHOLDER',
    email: 'qa-presupuesto@rbr-talleres.test',
  },
} as const;
