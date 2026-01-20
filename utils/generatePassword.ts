export function generatePassword(length: number, isLowerCaseSelected: boolean, isUpperCaseSelected: boolean, isNumberSelected: boolean, isSymbolSelected: boolean): string {
    const lowerCaseLetters = 'abcdefghijklmnopqrstuvwxyz';
    const upperCaseLetters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const numbers = '0123456789';
    const symbols = '!@#$%^&*()_+';
    let charset: string = '';
    if(isLowerCaseSelected) charset += lowerCaseLetters;
    if(isUpperCaseSelected) charset += upperCaseLetters;
    if(isNumberSelected) charset += numbers;
    if(isSymbolSelected) charset += symbols;

    let password = '';
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * charset.length);
        password += charset.charAt(randomIndex);
    }
    return password;
}