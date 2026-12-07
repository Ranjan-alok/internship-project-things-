
export function validateSearchInput(input) {

    // Wrong-type input
    if (typeof input !== "string") {
        return {
            valid: false,
            message: "Input must be a string."
        };
    }

    // Empty input
    if (input.trim().length === 0) {
        return {
            valid: false,
            message: "Search field cannot be empty."
        };
    }

    // Very large input
    if (input.length > 100) {
        return {
            valid: false,
            message: "Input must not exceed 100 characters."
        };
    }

    return {
        valid: true,
        message: "Valid input."
    };
}
