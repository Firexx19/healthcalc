export function validatePositiveNumbers(values) {
  return values.every((val) => typeof val === 'number' && !Number.isNaN(val) && val > 0);
}

export function getBMICategory(bmi) {
  if (bmi < 16) {
    return {
      label: 'Súlyos soványság',
      range: '< 16',
      description: 'Kifejezetten alacsony testtömeg.',
      image: './src/assets/severe_thinness.jpg',
      color: '#d9381e',
    };
  }
  if (bmi < 17) {
    return {
      label: 'Mérsékelt soványság',
      range: '16 - 17',
      description: 'Mérsékelten alacsony testtömeg.',
      image: './src/assets/img1.jpg',
      color: '#e65c00',
    };
  }
  if (bmi < 18.5) {
    return {
      label: 'Enyhe soványság',
      range: '17 - 18.5',
      description: 'Enyhén alacsony testtömeg.',
      image: './src/assets/img1.jpg',
      color: '#e68a00',
    };
  }
  if (bmi < 25) {
    return {
      label: 'Normál testsúly',
      range: '18.5 - 25',
      description: 'Egészséges testtömeg.',
      image: './src/assets/img2.jpg',
      color: '#0099cc',
    };
  }
  if (bmi < 30) {
    return {
      label: 'Túlsúly',
      range: '25 - 30',
      description: 'Mérsékelten emelkedett testtömeg.',
      image: './src/assets/img3.jpg',
      color: '#00a86b',
    };
  }
  if (bmi < 35) {
    return {
      label: 'Elhízás (I. fokozat)',
      range: '30 - 35',
      description: 'I. fokozatú elhízás.',
      image: './src/assets/img4.jpg',
      color: '#e68a00',
    };
  }
  if (bmi < 40) {
    return {
      label: 'Elhízás (II. fokozat)',
      range: '35 - 40',
      description: 'II. fokozatú elhízás.',
      image: './src/assets/img5.jpg',
      color: '#e65c00',
    };
  }
  return {
    label: 'Elhízás (III. fokozat)',
    range: '> 40',
    description: 'Súlyos (III. fokozatú) elhízás.',
    image: './src/assets/img6.jpg',
    color: '#d9381e',
  };
}