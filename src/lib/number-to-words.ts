
'use strict';

/**
 * Converts a number to its French word representation.
 * @param {number} num - The number to convert.
 * @returns {string} The number in French words.
 */
function toWords(num: number): string {
    const units = ["", "un", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf"];
    const teens = ["dix", "onze", "douze", "treize", "quatorze", "quinze", "seize", "dix-sept", "dix-huit", "dix-neuf"];
    const tens = ["", "dix", "vingt", "trente", "quarante", "cinquante", "soixante", "soixante-dix", "quatre-vingt", "quatre-vingt-dix"];
    
    function convertLessThanOneThousand(n: number): string {
        if (n === 0) {
            return "";
        }
        let word = "";
        if (n < 10) {
            word = units[n];
        } else if (n < 20) {
            word = teens[n - 10];
        } else if (n < 100) {
            const ten = Math.floor(n / 10);
            const unit = n % 10;
            if (ten === 7 || ten === 9) { // soixante-dix, quatre-vingt-dix
                word = tens[ten-1] + (unit > 0 ? '-' + teens[unit] : '');
            } else {
                word = tens[ten];
                if (unit > 0) {
                    if (unit === 1 && ten !== 8) {
                        word += " et un";
                    } else {
                        word += "-" + units[unit];
                    }
                }
            }
        } else { // 100 to 999
            const hundred = Math.floor(n / 100);
            const remainder = n % 100;
            word = (hundred > 1 ? units[hundred] + " " : "") + "cent";
            if (remainder > 0) {
                word += " " + convertLessThanOneThousand(remainder);
            } else {
                if (hundred > 1) word += "s";
            }
        }
        return word;
    }
    
    if (num === 0) return "zéro";

    let words = "";
    if (num >= 1000000000) {
        const billion = Math.floor(num / 1000000000);
        words += (billion > 1 ? convertLessThanOneThousand(billion) : "un") + " milliard" + (billion > 1 ? "s" : "") + " ";
        num %= 1000000000;
    }

    if (num >= 1000000) {
        const million = Math.floor(num / 1000000);
        words += (million > 1 ? convertLessThanOneThousand(million) : "un") + " million" + (million > 1 ? "s" : "") + " ";
        num %= 1000000;
    }

    if (num >= 1000) {
        const thousand = Math.floor(num / 1000);
        words += (thousand > 1 ? convertLessThanOneThousand(thousand).replace(/\s*un$/, '') : "") + "mille ";
        num %= 1000;
    }
    
    if (num > 0) {
        words += convertLessThanOneThousand(num);
    }
    
    // Rule for "quatre-vingt(s)"
    if (words.endsWith("quatre-vingt")) {
        words += "s";
    }
    
    return words.trim();
}

/**
 * Converts a currency value into its French word representation for Dinars and Millimes.
 * @param {number|undefined} num - The currency value.
 * @returns {string} The value in French words.
 */
export function numberToWordsFr(num: number | undefined): string {
    if (num === undefined || isNaN(num)) {
        return '';
    }

    const dinars = Math.floor(num);
    const millimes = Math.round((num - dinars) * 1000);

    let dinarPart = '';
    if (dinars > 0) {
        dinarPart = toWords(dinars) + (dinars > 1 ? ' dinars' : ' dinar');
    }
    
    let millimePart = '';
    if (millimes > 0) {
        millimePart = toWords(millimes) + (millimes > 1 ? ' millimes' : ' millime');
    }

    let result = '';
    if (dinarPart && millimePart) {
        result = dinarPart + ' et ' + millimePart;
    } else if (dinarPart) {
        result = dinarPart;
    } else if (millimePart) {
        result = millimePart;
    } else {
        return "Zéro dinar";
    }

    return result.charAt(0).toUpperCase() + result.slice(1);
}
