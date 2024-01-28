const SPECIAL_CHARACTERS_REGEX = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/g

export function genSlug(text) {
    return text
        .normalize('NFKD') // split accented characters into their base characters and diacritical marks
        .replace(/[\u0300-\u036f]/g, '') // remove all the accents, which happen to be all in the \u03xx UNICODE block.
        .trim() // trim leading or trailing whitespace
        .toLowerCase() // convert to lowercase
        .replace(SPECIAL_CHARACTERS_REGEX, "") // remove all special symbols (!$#@&...)
        //.replace(/[^a-z0-9 -]/g, '') // remove non-alphanumeric characters
        .replace(/\s+/g, '_') // replace spaces with underscore
    //.replace(/[-_]+/g, '_'); // remove consecutive hyphens or underscores
}