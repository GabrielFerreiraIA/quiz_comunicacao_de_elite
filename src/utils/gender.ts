export function adjustGender(text: string | undefined, gender?: string): string {
  if (!text) return '';
  const isFemale = gender === 'mulher';

  if (!gender) return text;

  if (isFemale) {
    return text
      // Specific profile overrides
      .replace(/O Comunicador Discreto/g, 'A Comunicadora Discreta')
      .replace(/O Técnico Reservado/g, 'A Técnica Reservada')
      .replace(/O Líder em Ascensão/g, 'A Líder em Ascensão')
      .replace(/O Comunicador Invisível/g, 'A Comunicadora Invisível')
      .replace(/O Técnico Que Ninguém Ouve/g, 'A Técnica Que Ninguém Ouve')
      .replace(/A Voz Que Desgasta/g, 'A Voz Que Desgasta')
      .replace(/O Líder Em Formação/g, 'A Líder Em Formação')
      
      // Generalized suffix replacements
      .replace(/O\(a\)/g, 'A')
      .replace(/o\(a\)/g, 'a')
      .replace(/\(a\)/g, 'a');
  } else {
    // Male
    return text
      // Specific profile overrides
      .replace(/O Comunicador Discreto/g, 'O Comunicador Discreto')
      .replace(/O Técnico Reservado/g, 'O Técnico Reservado')
      .replace(/O Líder em Ascensão/g, 'O Líder em Ascensão')
      .replace(/O Comunicador Invisível/g, 'O Comunicador Invisível')
      .replace(/O Técnico Que Ninguém Ouve/g, 'O Técnico Que Ninguém Ouve')
      .replace(/A Voz Que Desgasta/g, 'A Voz Que Desgasta')
      .replace(/O Líder Em Formação/g, 'O Líder Em Formação')
      
      // Generalized suffix replacements
      .replace(/O\(a\)/g, 'O')
      .replace(/o\(a\)/g, 'o')
      .replace(/\(a\)/g, '');
  }
}
